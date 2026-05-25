import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth, type Booking } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";
import { Ticket, MapPin, Calendar as CalIcon, X } from "lucide-react";
import { format, parseISO, isBefore, startOfDay } from "date-fns";
import { toast } from "sonner";


export const Route = createFileRoute("/my-bookings")({
  head: () => ({
    meta: [
      { title: "My Bookings — VibeBus" },
      { name: "description", content: "Your upcoming and past VibeBus trips." },
    ],
  }),
  component: MyBookings,
});

function MyBookings() {
  const { user, bookings } = useAuth();

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-vapor shadow-vapor flex items-center justify-center">
          <Ticket className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold">Log in to see your bookings</h1>
        <p className="mt-2 text-muted-foreground">Your tickets and trip history live here.</p>
        <Button asChild variant="vapor" className="mt-6">
          <Link to="/">Back to search</Link>
        </Button>
      </div>
    );
  }

  const today = startOfDay(new Date());
  const upcoming = bookings.filter((b) => !isBefore(parseISO(b.date), today));
  const past = bookings.filter((b) => isBefore(parseISO(b.date), today));

  const initials = user.fullName.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="surface rounded-3xl p-6 sm:p-8 flex items-center gap-5">
        <div className="h-16 w-16 rounded-full bg-vapor p-[2px] shadow-vapor-sm shrink-0">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-background font-display text-xl font-bold">
            {initials}
          </div>
        </div>
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">{user.fullName}</h1>
          <p className="text-muted-foreground text-sm">{user.email}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {bookings.length} total booking{bookings.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <Section title="Upcoming trips" items={upcoming} emptyText="No upcoming trips. Plan one now!" cancellable />
      <Section title="Past trips" items={past} emptyText="No past trips yet." dim />
    </div>
  );
}

function Section({ title, items, emptyText, dim, cancellable }: { title: string; items: Booking[]; emptyText: string; dim?: boolean; cancellable?: boolean }) {
  const { cancelBooking } = useAuth();
  const handleCancel = (b: Booking) => {
    if (typeof window !== "undefined" && !window.confirm(`Cancel booking ${b.from} → ${b.to}? Seats ${b.seats.join(", ")} will be released.`)) return;
    cancelBooking(b.id);
    toast.success("Booking cancelled. Refund will be processed shortly.");
  };

  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold mb-3">{title}</h2>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground rounded-2xl surface px-5 py-6">{emptyText}</p>
      ) : (
        <div className="space-y-3">
          {items.map((b) => (
            <div key={b.id} className={`surface rounded-2xl p-5 ${dim ? "opacity-70" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-vapor" /> {b.from} → {b.to}
                  </p>
                  <p className="text-sm text-muted-foreground">{b.operator} · {b.busType}</p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                    <CalIcon className="h-3 w-3" /> {format(parseISO(b.date), "EEE, d MMM yyyy")} · {b.departure} → {b.arrival}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Seats</p>
                  <p className="font-semibold">{b.seats.join(", ")}</p>
                  <p className="font-display text-xl font-bold text-vapor mt-1">₹{b.total}</p>
                </div>
              </div>
              {cancellable && (
                <div className="mt-4 flex justify-end">
                  <Button variant="outline" size="sm" onClick={() => handleCancel(b)}>
                    <X className="h-4 w-4" /> Cancel booking
                  </Button>
                </div>
              )}
            </div>

          ))}
        </div>
      )}
    </section>
  );
}
