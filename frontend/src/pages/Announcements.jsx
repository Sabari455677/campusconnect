import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import AnnouncementCard from "../components/AnnouncementCard";

const CATEGORIES = ["academic", "deadline", "campus", "event", "general"];

export default function Announcements() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", message: "", category: "general", priority: "normal", audience: "all" });
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    api
      .get("/announcements", { params: category ? { category } : {} })
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const canPost = user && ["faculty", "admin"].includes(user.role);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/announcements", form);
      setForm({ title: "", message: "", category: "general", priority: "normal", audience: "all" });
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't post the announcement.");
    }
  };

  const remove = async (announcementId) => {
    await api.delete(`/announcements/${announcementId}`);
    load();
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Announcements board</h1>
          <p className="mt-1 text-slate-soft">Notices, deadlines, and academic updates from across campus.</p>
        </div>
        {canPost && (
          <button
            onClick={() => setShowForm((s) => !s)}
            className="rounded-full bg-gold px-4 py-2 text-sm font-medium text-ink hover:bg-gold-dark"
          >
            {showForm ? "Cancel" : "+ Post announcement"}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={submit} className="mt-5 space-y-3 rounded-2xl border border-ink/10 bg-white p-5">
          {error && <p className="rounded-lg bg-coral-light px-3 py-2 text-sm text-coral">{error}</p>}
          <input
            required
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <textarea
            required
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-lg border border-ink/15 bg-white px-3 py-2 outline-none focus:border-green"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="rounded-lg border border-ink/15 bg-white px-3 py-2 outline-none focus:border-green"
            >
              <option value="low">Low priority</option>
              <option value="normal">Normal priority</option>
              <option value="high">High priority</option>
            </select>
            <select
              value={form.audience}
              onChange={(e) => setForm({ ...form, audience: e.target.value })}
              className="rounded-lg border border-ink/15 bg-white px-3 py-2 outline-none focus:border-green"
            >
              <option value="all">Everyone</option>
              <option value="students">Students only</option>
              <option value="faculty">Faculty only</option>
              <option value="club_admins">Club admins only</option>
            </select>
          </div>
          <button className="rounded-full bg-green px-4 py-2 text-sm font-medium text-white hover:bg-green-dark">
            Post to campus
          </button>
        </form>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory("")}
          className={`rounded-full px-3 py-1.5 text-sm ${category === "" ? "bg-ink text-paper" : "border border-ink/15"}`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1.5 text-sm capitalize ${category === c ? "bg-ink text-paper" : "border border-ink/15"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {loading ? (
          <p className="text-slate-soft">Loading announcements...</p>
        ) : items.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-ink/15 px-6 py-10 text-center text-slate-soft">
            Nothing posted yet.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <AnnouncementCard
                key={a._id}
                announcement={a}
                canDelete={user && (user._id === a.postedBy?._id || user.role === "admin")}
                onDelete={remove}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
