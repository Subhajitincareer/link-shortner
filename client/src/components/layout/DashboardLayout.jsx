import Sidebar from "../Sidebar";
import Header from "./Header";
import { useMemo, useState } from "react";

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAuthed =
    typeof window !== "undefined" && Boolean(localStorage.getItem("authToken"));
  const items = useMemo(
    () => [{ key: "shorten", label: "Shortener", href: "/" }],
    []
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onOpenMenu={() => setMobileOpen(true)} />
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 md:px-6">
        {/* Desktop sidebar */}
        <div className="hidden shrink-0 md:block">
          <Sidebar
            items={items}
            className="sticky top-4 h-[calc(100vh-5rem)]"
            footer={
              isAuthed ? (
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem("authToken");
                    try {
                      window.dispatchEvent(new Event("storage"));
                    } catch {
                      /* ignore */
                    }
                    window.location.href = "/login";
                  }}
                  className="inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                >
                  Logout
                </button>
              ) : null
            }
          />
        </div>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      {/* Mobile drawer sidebar */}
      <div className="md:hidden">
        <Sidebar
          isOpen={mobileOpen}
          onOpenChange={setMobileOpen}
          items={items}
          footer={
            isAuthed ? (
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem("authToken");
                  try {
                    window.dispatchEvent(new Event("storage"));
                  } catch {
                    /* ignore */
                  }
                  setMobileOpen(false);
                  window.location.href = "/login";
                }}
                className="inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
              >
                Logout
              </button>
            ) : null
          }
        />
      </div>
    </div>
  );
}
