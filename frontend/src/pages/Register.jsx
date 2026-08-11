import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    year: "",
    role: "student",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create your account.");
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, type = "text", placeholder = "") => (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        required={type !== "text" || key === "name"}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-green"
      />
    </div>
  );

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-5 py-10">
      <p className="text-center font-mono text-xs uppercase tracking-widest text-green">Get your ID card</p>
      <h1 className="mt-2 text-center font-display text-3xl">Join CampusConnect</h1>

      <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-ink/10 bg-white p-6">
        {error && <p className="rounded-lg bg-coral-light px-3 py-2 text-sm text-coral">{error}</p>}
        {field("name", "Full name")}
        {field("email", "Email", "email", "you@campusconnect.edu")}
        {field("password", "Password", "password")}
        <div className="grid grid-cols-2 gap-3">
          {field("department", "Department", "text", "Computer Science")}
          {field("year", "Year", "text", "2nd Year")}
        </div>
        <div>
          <label className="text-sm font-medium">I am a</label>
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2 outline-none focus:border-green"
          >
            <option value="student">Student</option>
            <option value="club_admin">Club Admin</option>
            <option value="faculty">Faculty</option>
          </select>
          <p className="mt-1 text-xs text-slate-soft">System admin accounts are created separately.</p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-green py-2.5 font-medium text-white transition hover:bg-green-dark disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-soft">
        Already on CampusConnect? <Link to="/login" className="font-medium text-green hover:underline">Log in</Link>
      </p>
    </div>
  );
}
