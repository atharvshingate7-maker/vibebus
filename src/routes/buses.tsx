import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { ArrowLeft } from "lucide-react";
import { BusCard } from "@/components/BusCard";
import { SeatModal } from "@/components/SeatModal";
import { generateBuses, type Bus } from "@/lib/vibebus-data";
import { format, parseISO } from "date-fns";

const searchSchema = z.object({
  from: z.string().catch("Bangalore"),
  to: z.string().catch("Goa"),
  date: z.string().catch(() => new Date().toISOString().slice(0, 10)),
});

export const Route = createFileRoute("/buses")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Available buses — VibeBus" },
      { name: "description", content: "Browse available buses and pick your seat." },
    ],
  }),
  component: BusesPage,
});

function BusesPage() {
  const { from, to, date } = Route.useSearch();
  const buses = React.useMemo(() => generateBuses(from, to), [from, to]);
  const [active, setActive] = React.useState<Bus | null>(null);

  const prettyDate = (() => { try { return format(parseISO(date), "EEE, d MMM"); } catch { return date; } })();

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition">
        <ArrowLeft className="h-4 w-4" /> Back to search
      </Link>

      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            {from} <span className="text-vapor">→</span> {to}
          </h1>
          <p className="text-muted-foreground">{prettyDate} · {buses.length} buses available</p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {buses.map((b, i) => (
          <div key={b.id} className="animate-vapor-in" style={{ animationDelay: `${i * 60}ms` }}>
            <BusCard bus={b} onView={() => setActive(b)} />
          </div>
        ))}
      </div>

      <SeatModal
        bus={active}
        open={!!active}
        onOpenChange={(o) => !o && setActive(null)}
        from={from} to={to} date={date}
        onBooked={() => { /* keep modal open to show success */ }}
      />
    </div>
  );
}
