import { Link } from "react-router-dom";

const TYPE_LABEL = {
  workshop: "Workshop",
  competition: "Competition",
  seminar: "Seminar",
  social: "Social",
  other: "Event",
};

export default function EventCard({ event }) {
  const date = new Date(event.startAt);
  const day = date.toLocaleDateString("en-US", { day: "2-digit" });
  const month = date.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const spotsLeft = event.capacity > 0 ? event.capacity - (event.registrations?.length || 0) : null;

  return (
    <Link to={`/events/${event._id}`} className="ticket-stub flex overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex w-24 flex-col items-center justify-center bg-green-light py-4">
        <span className="font-display text-3xl leading-none text-green-dark">{day}</span>
        <span className="mt-1 font-mono text-xs tracking-widest text-green-dark">{month}</span>
      </div>
      <div className="ticket-perforation flex flex-1 flex-col justify-between px-4 py-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wide text-gold-dark">
            {TYPE_LABEL[event.type] || "Event"}
          </span>
          <h3 className="mt-1 font-display text-lg leading-snug">{event.title}</h3>
          {event.club?.name && <p className="mt-0.5 text-xs text-slate-soft">by {event.club.name}</p>}
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-soft">
          <span>{time}{event.venue ? ` · ${event.venue}` : ""}</span>
          {spotsLeft !== null && (
            <span className={spotsLeft <= 0 ? "text-coral" : ""}>
              {spotsLeft <= 0 ? "Full" : `${spotsLeft} spots left`}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
