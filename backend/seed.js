require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Club = require("./models/Club");
const Event = require("./models/Event");
const Announcement = require("./models/Announcement");
const Discussion = require("./models/Discussion");

const run = async () => {
  await connectDB();
  console.log("Clearing existing data...");
  await Promise.all([
    User.deleteMany({}),
    Club.deleteMany({}),
    Event.deleteMany({}),
    Announcement.deleteMany({}),
    Discussion.deleteMany({}),
  ]);

  const password = await bcrypt.hash("password123", 10);

  const admin = await User.create({
    name: "Admin User",
    email: "admin@campusconnect.edu",
    password,
    role: "admin",
    department: "Administration",
  });

  const faculty = await User.create({
    name: "Dr. Meera Nair",
    email: "faculty@campusconnect.edu",
    password,
    role: "faculty",
    department: "Computer Science",
  });

  const clubAdmin = await User.create({
    name: "Arjun Rao",
    email: "clubadmin@campusconnect.edu",
    password,
    role: "club_admin",
    department: "Computer Science",
    year: "3rd Year",
    bio: "President of the Coding Club. Loves hackathons.",
    skills: ["React", "Node.js", "Public Speaking"],
    interests: ["Hackathons", "Open Source"],
  });

  const student = await User.create({
    name: "Priya Sharma",
    email: "student@campusconnect.edu",
    password,
    role: "student",
    department: "Electronics",
    year: "2nd Year",
    bio: "Curious about robotics and design.",
    skills: ["Python", "CAD"],
    interests: ["Robotics", "Photography"],
  });

  const club = await Club.create({
    name: "Coding Club",
    category: "Technology",
    description: "Weekly coding sessions, hackathons, and tech talks for everyone from beginners to experts.",
    admins: [clubAdmin._id],
    members: [clubAdmin._id, student._id],
    createdBy: clubAdmin._id,
    announcements: [{ title: "Welcome!", message: "Kickoff meeting this Friday at 5pm." }],
  });

  await User.findByIdAndUpdate(clubAdmin._id, { $addToSet: { clubs: club._id } });
  await User.findByIdAndUpdate(student._id, { $addToSet: { clubs: club._id } });

  const event = await Event.create({
    title: "Tech-Odyssey Hackathon",
    description: "24-hour build sprint. Teams of up to 4. Prizes for top 3 projects.",
    type: "competition",
    club: club._id,
    organizer: clubAdmin._id,
    venue: "Innovation Hall, Block C",
    startAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
    capacity: 100,
    registrations: [student._id],
    tags: ["hackathon", "coding"],
  });

  await Event.create({
    title: "Intro to Robotics Workshop",
    description: "Hands-on workshop building your first line-following robot.",
    type: "workshop",
    organizer: faculty._id,
    venue: "Robotics Lab",
    startAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10),
    capacity: 30,
  });

  await Announcement.create([
    {
      title: "Mid-semester exam schedule released",
      message: "Check the academic portal for your exam dates and hall tickets.",
      category: "academic",
      priority: "high",
      postedBy: faculty._id,
    },
    {
      title: "Library extended hours during exams",
      message: "The central library will stay open until midnight starting next week.",
      category: "campus",
      priority: "normal",
      postedBy: admin._id,
    },
  ]);

  await Discussion.create({
    title: "Best resources to learn React in 2026?",
    body: "Looking for course or project recommendations for a beginner.",
    tag: "academics",
    author: student._id,
    replies: [{ author: clubAdmin._id, content: "Build small projects early, docs + official tutorial are enough to start." }],
  });

  console.log("Seed complete. Demo accounts (password: password123):");
  console.log("  admin@campusconnect.edu (admin)");
  console.log("  faculty@campusconnect.edu (faculty)");
  console.log("  clubadmin@campusconnect.edu (club_admin)");
  console.log("  student@campusconnect.edu (student)");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
