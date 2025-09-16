import { useEffect, useState } from "react";
import api from "../services/api";

export default function LinksTable() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    const fetchLinks = async () => {
      setLoading(true);
      setError("");
      try {
        const resp = await api.get("/api/links?limit=20");
        const data = resp.data?.data || resp.data || [];
        if (mounted) setLinks(Array.isArray(data) ? data : []);
      } catch {
        if (mounted) setError("Failed to load links");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchLinks();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="mt-8 w-full overflow-x-auto">
      <div className="min-w-full rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="text-base font-semibold text-gray-900">
            Recent Links
          </h2>
          {loading ? (
            <span className="text-sm text-gray-500">Loading…</span>
          ) : null}
        </div>
        {error ? (
          <div className="px-4 pb-3 text-sm text-red-600">{error}</div>
        ) : null}
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Short
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Original
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Clicks
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Created
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {links.length === 0 ? (
              <tr>
                <td className="px-4 py-4 text-sm text-gray-500" colSpan={4}>
                  {loading ? "" : "No links yet"}
                </td>
              </tr>
            ) : (
              links.map((l) => (
                <tr key={l._id}>
                  <td className="px-4 py-3 text-sm text-indigo-600">
                    <a
                      href={l.shortUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {l.shortUrl}
                    </a>
                  </td>
                  <td className="max-w-[28rem] truncate px-4 py-3 text-sm text-gray-800">
                    <a
                      href={l.originalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {l.originalUrl}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {l.clicks ?? 0}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
