import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function ClubDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [club, setClub] = useState(null);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ title: "", message: "" });
  const [posting, setPosting] = useState(false);

  const load = () => api.get(`/clubs/${id}`).then((res) => setClub(res.data));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!club) return <p className="px-5 py-10 text-center text-slate-soft">Loading club...</p>;

  const isMember = club.members?.some((m) => m._id === user?._id);
  const isAdmin = club.admins?.some((a) => a._id === user?._id) || user?.role === "admin";

  const toggleMembership = async () => {
    setBusy(true);
    try {
      await api.post(`/clubs/${id}/${isMember ? "leave" : "join"}`);
      await load();
    } finally {
      setBusy(false);
    }
  };

  const postAnnouncement = async (e) => {
    e.preventDefault();
    setPosting(true);
    try {
      await api.post(`/clubs/${id}/announcements`, form);
      setForm({ title: "", message: "" });
      await load();
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="rounded-2xl bg-ink p-8 text-paper">
        <span className="font-mono text-xs uppercase tracking-widest text-gold">{club.category}</span>
        <h1 className="mt-2 font-display text-3xl">{club.name}</h1>
        <p className="mt-2 max-w-2xl text-paper/70">{club.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="text-sm text-paper/70">{club.members?.length || 0} members</span>
          {user && !isAdmin && (
            <button
              onClick={toggleMembership}
              disabled={busy}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                isMember ? "border border-paper/30 text-paper hover:border-coral hover:text-coral" : "bg-gold text-ink hover:bg-gold-dark"
              }`}
            >
              {isMember ? "Leave club" : "Join club"}
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_260px]">
        <div>
          <h2 className="font-display text-2xl">Club announcements</h2>
          {isAdmin && (
            <form onSubmit={postAnnouncement} className="mt-3 space-y-2 rounded-2xl border border-ink/10 bg-white p-4">
              <input
                required
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm outline-none focus:border-green"
              />
              <textarea
                required
                placeholder="What's the update?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={2}
                className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm outline-none focus:border-green"
              />
              <button disabled={posting} className="rounded-full bg-green px-4 py-1.5 text-sm font-medium text-white hover:bg-green-dark">
                {posting ? "Posting..." : "Post to members"}
              </button>
            </form>
          )}

          <div className="mt-4 space-y-3">
            {club.announcements?.length === 0 ? (
              <p className="text-slate-soft">No announcements yet.</p>
            ) : (
              club.announcements.map((a, i) => (
                <div key={i} className="pin-note p-4 pt-5">
                  <span className="pin-dot" />
                  <h3 className="font-display text-lg">{a.title}</h3>
                  <p className="mt-1 text-sm text-ink/80">{a.message}</p>
                  <p className="mt-2 font-mono text-[11px] text-slate-soft">
                    {new Date(a.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl">Members</h2>
          <div className="mt-3 space-y-2">
            {club.members?.slice(0, 12).map((m) => (
              <div key={m._id} className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white px-3 py-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-light font-display text-sm text-green-dark">
                  {m.name?.[0]}
                </span>
                <div className="text-sm">
                  <p className="font-medium leading-tight">{m.name}</p>
                  <p className="text-xs text-slate-soft">{m.department}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
