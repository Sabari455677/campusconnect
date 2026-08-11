import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/clubs", label: "Clubs" },
  { to: "/events", label: "Events" },
  { to: "/announcements", label: "Announcements" },
  { to: "/discussions", label: "Discussions" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green font-display text-lg text-white">
            C
          </span>
          <span className="font-display text-xl tracking-tight">CampusConnect</span>
        </NavLink>

        {user && (
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    isActive ? "bg-ink text-paper" : "text-ink/70 hover:bg-ink/5"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {(user.role === "admin" || user.role === "faculty" || user.role === "club_admin") && (
              <NavLink
                to="/analytics"
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    isActive ? "bg-ink text-paper" : "text-ink/70 hover:bg-ink/5"
                  }`
                }
              >
                Analytics
              </NavLink>
            )}
          </nav>
        )}

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <NotificationBell />
              <button
                onClick={() => navigate("/profile")}
                className="hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-2 py-1 pr-3 sm:flex"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold font-display text-sm text-ink">
                  {user.name?.[0]?.toUpperCase()}
                </span>
                <span className="text-sm font-medium">{user.name?.split(" ")[0]}</span>
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="rounded-full border border-ink/15 px-3.5 py-1.5 text-sm font-medium text-ink/70 transition hover:border-coral hover:text-coral"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="text-sm font-medium text-ink/70 hover:text-ink">
                Log in
              </NavLink>
              <NavLink
                to="/register"
                className="rounded-full bg-green px-4 py-2 text-sm font-medium text-white transition hover:bg-green-dark"
              >
                Join CampusConnect
              </NavLink>
            </>
          )}
        </div>
      </div>

      {user && (
        <nav className="flex gap-1 overflow-x-auto border-t border-ink/5 px-5 py-2 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3 py-1 text-sm ${isActive ? "bg-ink text-paper" : "text-ink/70"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
