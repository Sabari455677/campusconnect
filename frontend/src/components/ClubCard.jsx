import { Link } from "react-router-dom";

export default function ClubCard({ club }) {
  return (
    <Link
      to={`/clubs/${club._id}`}
      className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-light font-display text-xl text-gold-dark">
          {club.name?.[0]}
        </div>
        <div>
          <h3 className="font-display text-lg leading-tight">{club.name}</h3>
          <span className="font-mono text-[11px] uppercase tracking-wide text-slate-soft">{club.category}</span>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 flex-1 text-sm text-ink/70">{club.description}</p>
      <div className="mt-4 flex items-center justify-between border-t border-ink/5 pt-3 text-xs text-slate-soft">
        <span>{club.members?.length || 0} members</span>
        <span className="font-medium text-green group-hover:underline">View club →</span>
      </div>
    </Link>
  );
}
