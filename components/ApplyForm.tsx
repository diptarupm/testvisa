"use client";

import { useState } from "react";

export default function ApplyForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [passportNumber, setPassportNumber] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, passportNumber, travelDate }),
      });
      if (!res.ok) throw new Error("Something went wrong. Please try again.");
      const data = await res.json();
      setReference(data.reference);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <div className="rounded-lg border border-line bg-white p-8 text-center">
        <p className="text-sm uppercase tracking-wide text-stamp font-medium">Application received</p>
        <p className="mt-3 font-mono text-2xl">{reference}</p>
        <p className="mt-3 text-sm text-ink/60">
          Save this reference number. (This is a demo — nothing was sent to a real consulate.)
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-white p-8 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-1.5">Full name (as on passport)</label>
        <input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="input"
          placeholder="Jordan Alex Rivera"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">Email</label>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">Passport number</label>
        <input
          required
          value={passportNumber}
          onChange={(e) => setPassportNumber(e.target.value.toUpperCase())}
          className="input font-mono"
          placeholder="X1234567"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">Planned travel date</label>
        <input
          required
          type="date"
          value={travelDate}
          onChange={(e) => setTravelDate(e.target.value)}
          className="input"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-turkeyRed px-5 py-3 text-sm font-medium text-white hover:bg-turkeyRed/90 disabled:opacity-50 transition-colors"
      >
        {submitting ? "Submitting…" : "Submit application — $55"}
      </button>
    </form>
  );
}
