import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Painel", end: true, icon: "dashboard" },
  { to: "/expenses", label: "Despesas", end: false, icon: "expenses" },
  { to: "/settings", label: "Definições", end: false, icon: "settings" },
];

type NavIconName = (typeof links)[number]["icon"];

function NavIcon({ name }: { name: NavIconName }) {
  if (name === "dashboard") {
    return (
      <svg
        aria-hidden="true"
        className="size-5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3.75" y="3.75" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.75" y="3.75" width="6.5" height="6.5" rx="1.5" />
        <rect x="3.75" y="13.75" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.75" y="13.75" width="6.5" height="6.5" rx="1.5" />
      </svg>
    );
  }

  if (name === "expenses") {
    return (
      <svg
        aria-hidden="true"
        className="size-5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6.75 3.75h10.5a1.5 1.5 0 0 1 1.5 1.5v15l-2.25-1.5-2.25 1.5-2.25-1.5-2.25 1.5-2.25-1.5-2.25 1.5v-15a1.5 1.5 0 0 1 1.5-1.5Z" />
        <path d="M9 8.25h6M9 12h6M9 15.75h3" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
      <circle cx="8" cy="6" r="1.75" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1.75" fill="currentColor" stroke="none" />
      <circle cx="10" cy="18" r="1.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="border-b border-vermilion-100 bg-white md:sticky md:top-0 md:h-screen md:w-60 md:flex-none md:overflow-y-auto md:border-b-0 md:border-r">
      <nav
        className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-4 sm:px-6 md:flex md:h-full md:max-w-none md:flex-col md:gap-0 md:px-4 md:py-7"
        aria-label="Navegação principal"
      >
        <NavLink
          to="/"
          end
          className="flex items-center gap-3 text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion-700 focus-visible:ring-offset-2"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-vermilion-50 text-vermilion-800">
            <svg
              aria-hidden="true"
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.25h16M6.75 16v-4.5M12 16V7.25M17.25 16v-6" />
            </svg>
          </span>
          <span>Finanças Pessoal</span>
        </NavLink>
        <div className="flex flex-wrap gap-2 md:mt-10 md:flex-col">
          {links.map(({ to, label, end, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion-700 focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-vermilion-600 text-slate-950 shadow-sm shadow-vermilion-800/20"
                    : "text-slate-600 hover:bg-vermilion-50 hover:text-vermilion-800"
                }`
              }
            >
              <NavIcon name={icon} />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
