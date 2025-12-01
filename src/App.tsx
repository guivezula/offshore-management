import { Outlet, useLocation, useNavigate } from "react-router-dom";

const TABS = [
  { label: "Dashboard", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Reservoirs", to: "/reservoirs" },
  { label: "Well Targets", to: "/well-targets" },
] as const;

export default function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white p-4 shadow">
        <div className="container mx-auto flex gap-4 max-sm:gap-0 max-sm:justify-center">
          {TABS.map((tab) => {
            const active =
              tab.to === "/" ? pathname === "/" : pathname.startsWith(tab.to);

            return (
              <button
                key={tab.to}
                onClick={() => navigate(tab.to)}
                className={`px-3 max-sm:px-2 py-2 rounded max-sm:rounded-none ${
                  active ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
}
