import ApplyForm from "@/components/ApplyForm";

const documents = [
  "Passport valid for 6+ months from entry date",
  "Digital passport-style photo",
  "Return flight itinerary",
];

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-turkeyRed font-medium mb-3">
        Turkey e-Visa
      </p>
      <h1 className="text-4xl font-semibold leading-tight text-ink">
        Apply for your Turkey e-visa online
      </h1>
      <p className="mt-3 text-ink/60">
        Electronic visa · 1–2 day processing · $55 service fee
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-ink/50">Processing time</p>
          <p className="mt-1 font-medium">1–2 days</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-ink/50">Service fee</p>
          <p className="mt-1 font-medium">$55 USD</p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium text-ink/70 mb-2">You'll need:</p>
        <ul className="space-y-1.5 text-sm text-ink/60">
          {documents.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="text-turkeyRed">—</span>
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <ApplyForm />
      </div>

      <p className="mt-8 text-center text-xs text-ink/40">
        Demo project — not affiliated with the Turkish government or Atlys.
      </p>
    </main>
  );
}
