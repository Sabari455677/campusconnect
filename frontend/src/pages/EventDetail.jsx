import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function EventDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const load = () => api.get(`/events/${id}`).then((res) => setEvent(res.data));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!event) return <p className="px-5 py-10 text-center text-slate-soft">Loading event...</p>;

  const isRegistered = event.registrations?.some((r) => r._id === user?._id);
  const isFull = event.capacity > 0 && event.registrations.length >= event.capacity && !isRegistered;
  const date = new Date(event.startAt);

  const toggleRegistration = async () => {
    setBusy(true);
    setMessage("");
    try {
      await api.post(`/events/${id}/${isRegistered ? "unregister" : "register"}`);
      setMessage(isRegistered ? "Registration cancelled." : "You're registered! See you there.");
      await load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      {event.club?.name && (
        <Link to={`/clubs/${event.club._id}`} className="text-sm font-medium text-green hover:underline">
          ← {event.club.name}
        </Link>
      )}

      <div className="ticket-stub mt-3 flex flex-col overflow-hidden sm:flex-row">
        <div className="flex sm:w-40 flex-row items-center justify-center gap-3 bg-green-light py-6 sm:flex-col">
          <span className="font-display text-5xl leading-none text-green-dark">
            {date.toLocaleDateString("en-US", { day: "2-digit" })}
          </span>
          <div className="text-center">
            <p className="font-mono text-sm tracking-widest text-green-dark">
              {date.toLocaleDateString("en-US", { month: "short" }).toUpperCase()}
            </p>
            <p className="font-mono text-xs text-green-dark/70">
              {date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
            </p>
          </div>
        </div>
        <div className="ticket-perforation flex-1 p-6">
          <span className="font-mono text-[11px] uppercase tracking-wide text-gold-dark">{event.type}</span>
          <h1 className="mt-1 font-display text-2xl">{event.title}</h1>
          {event.venue && <p className="mt-1 text-sm text-slate-soft">📍 {event.venue}</p>}
          <p className="mt-4 text-ink/80">{event.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {user ? (
              <button
                onClick={toggleRegistration}
                disabled={busy || isFull}
                className={`rounded-full px-5 py-2 text-sm font-medium transition disabled:opacity-50 ${
                  isRegistered ? "border border-coral text-coral hover:bg-coral-light" : "bg-green text-white hover:bg-green-dark"
                }`}
              >
                {isFull ? "Event full" : isRegistered ? "Cancel registration" : "Register for event"}
              </button>
            ) : (
              <Link to="/login" className="rounded-full bg-green px-5 py-2 text-sm font-medium text-white hover:bg-green-dark">
                Log in to register
              </Link>
            )}
            <span className="text-sm text-slate-soft">
              {event.registrations.length}{event.capacity > 0 ? ` / ${event.capacity}` : ""} registered
            </span>
          </div>
          {message && <p className="mt-2 text-sm text-green-dark">{message}</p>}
        </div>
      </div>

      {event.registrations?.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display text-xl">Who's going</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {event.registrations.slice(0, 20).map((r) => (
              <span key={r._id} className="flex items-center gap-2 rounded-full border border-ink/10 bg-white py-1 pl-1 pr-3 text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-light font-display text-xs text-green-dark">
                  {r.name?.[0]}
                </span>
                {r.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
