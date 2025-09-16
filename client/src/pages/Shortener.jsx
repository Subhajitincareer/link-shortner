import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import LinkShortenerInput from "../components/LinkShortenerInput";
import LinkOutputBox from "../components/LinkOutputBox";
import LinksTable from "../components/LinksTable";
import api from "../services/api";

export default function Shortener() {
  const [loading, setLoading] = useState(false);
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (longUrl) => {
    setError("");
    setLoading(true);
    try {
      const resp = await api.post("/api/links", { url: longUrl });
      setShortUrl(resp.data?.shortUrl || resp.data?.data?.shortUrl || "");
      if (!resp?.data) {
        throw new Error("Invalid response");
      }
    } catch {
      setError("Failed to shorten the link. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setShortUrl("");
    setError("");
  };

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="mb-4 text-2xl font-semibold text-gray-900">
          Link Shortener
        </h1>
        {shortUrl ? (
          <LinkOutputBox shortUrl={shortUrl} onReset={handleReset} />
        ) : (
          <LinkShortenerInput
            validateUrl
            loading={loading}
            error={error}
            onSubmit={handleSubmit}
          />
        )}
        <LinksTable />
      </div>
    </DashboardLayout>
  );
}
