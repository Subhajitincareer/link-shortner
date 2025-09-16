import { useState } from "react";

/**
 * LinkShortenerInput
 * A reusable input + button component for entering a long URL and submitting it.
 * Tailwind CSS is used for styling.
 */
export default function LinkShortenerInput({
  onSubmit,
  placeholder = "Paste a long URL to shorten…",
  buttonText = "Shorten",
  defaultValue = "",
  loading = false,
  error = "",
  className = "",
  validateUrl = false,
}) {
  const [urlInput, setUrlInput] = useState(defaultValue);
  const [localError, setLocalError] = useState("");

  const isValidUrl = (value) => {
    try {
      // Allow missing protocol by attempting to prepend https://
      const candidate = /^(https?:)?\/\//i.test(value)
        ? value
        : `https://${value}`;
      // eslint-disable-next-line no-new
      new URL(candidate);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError("");

    if (!urlInput.trim()) {
      setLocalError("Please enter a URL.");
      return;
    }

    if (validateUrl && !isValidUrl(urlInput.trim())) {
      setLocalError("Please enter a valid URL.");
      return;
    }

    if (typeof onSubmit === "function") {
      onSubmit(urlInput.trim());
    }
  };

  const showError = localError || error;

  return (
    <form onSubmit={handleSubmit} className={`w-full ${className}`}>
      <div className="flex w-full items-stretch gap-2">
        <label htmlFor="link-input" className="sr-only">
          Long URL
        </label>
        <input
          id="link-input"
          type="url"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder={placeholder}
          className={`flex-1 rounded-lg border px-4 py-3 text-sm outline-none transition
            focus:ring-2 focus:ring-indigo-500
            ${
              showError
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300"
            }
          `}
          aria-invalid={Boolean(showError)}
          aria-describedby={showError ? "link-input-error" : undefined}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition
            hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60
          `}
        >
          {loading ? "Shortening…" : buttonText}
        </button>
      </div>

      {showError ? (
        <p id="link-input-error" className="mt-2 text-sm text-red-600">
          {showError}
        </p>
      ) : null}

      <p className="mt-3 text-xs text-gray-500">
        Tip: You can paste URLs with or without https://
      </p>
    </form>
  );
}
