import { useDispatch } from "react-redux";
import {
  BrowserRouter,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import ProjectFormPage from "./pages/ProjectFormPage";
import type { AppDispatch } from "./store";
import { logout } from "./store/authSlice";

const DashboardIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 10.5 12 4l8 6.5" />
    <path d="M6.5 9.5V20h11V9.5" />
    <path d="M10 20v-5.5h4V20" />
  </svg>
);

const ProjectsIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
    <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6H20a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.6Z" />
  </svg>
);

const LogoIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="4" width="8" height="7" rx="2" />
    <rect x="13" y="4" width="8" height="4" rx="2" />
    <rect x="13" y="10" width="8" height="10" rx="2" />
    <rect x="3" y="13" width="8" height="7" rx="2" />
  </svg>
);

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    Icon: DashboardIcon,
    end: true,
  },
  {
    to: "/projects",
    label: "Projects",
    Icon: ProjectsIcon,
  },
  {
    to: null,
    label: "Settings",
    Icon: SettingsIcon,
  },
] as const;

const AppShell = () => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-brand">
          <div className="app-brand-mark">
            <LogoIcon />
          </div>
          <div className="app-brand-text">
            <p className="app-brand-title">ProjectHub</p>
          </div>
        </div>

        <nav className="app-nav" aria-label="Primary">
          {navItems.map(({ to, label, Icon, end }: any) => {
            if (!to) {
              return (
                <div key={label} className="app-nav-link">
                  <span className="app-nav-icon">
                    <Icon />
                  </span>
                  {label}
                </div>
              );
            }

            return (
              <NavLink
                key={label}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `app-nav-link${isActive ? " is-active" : ""}`
                }
              >
                <span className="app-nav-icon">
                  <Icon />
                </span>
                {label}
              </NavLink>
            );
          })}
        </nav>

        <div className="app-sidebar-footer">
          <button
            type="button"
            className="button-outline"
            onClick={() => dispatch(logout())}
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/projects" element={<DashboardPage />} />
          <Route path="/projects/new" element={<ProjectFormPage />} />
          <Route path="/projects/:id" element={<ProjectDetailsPage />} />
          <Route path="/projects/:id/edit" element={<ProjectFormPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
