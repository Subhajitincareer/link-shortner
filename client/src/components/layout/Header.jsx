import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Header = ({ onOpenMenu }) => {
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsAuthed(Boolean(token));
    const onStorage = () =>
      setIsAuthed(Boolean(localStorage.getItem("authToken")));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsAuthed(false);
    // Soft refresh to update any token-based UI
    try {
      window.dispatchEvent(new Event("storage"));
    } catch {
      /* ignore */
    }
    // Redirect to login page
    window.location.href = "/login";
  };

  return (
    <header className="border-b bg-white shadow-sm">
      <nav className="container-custom">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-primary-600"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-primary-600 text-white">
              LS
            </span>
            <span>LinkShort</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link
              to="/"
              className="text-gray-600 transition-colors hover:text-primary-600"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-600 transition-colors hover:text-primary-600"
            >
              About
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {isAuthed ? (
              <>
                <div className="hidden items-center gap-2 sm:flex">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700">
                    U
                  </div>
                  <span className="text-sm text-gray-700">Logged in</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:text-primary-600"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center rounded-md bg-primary-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-primary-700"
                >
                  Sign up
                </Link>
              </>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => onOpenMenu && onOpenMenu()}
              className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-600 md:hidden"
              aria-label="Open menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zm0 10.5a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12z"
                  clipRule="evenodd"
                />
              </svg>
              Menu
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
