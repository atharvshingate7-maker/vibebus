import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { ArrowLeftRight, CalendarIcon, MapPin, Search } from "lucide-react";
import { CITIES } from "@/lib/vibebus-data";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

function CityPicker({ value, onChange, label, placeholder }: { value: string; onChange: (v: string) => void; label: string; placeholder: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className="space-y-1.5">
        <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="group flex w-full items-center gap-3 rounded-2xl bg-secondary px-4 py-3 text-left transition hover:bg-secondary/70"
          >
            <MapPin className="h-5 w-5 text-vapor opacity-80" />
            <span className={cn("font-display text-lg font-semibold", !value && "text-muted-foreground font-normal")}>
              {value || placeholder}
            </span>
          </button>
        </PopoverTrigger>
      </div>
      <PopoverContent className="w-72 rounded-2xl p-2 border-border/60 bg-popover" align="start">
        <div className="max-h-72 overflow-auto">
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => { onChange(c); setOpen(false); }}
              className={cn(
                "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-secondary",
                value === c && "bg-secondary text-vapor font-semibold",
              )}
            >
              <MapPin className="h-4 w-4 opacity-60" /> {c}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function SearchWidget() {
  const navigate = useNavigate();
  const [from, setFrom] = React.useState("Bangalore");
  const [to, setTo] = React.useState("Goa");
  const [date, setDate] = React.useState<Date | undefined>(() => {
    const d = new Date(); d.setDate(d.getDate() + 1); return d;
  });

  const swap = () => { setFrom(to); setTo(from); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!from || !to || from === to || !date) return;
    navigate({
      to: "/buses",
      search: { from, to, date: date.toISOString().slice(0, 10) },
    });
  };

  return (
    <form
      onSubmit={submit}
      className="relative w-full max-w-5xl rounded-[2rem] surface p-6 sm:p-8 shadow-vapor animate-vapor-in"
    >
      <div className="absolute -inset-px rounded-[2rem] bg-vapor opacity-25 blur-2xl -z-10" />
      <div className="grid items-end gap-3 lg:grid-cols-[1fr_auto_1fr_1fr_auto]">
        <CityPicker label="From" value={from} onChange={setFrom} placeholder="Origin city" />

        <button
          type="button"
          onClick={swap}
          aria-label="Swap cities"
          className="hidden lg:flex h-12 w-12 items-center justify-center self-end rounded-full border-vapor hover:bg-vapor-soft transition"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>

        <CityPicker label="To" value={to} onChange={setTo} placeholder="Destination" />

        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Date of journey</Label>
          <Popover>
            <PopoverTrigger asChild>
              <button type="button" className="flex w-full items-center gap-3 rounded-2xl bg-secondary px-4 py-3 text-left transition hover:bg-secondary/70">
                <CalendarIcon className="h-5 w-5 text-vapor opacity-80" />
                <span className="font-display text-lg font-semibold">
                  {date ? format(date, "d MMM, EEE") : "Pick date"}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 rounded-2xl bg-popover border-border/60" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>

        <Button type="submit" variant="vapor" size="xl" className="lg:self-end">
          <Search className="h-5 w-5" /> Search Buses
        </Button>
      </div>
    </form>
  );
}
