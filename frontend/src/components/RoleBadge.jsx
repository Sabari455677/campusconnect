const LABELS = {
  student: "Student",
  club_admin: "Club Admin",
  faculty: "Faculty",
  admin: "Admin",
};

const COLORS = {
  student: "bg-green-light text-green-dark",
  club_admin: "bg-gold-light text-gold-dark",
  faculty: "bg-coral-light text-coral",
  admin: "bg-ink text-paper",
};

export default function RoleBadge({ role, className = "" }) {
  if (!role) return null;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wide ${COLORS[role] || "bg-slate-soft/20"} ${className}`}
    >
      {LABELS[role] || role}
    </span>
  );
}
