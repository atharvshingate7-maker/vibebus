import * as React from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, Ticket } from "lucide-react";
import type { Bus } from "@/lib/vibebus-data";
import { useAuth } from "@/lib/auth-store";
import { AuthModal } from "./AuthModal";

function seatGrid(total: number, layout: "2x2" | "sleeper") {
  const cols = layout === "sleeper" ? ["A", "B", "", "C"] : ["A", "B", "", "C", "D"];
  const seatsPerRow = layout === "sleeper" ? 3 : 4;
  const rows = Math.ceil(total / seatsPerRow);
  return { rows, cols };
}

export function SeatModal({
  bus, open, onOpenChange, from, to, date, onBooked,
}: {
  bus: Bus | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  from: string; to: string; date: string;
  onBooked: () => void;
}) {
  const { user, addBooking } = useAuth();
  const [selected, setSelected] = React.useState<string[]>([]);
  const [authOpen, setAuthOpen] = React.useState(false);
  const [success, setSuccess] = React.useState<null | string>(null);

  React.useEffect(() => {
    if (!open) { setSelected([]); setSuccess(null); }
  }, [open]);

  if (!bus) return null;

  const { rows, cols } = seatGrid(bus.totalSeats, bus.layout);
  const total = selected.length * bus.price;

  const toggle = (id: string) => {
    if (bus.bookedSeats.includes(id)) return;
    setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  };

  const proceed = () => {
    if (!user) { setAuthOpen(true); return; }
    if (selected.length === 0) return;
    const booking = addBooking({
      from, to, date,
      operator: bus.operator, busType: bus.busType,
      departure: bus.departure, arrival: bus.arrival,
      seats: selected, total,
    });
    setSuccess(booking.id);
    onBooked();
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-2xl rounded-3xl border-border/60 bg-card p-0 overflow-hidden max-h-[92vh] flex flex-col">
          <div className="h-1.5 bg-vapor shrink-0" />
          <div className="p-6 sm:p-8 overflow-y-auto">
            <DialogTitle className="font-display text-2xl">{bus.operator}</DialogTitle>
            <DialogDescription>
              {bus.busType} · {from} → {to} · {bus.departure}
            </DialogDescription>

            {success ? (
              <div className="mt-8 flex flex-col items-center text-center py-8">
                <div className="rounded-full bg-vapor p-4 shadow-vapor animate-vapor-pulse">
                  <CheckCircle2 className="h-10 w-10 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl mt-4">Booking confirmed!</h3>
                <p className="text-muted-foreground mt-1">Your seats {selected.join(", ")} are reserved.</p>
                <p className="text-xs text-muted-foreground mt-1">Ref: {success.slice(0, 8).toUpperCase()}</p>
                <Button variant="vapor" className="mt-6" onClick={() => onOpenChange(false)}>Done</Button>
              </div>
            ) : (
              <>
                <div className="mt-6 flex items-center gap-5 text-xs text-muted-foreground">
                  <Legend dotClass="border-border bg-transparent border-2" label="Available" />
                  <Legend dotClass="bg-vapor shadow-vapor-sm" label="Selected" />
                  <Legend dotClass="bg-muted/50 border border-border" label="Booked" />
                </div>

                <div className="mt-5 rounded-2xl border border-border/60 bg-background/40 p-5">
                  <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Front of bus</span>
                    <span>Steering 🚍</span>
                  </div>
                  <div className="space-y-2">
                    {Array.from({ length: rows }).map((_, r) => (
                      <div
                        key={r}
                        className="grid gap-2"
                        style={{ gridTemplateColumns: cols.map((c) => c === "" ? "1.25rem" : "1fr").join(" ") }}
                      >
                        {cols.map((c, ci) => {
                          if (c === "") return <div key={ci} />;
                          const id = `${r + 1}${c}`;
                          const booked = bus.bookedSeats.includes(id);
                          const sel = selected.includes(id);
                          return (
                            <button
                              key={id}
                              type="button"
                              disabled={booked}
                              onClick={() => toggle(id)}
                              className={cn(
                                "h-10 sm:h-11 rounded-xl text-xs font-semibold transition",
                                booked && "bg-muted/50 text-muted-foreground/50 cursor-not-allowed border border-border",
                                !booked && !sel && "border-2 border-border hover:border-vapor-1 hover:bg-vapor-soft",
                                sel && "bg-vapor text-primary-foreground shadow-vapor-sm scale-105",
                              )}
                              style={sel ? undefined : booked ? undefined : { borderColor: "var(--border)" }}
                            >
                              {id}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {!success && (
            <div className="border-t border-border/60 glass p-4 sm:p-5 flex items-center justify-between gap-3 shrink-0">
              <div>
                <p className="text-xs text-muted-foreground">
                  {selected.length === 0 ? "No seats selected" : `${selected.length} seat${selected.length > 1 ? "s" : ""}: ${selected.join(", ")}`}
                </p>
                <p className="font-display text-2xl font-bold text-vapor">₹{total}</p>
              </div>
              <Button variant="vapor" size="lg" disabled={selected.length === 0} onClick={proceed}>
                <Ticket className="h-4 w-4" /> Proceed to Book
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} initialMode="login" />
    </>
  );
}

function Legend({ dotClass, label }: { dotClass: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("h-3 w-3 rounded-md", dotClass)} />
      {label}
    </span>
  );
}
