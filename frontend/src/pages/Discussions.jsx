import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Discussions() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", tag: "general" });

  const load = () => {
    setLoading(true);
    api
      .get("/discussions", { params: q ? { q } : {} })
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/discussions", form);
    setForm({ title: "", body: "", tag: "general" });
    setShowForm(false);
    load();
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Discussions</h1>
          <p className="mt-1 text-slate-soft">Ask questions, share what you know, help each other out.</p>
        </div>
        {user && (
          <button
            onClick={() => setShowForm((s) => !s)}
            className="rounded-full bg-gold px-4 py-2 text-sm font-medium text-ink hover:bg-gold-dark"
          >
            {showForm ? "Cancel" : "+ Start a thread"}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={submit} className="mt-5 space-y-3 rounded-2xl border border-ink/10 bg-white p-5">
          <input
            required
            placeholder="What's your question or topic?"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <textarea
            placeholder="Add more detail (optional)"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <input
            placeholder="Tag (e.g. academics, hostel, placements)"
            value={form.tag}
            onChange={(e) => setForm({ ...form, tag: e.target.value })}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <button className="rounded-full bg-green px-4 py-2 text-sm font-medium text-white hover:bg-green-dark">
            Post thread
          </button>
        </form>
      )}

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search discussions..."
        className="mt-6 w-full rounded-full border border-ink/15 px-4 py-2 text-sm outline-none focus:border-green"
      />

      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="text-slate-soft">Loading discussions...</p>
        ) : items.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-ink/15 px-6 py-10 text-center text-slate-soft">
            No discussions yet. Start one!
          </p>
        ) : (
          items.map((d) => (
            <Link
              key={d._id}
              to={`/discussions/${d._id}`}
              className="flex items-center justify-between rounded-xl border border-ink/10 bg-white px-4 py-3 transition hover:border-green"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wide text-gold-dark">{d.tag}</span>
                <h3 className="font-display text-lg leading-tight">{d.title}</h3>
                <p className="text-xs text-slate-soft">by {d.author?.name}</p>
              </div>
              <div className="flex flex-col items-end gap-1 text-xs text-slate-soft">
                <span>{d.replies?.length || 0} replies</span>
                <span>{d.upvotes?.length || 0} upvotes</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
