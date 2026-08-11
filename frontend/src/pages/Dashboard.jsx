import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import EventCard from "../components/EventCard";
import AnnouncementCard from "../components/AnnouncementCard";
import ClubCard from "../components/ClubCard";

export default function Dashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/events?upcoming=true"),
      api.get("/announcements"),
      api.get("/clubs"),
    ])
      .then(([e, a, c]) => {
        setEvents(e.data.slice(0, 3));
        setAnnouncements(a.data.slice(0, 3));
        setClubs(c.data.slice(0, 3));
      })
      .finally(() => setLoading(false));
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <div className="rounded-2xl bg-ink px-6 py-8 text-paper sm:px-10 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-gold">{greeting}, {user?.name?.split(" ")[0]}</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl">What's happening on campus</h1>
        <p className="mt-2 max-w-xl text-paper/70">
          Discover clubs to join, events to register for, and the latest announcements — all in one place.
        </p>
      </div>

      {loading ? (
        <p className="mt-10 text-center text-slate-soft">Loading your campus feed...</p>
      ) : (
        <div className="mt-10 space-y-12">
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl">Upcoming events</h2>
              <Link to="/events" className="text-sm font-medium text-green hover:underline">See all →</Link>
            </div>
            {events.length === 0 ? (
              <EmptyState text="No upcoming events yet. Check back soon." />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((ev) => <EventCard key={ev._id} event={ev} />)}
              </div>
            )}
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl">Latest announcements</h2>
              <Link to="/announcements" className="text-sm font-medium text-green hover:underline">See all →</Link>
            </div>
            {announcements.length === 0 ? (
              <EmptyState text="No announcements posted yet." />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {announcements.map((a) => <AnnouncementCard key={a._id} announcement={a} />)}
              </div>
            )}
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl">Popular clubs</h2>
              <Link to="/clubs" className="text-sm font-medium text-green hover:underline">See all →</Link>
            </div>
            {clubs.length === 0 ? (
              <EmptyState text="No clubs yet — be the first to create one." />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {clubs.map((c) => <ClubCard key={c._id} club={c} />)}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink/15 px-6 py-10 text-center text-slate-soft">
      {text}
    </div>
  );
}
