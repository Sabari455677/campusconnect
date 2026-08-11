const User = require("../models/User");
const Club = require("../models/Club");
const Event = require("../models/Event");
const Discussion = require("../models/Discussion");

// Aggregated engagement metrics for the admin/analytics dashboard.
const getOverview = async (req, res) => {
  const [userCount, clubCount, eventCount, discussionCount] = await Promise.all([
    User.countDocuments(),
    Club.countDocuments(),
    Event.countDocuments(),
    Discussion.countDocuments(),
  ]);

  const roleBreakdown = await User.aggregate([
    { $group: { _id: "$role", count: { $sum: 1 } } },
  ]);

  const topClubs = await Club.aggregate([
    { $project: { name: 1, memberCount: { $size: "$members" } } },
    { $sort: { memberCount: -1 } },
    { $limit: 5 },
  ]);

  const upcomingEvents = await Event.find({ startAt: { $gte: new Date() } })
    .select("title startAt registrations capacity")
    .sort({ startAt: 1 })
    .limit(6);

  const eventParticipation = upcomingEvents.map((e) => ({
    title: e.title,
    registrations: e.registrations.length,
    capacity: e.capacity,
  }));

  res.json({
    totals: { users: userCount, clubs: clubCount, events: eventCount, discussions: discussionCount },
    roleBreakdown,
    topClubs,
    eventParticipation,
  });
};

module.exports = { getOverview };
