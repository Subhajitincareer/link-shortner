import { useState } from "react";

export default function LinkOutputBox({ shortUrl = "", onReset }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // no-op
    }
  };

  return (
    <div className="w-full rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-700">
            Your shortened link
          </p>
          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            className="block truncate text-indigo-600 hover:underline"
          >
            {shortUrl}
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Open
          </a>
          {onReset ? (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Shorten another
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
