import { useEffect, useState } from "react";
import api from "../services/api";

const ROLE_LABEL = { student: "Students", club_admin: "Club Admins", faculty: "Faculty", admin: "Admins" };

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-5">
      <p className="font-mono text-[11px] uppercase tracking-wide text-slate-soft">{label}</p>
      <p className="mt-1 font-display text-4xl">{value}</p>
    </div>
  );
}

function BarRow({ label, value, max, color }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span>{label}</span>
        <span className="font-mono text-xs text-slate-soft">{value}</span>
      </div>
      <div className="mt-1 h-2.5 rounded-full bg-ink/5">
        <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${Math.max(pct, 3)}%` }} />
      </div>
    </div>
  );
}

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/analytics/overview").then((res) => setData(res.data));
  }, []);

  if (!data) return <p className="px-5 py-10 text-center text-slate-soft">Crunching campus engagement numbers...</p>;

  const maxClubMembers = Math.max(1, ...data.topClubs.map((c) => c.memberCount));
  const maxEventRegs = Math.max(1, ...data.eventParticipation.map((e) => e.registrations));

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <h1 className="font-display text-3xl">Engagement analytics</h1>
      <p className="mt-1 text-slate-soft">A pulse check on how the campus is using CampusConnect.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        <StatCard label="Students & staff" value={data.totals.users} />
        <StatCard label="Clubs" value={data.totals.clubs} />
        <StatCard label="Events" value={data.totals.events} />
        <StatCard label="Discussion threads" value={data.totals.discussions} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-ink/10 bg-white p-6">
          <h2 className="font-display text-xl">Community by role</h2>
          <div className="mt-4 space-y-3">
            {data.roleBreakdown.map((r) => (
              <BarRow
                key={r._id}
                label={ROLE_LABEL[r._id] || r._id}
                value={r.count}
                max={Math.max(1, ...data.roleBreakdown.map((x) => x.count))}
                color="bg-green"
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6">
          <h2 className="font-display text-xl">Top clubs by membership</h2>
          <div className="mt-4 space-y-3">
            {data.topClubs.length === 0 ? (
              <p className="text-sm text-slate-soft">No clubs yet.</p>
            ) : (
              data.topClubs.map((c) => (
                <BarRow key={c._id} label={c.name} value={c.memberCount} max={maxClubMembers} color="bg-gold" />
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6 lg:col-span-2">
          <h2 className="font-display text-xl">Upcoming event registrations</h2>
          <div className="mt-4 space-y-3">
            {data.eventParticipation.length === 0 ? (
              <p className="text-sm text-slate-soft">No upcoming events yet.</p>
            ) : (
              data.eventParticipation.map((e, i) => (
                <BarRow
                  key={i}
                  label={e.title}
                  value={e.registrations}
                  max={maxEventRegs}
                  color="bg-coral"
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
