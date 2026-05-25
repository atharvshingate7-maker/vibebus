import { Star, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Bus } from "@/lib/vibebus-data";

export function BusCard({ bus, onView }: { bus: Bus; onView: () => void }) {
  const available = bus.totalSeats - bus.bookedSeats.length;
  return (
    <div className="group surface rounded-3xl p-5 sm:p-6 transition hover:shadow-vapor-sm hover:-translate-y-0.5">
      <div className="grid gap-5 lg:grid-cols-[1.4fr_2fr_auto] lg:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold">{bus.operator}</h3>
          <p className="text-sm text-muted-foreground">{bus.busType}</p>
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-vapor-soft px-2.5 py-1 text-xs font-semibold">
            <Star className="h-3 w-3 fill-current text-vapor" />
            {bus.rating.toFixed(1)}
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div>
            <p className="font-display text-2xl font-bold">{bus.departure}</p>
            <p className="text-xs text-muted-foreground">Departure</p>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" /> {bus.duration}
            </div>
            <div className="mt-1 h-px w-full bg-vapor opacity-60" />
          </div>
          <div>
            <p className="font-display text-2xl font-bold">{bus.arrival}</p>
            <p className="text-xs text-muted-foreground">Arrival</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end">
          <div className="lg:text-right">
            <p className="font-display text-2xl font-bold text-vapor">₹{bus.price}</p>
            <p className="text-xs text-muted-foreground">{available} seats left</p>
          </div>
          <Button variant="vapor" onClick={onView}>
            View Seats <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
