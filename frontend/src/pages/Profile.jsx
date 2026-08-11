import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import RoleBadge from "../components/RoleBadge";

function TagInput({ label, values, onChange, placeholder }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const v = draft.trim();
    if (v && !values.includes(v)) onChange([...values, v]);
    setDraft("");
  };
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <div className="mt-1 flex flex-wrap gap-2">
        {values.map((v) => (
          <span key={v} className="flex items-center gap-1 rounded-full bg-green-light px-3 py-1 text-xs text-green-dark">
            {v}
            <button type="button" onClick={() => onChange(values.filter((x) => x !== v))} className="text-green-dark/60 hover:text-coral">
              ×
            </button>
          </span>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-ink/15 px-3 py-1.5 text-sm outline-none focus:border-green"
        />
        <button type="button" onClick={add} className="rounded-lg border border-ink/15 px-3 text-sm hover:border-green">
          Add
        </button>
      </div>
    </div>
  );
}

export default function Profile() {
  const { user, updateLocalUser } = useAuth();
  const [form, setForm] = useState(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        department: user.department || "",
        year: user.year || "",
        bio: user.bio || "",
        skills: user.skills || [],
        interests: user.interests || [],
      });
    }
  }, [user]);

  if (!form) return null;

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      const res = await api.put("/users/me/profile", form);
      updateLocalUser(res.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <h1 className="font-display text-3xl">My profile</h1>
      <p className="mt-1 text-slate-soft">This is what other students and club admins see about you.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* ID badge preview */}
        <div className="id-badge sticky top-24 h-fit p-6 pt-9 shadow-md">
          <div className="id-badge-hole" />
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-light font-display text-3xl text-gold-dark">
            {form.name?.[0]?.toUpperCase() || "?"}
          </div>
          <p className="mt-3 text-center font-display text-xl">{form.name}</p>
          <p className="text-center text-xs text-slate-soft">{form.department}{form.year ? ` · ${form.year}` : ""}</p>
          <div className="mt-3 flex justify-center">
            <RoleBadge role={user.role} />
          </div>
          <div className="mt-4 border-t border-dashed border-ink/15 pt-3 text-center font-mono text-[10px] uppercase tracking-widest text-slate-soft">
            Campus ID · {user._id?.slice(-6)}
          </div>
        </div>

        <form onSubmit={save} className="space-y-5 rounded-2xl border border-ink/10 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Department</label>
              <input
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Year</label>
              <input
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Bio</label>
            <textarea
              value={form.bio}
              maxLength={500}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              rows={3}
              className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
              placeholder="Tell the campus a bit about yourself..."
            />
          </div>

          <TagInput label="Skills" values={form.skills} onChange={(v) => setForm({ ...form, skills: v })} placeholder="e.g. Python" />
          <TagInput label="Interests" values={form.interests} onChange={(v) => setForm({ ...form, interests: v })} placeholder="e.g. Robotics" />

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-green px-5 py-2 font-medium text-white transition hover:bg-green-dark disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
            {saved && <span className="text-sm text-green">Saved</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
