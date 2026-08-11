import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import EventCard from "../components/EventCard";

const TYPES = ["workshop", "competition", "seminar", "social", "other"];

export default function Events() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "workshop",
    club: "",
    venue: "",
    startAt: "",
    capacity: 0,
  });
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    api
      .get("/events", { params: type ? { type } : {} })
      .then((res) => setEvents(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  useEffect(() => {
    if (user && ["club_admin", "faculty", "admin"].includes(user.role)) {
      api.get("/clubs").then((res) => setClubs(res.data));
    }
  }, [user]);

  const canCreate = user && ["club_admin", "faculty", "admin"].includes(user.role);

  const createEvent = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/events", { ...form, club: form.club || undefined });
      setForm({ title: "", description: "", type: "workshop", club: "", venue: "", startAt: "", capacity: 0 });
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create the event.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Events</h1>
          <p className="mt-1 text-slate-soft">Workshops, competitions, seminars and more — grab your spot.</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowForm((s) => !s)}
            className="rounded-full bg-gold px-4 py-2 text-sm font-medium text-ink hover:bg-gold-dark"
          >
            {showForm ? "Cancel" : "+ New event"}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={createEvent} className="mt-5 space-y-3 rounded-2xl border border-ink/10 bg-white p-5">
          {error && <p className="rounded-lg bg-coral-light px-3 py-2 text-sm text-coral">{error}</p>}
          <input
            required
            placeholder="Event title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={2}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="rounded-lg border border-ink/15 bg-white px-3 py-2 outline-none focus:border-green"
            >
              {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {clubs.length > 0 && (
              <select
                value={form.club}
                onChange={(e) => setForm({ ...form, club: e.target.value })}
                className="rounded-lg border border-ink/15 bg-white px-3 py-2 outline-none focus:border-green"
              >
                <option value="">No club (campus-wide)</option>
                {clubs.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            )}
            <input
              placeholder="Venue"
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
            />
            <input
              type="number"
              min={0}
              placeholder="Capacity (0 = unlimited)"
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
              className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
            />
            <input
              required
              type="datetime-local"
              value={form.startAt}
              onChange={(e) => setForm({ ...form, startAt: e.target.value })}
              className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green sm:col-span-2"
            />
          </div>
          <button className="rounded-full bg-green px-4 py-2 text-sm font-medium text-white hover:bg-green-dark">
            Create event
          </button>
        </form>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setType("")}
          className={`rounded-full px-3 py-1.5 text-sm ${type === "" ? "bg-ink text-paper" : "border border-ink/15"}`}
        >
          All
        </button>
        {TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`rounded-full px-3 py-1.5 text-sm capitalize ${type === t ? "bg-ink text-paper" : "border border-ink/15"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="text-slate-soft">Loading events...</p>
        ) : events.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-ink/15 px-6 py-10 text-center text-slate-soft">
            No events found.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {events.map((ev) => <EventCard key={ev._id} event={ev} />)}
          </div>
        )}
      </div>
    </div>
  );
}
