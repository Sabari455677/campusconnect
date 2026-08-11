import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DEMO_ACCOUNTS = [
  { label: "Student", email: "student@campusconnect.edu" },
  { label: "Club Admin", email: "clubadmin@campusconnect.edu" },
  { label: "Faculty", email: "faculty@campusconnect.edu" },
  { label: "Admin", email: "admin@campusconnect.edu" },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't log you in. Check your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-5">
      <p className="text-center font-mono text-xs uppercase tracking-widest text-green">Welcome back</p>
      <h1 className="mt-2 text-center font-display text-3xl">Log in to CampusConnect</h1>

      <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-ink/10 bg-white p-6">
        {error && <p className="rounded-lg bg-coral-light px-3 py-2 text-sm text-coral">{error}</p>}
        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
            placeholder="you@campusconnect.edu"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-green py-2.5 font-medium text-white transition hover:bg-green-dark disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <div className="mt-5 rounded-2xl border border-dashed border-ink/15 bg-white/50 p-4">
        <p className="font-mono text-[11px] uppercase tracking-wide text-slate-soft">Try a demo account</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map((a) => (
            <button
              key={a.email}
              type="button"
              onClick={() => setForm({ email: a.email, password: "password123" })}
              className="rounded-full border border-ink/15 px-3 py-1 text-xs hover:border-green hover:text-green"
            >
              {a.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-slate-soft">Password: password123 (after running the seed script)</p>
      </div>

      <p className="mt-5 text-center text-sm text-slate-soft">
        New here? <Link to="/register" className="font-medium text-green hover:underline">Create an account</Link>
      </p>
    </div>
  );
}
