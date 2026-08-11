import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import ClubCard from "../components/ClubCard";

export default function Clubs() {
  const { user } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", category: "", description: "" });
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    api
      .get("/clubs", { params: q ? { q } : {} })
      .then((res) => setClubs(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const canCreate = user && ["club_admin", "faculty", "admin"].includes(user.role);

  const createClub = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/clubs", form);
      setForm({ name: "", category: "", description: "" });
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create the club.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Clubs & organizations</h1>
          <p className="mt-1 text-slate-soft">Find your people. Join a club to get their updates and events.</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowForm((s) => !s)}
            className="rounded-full bg-gold px-4 py-2 text-sm font-medium text-ink hover:bg-gold-dark"
          >
            {showForm ? "Cancel" : "+ New club"}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={createClub} className="mt-5 space-y-3 rounded-2xl border border-ink/10 bg-white p-5">
          {error && <p className="rounded-lg bg-coral-light px-3 py-2 text-sm text-coral">{error}</p>}
          <input
            required
            placeholder="Club name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <input
            placeholder="Category (e.g. Technology, Arts, Sports)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <textarea
            placeholder="What does this club do?"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={2}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
          />
          <button className="rounded-full bg-green px-4 py-2 text-sm font-medium text-white hover:bg-green-dark">
            Create club
          </button>
        </form>
      )}

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search clubs..."
        className="mt-6 w-full max-w-sm rounded-full border border-ink/15 px-4 py-2 text-sm outline-none focus:border-green"
      />

      <div className="mt-6">
        {loading ? (
          <p className="text-slate-soft">Loading clubs...</p>
        ) : clubs.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-ink/15 px-6 py-10 text-center text-slate-soft">
            No clubs found.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clubs.map((c) => <ClubCard key={c._id} club={c} />)}
          </div>
        )}
      </div>
    </div>
  );
}
