const CATEGORY_COLOR = {
  academic: "text-green-dark",
  deadline: "text-coral",
  campus: "text-gold-dark",
  event: "text-green-dark",
  general: "text-slate-soft",
};

export default function AnnouncementCard({ announcement, onDelete, canDelete }) {
  const date = new Date(announcement.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <div className="pin-note p-5 pt-6">
      <span className="pin-dot" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className={`font-mono text-[11px] uppercase tracking-wide ${CATEGORY_COLOR[announcement.category] || "text-slate-soft"}`}>
            {announcement.category} {announcement.priority === "high" && "· urgent"}
          </span>
          <h3 className="mt-1 font-display text-xl leading-snug">{announcement.title}</h3>
        </div>
        {canDelete && (
          <button onClick={() => onDelete(announcement._id)} className="text-xs text-slate-soft hover:text-coral">
            remove
          </button>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{announcement.message}</p>
      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-soft">
        <span>{announcement.postedBy?.name || "Campus Admin"}</span>
        <span>{date}</span>
      </div>
    </div>
  );
}
