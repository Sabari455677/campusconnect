const Event = require("../models/Event");
const Club = require("../models/Club");
const User = require("../models/User");
const { notifyUsers } = require("../utils/notify");

const listEvents = async (req, res) => {
  const { q, type, upcoming } = req.query;
  const filter = {};
  if (type) filter.type = type;
  if (q) filter.title = { $regex: q, $options: "i" };
  if (upcoming === "true") filter.startAt = { $gte: new Date() };

  const events = await Event.find(filter)
    .populate("club", "name logoUrl")
    .sort({ startAt: 1 });
  res.json(events);
};

const getEvent = async (req, res) => {
  const event = await Event.findById(req.params.id)
    .populate("club", "name logoUrl")
    .populate("organizer", "name")
    .populate("registrations", "name avatarUrl department");
  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
};

const createEvent = async (req, res) => {
  const { title, description, type, club, posterUrl, venue, startAt, endAt, capacity, tags } = req.body;
  if (!title || !startAt) {
    return res.status(400).json({ message: "Title and start date are required" });
  }

  let notifyMembers = [];
  if (club) {
    const clubDoc = await Club.findById(club);
    if (!clubDoc) return res.status(404).json({ message: "Club not found" });
    const isClubAdmin = clubDoc.admins.some((id) => id.equals(req.user._id));
    if (!isClubAdmin && req.user.role !== "admin") {
      return res.status(403).json({ message: "Only that club's admins can create events for it" });
    }
    notifyMembers = clubDoc.members;
  }

  const event = await Event.create({
    title,
    description,
    type,
    club: club || undefined,
    organizer: req.user._id,
    posterUrl,
    venue,
    startAt,
    endAt,
    capacity,
    tags,
  });

  if (notifyMembers.length) {
    await notifyUsers(req.app, notifyMembers, {
      type: "event",
      title: `New event: ${title}`,
      message: venue ? `${venue}` : "",
      link: `/events/${event._id}`,
    });
  }

  res.status(201).json(event);
};

const updateEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  const isOrganizer = event.organizer?.equals(req.user._id);
  if (!isOrganizer && req.user.role !== "admin") {
    return res.status(403).json({ message: "Only the organizer can edit this event" });
  }

  const allowed = ["title", "description", "type", "posterUrl", "venue", "startAt", "endAt", "capacity", "tags"];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) event[field] = req.body[field];
  });
  await event.save();
  res.json(event);
};

const registerForEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  if (event.registrations.some((id) => id.equals(req.user._id))) {
    return res.status(400).json({ message: "Already registered" });
  }
  if (event.capacity > 0 && event.registrations.length >= event.capacity) {
    return res.status(400).json({ message: "This event is full" });
  }

  event.registrations.push(req.user._id);
  await event.save();
  await User.findByIdAndUpdate(req.user._id, { $addToSet: { eventsRegistered: event._id } });

  res.json({ message: "Registered for event", spotsLeft: event.capacity > 0 ? event.capacity - event.registrations.length : null });
};

const unregisterFromEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  event.registrations = event.registrations.filter((id) => !id.equals(req.user._id));
  await event.save();
  await User.findByIdAndUpdate(req.user._id, { $pull: { eventsRegistered: event._id } });

  res.json({ message: "Registration cancelled" });
};

module.exports = {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  registerForEvent,
  unregisterFromEvent,
};
