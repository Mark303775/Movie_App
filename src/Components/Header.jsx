import { useTheme } from "../hooks/useTheme";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-between border-b border-amber-500/20 bg-white/85 px-4 py-4 backdrop-blur transition-colors sm:px-6 dark:bg-neutral-950/85">
      <Link
        to="/"
        className="text-lg font-bold tracking-tight text-amber-700 transition-colors hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300"
      >
        Movie App
      </Link>
      <nav className="flex items-center gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `text-sm font-medium transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${
              isActive
                ? "text-amber-700 dark:text-amber-400"
                : "text-neutral-700 dark:text-neutral-300"
            }`
          }
        >
          Home
        </NavLink>
      </nav>
      <button
        onClick={toggleTheme}
        className="rounded-full border border-amber-500/40 px-4 py-1.5 text-sm font-medium text-neutral-800 transition duration-300 hover:bg-amber-500 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:text-neutral-200"
      >
        {theme === "dark" ? "dark" : "light"}
      </button>
    </header>
  );
};

export default Header;

