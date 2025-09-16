import { useEffect, useMemo, useState } from "react";

/**
 * Sidebar
 * Responsive, reusable sidebar with Tailwind CSS.
 * - Supports controlled (isOpen/onOpenChange) or uncontrolled (internal state) modes
 * - Accepts navigation items with label, href, icon (optional), and onClick override
 * - Renders optional header and footer nodes
 */
export default function Sidebar({
  items = [],
  header = null,
  footer = null,
  className = "",
  isOpen: controlledIsOpen,
  onOpenChange,
  collapseOnNavigate = true,
  activePath = typeof window !== "undefined" ? window.location.pathname : "",
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = typeof controlledIsOpen === "boolean";
  const isOpen = isControlled ? controlledIsOpen : uncontrolledOpen;

  const setOpen = (next) => {
    if (isControlled) {
      onOpenChange && onOpenChange(next);
    } else {
      setUncontrolledOpen(next);
      onOpenChange && onOpenChange(next);
    }
  };

  // Close on escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const navItems = useMemo(() => items.filter(Boolean), [items]);

  const handleItemClick = (item, evt) => {
    if (item.onClick) item.onClick(evt);
    if (collapseOnNavigate) setOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      {/* Mobile toggle button */}
      <div className="md:hidden">
        <button
          type="button"
          aria-label="Open sidebar"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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

      {/* Overlay for mobile */}
      {isOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      {/* Drawer (mobile) and Static (desktop) sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r border-gray-200 bg-white shadow-xl transition-transform duration-200 md:static md:z-auto md:translate-x-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!isOpen && undefined}
      >
        {/* Close button: mobile only */}
        <div className="flex items-center justify-between p-4 md:hidden">
          <div className="text-base font-semibold text-gray-900">Menu</div>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setOpen(false)}
            className="inline-flex items-center rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path
                fillRule="evenodd"
                d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 11-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Custom header slot (desktop or mobile) */}
        {header ? <div className="hidden p-4 md:block">{header}</div> : null}

        {/* Navigation */}
        <nav className="mt-2 flex flex-1 flex-col gap-1 p-2">
          {navItems.map((item) => {
            const isActive =
              item.active ?? (item.href ? activePath === item.href : false);
            return (
              <a
                key={item.key || item.href || item.label}
                href={item.href || "#"}
                onClick={(e) => {
                  if (item.onClick) {
                    e.preventDefault();
                    item.onClick(e);
                  }
                  handleItemClick(item, e);
                }}
                className={`group inline-flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {item.icon ? (
                  <span className="text-gray-400 group-hover:text-gray-500">
                    {item.icon}
                  </span>
                ) : null}
                <span className="truncate">{item.label}</span>
                {typeof item.badge === "number" ? (
                  <span className="ml-auto inline-flex min-w-[1.5rem] items-center justify-center rounded-full bg-gray-100 px-2 text-xs text-gray-700">
                    {item.badge}
                  </span>
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Footer slot */}
        {footer ? <div className="mt-auto p-4">{footer}</div> : null}
      </aside>
    </div>
  );
}
