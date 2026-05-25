import { createFileRoute, Link } from "@tanstack/react-router";
import { SearchWidget } from "@/components/SearchWidget";
import { Sparkles, Tag, Ticket, Percent, Copy, Check } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import travel1 from "@/assets/travel-1.jpg";
import travel2 from "@/assets/travel-2.jpg";
import travel3 from "@/assets/travel-3.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const OFFERS = [
  {
    code: "VAPOR20",
    title: "20% off your first ride",
    sub: "New riders only · up to ₹250",
    Icon: Sparkles,
    tone: "from-fuchsia-500/30 via-purple-500/20 to-cyan-400/20",
  },
  {
    code: "WEEKEND10",
    title: "Flat ₹150 off weekend trips",
    sub: "Fri–Sun departures · min ₹899",
    Icon: Ticket,
    tone: "from-cyan-400/30 via-sky-400/20 to-fuchsia-500/20",
  },
  {
    code: "SLEEPER15",
    title: "15% off sleeper buses",
    sub: "AC sleepers · no min spend",
    Icon: Percent,
    tone: "from-amber-300/20 via-fuchsia-500/20 to-purple-500/30",
  },
  {
    code: "RETURN100",
    title: "₹100 off return tickets",
    sub: "Book round-trip in one go",
    Icon: Tag,
    tone: "from-emerald-300/20 via-cyan-400/20 to-purple-500/30",
  },
];

function OfferCard({ offer, delay }: { offer: typeof OFFERS[number]; delay: number }) {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopied(true);
      toast.success(`Copied ${offer.code}`);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Couldn't copy code");
    }
  };
  const { Icon } = offer;
  return (
    <div
      className="relative overflow-hidden rounded-3xl surface p-5 animate-vapor-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br ${offer.tone} opacity-60 blur-xl -z-10`} />
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-vapor-soft">
          <Icon className="h-5 w-5 text-vapor" />
        </div>
        <span className="rounded-full glass px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">Offer</span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{offer.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{offer.sub}</p>
      <button
        type="button"
        onClick={copy}
        className="mt-4 flex w-full items-center justify-between gap-2 rounded-2xl border border-dashed border-vapor/50 bg-vapor-soft/40 px-3 py-2 text-left transition hover:bg-vapor-soft"
      >
        <span className="font-mono text-sm font-semibold tracking-wider text-vapor">{offer.code}</span>
        {copied ? <Check className="h-4 w-4 text-vapor" /> : <Copy className="h-4 w-4 text-vapor opacity-70" />}
      </button>
    </div>
  );
}

function Index() {
  return (
    <div className="relative">
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-16 pb-12 text-center sm:pt-24">
        <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground animate-vapor-in">
          <span className="h-1.5 w-1.5 rounded-full bg-vapor animate-vapor-pulse" />
          Now boarding · 12 cities
        </div>

        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl animate-vapor-in">
          Ride the <span className="text-vapor animate-vapor-shimmer">vapor.</span>
          <br />Book in seconds.
        </h1>
        <p className="mt-5 max-w-xl text-balance text-muted-foreground sm:text-lg animate-vapor-in">
          Premium intercity buses, transparent prices, and a seat picker so smooth you'll book just for fun.
        </p>

        <div className="mt-12 w-full">
          <SearchWidget />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Live offers</p>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Discounts <span className="text-vapor">on tap.</span>
            </h2>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">Tap a code to copy · apply at checkout</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFERS.map((o, i) => (
            <OfferCard key={o.code} offer={o} delay={i * 80} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Curated collections</p>
          <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Pick a <span className="text-vapor">vibe.</span></h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { src: travel1, label: "Mountain Sunsets", caption: "Ooty · Mt Abu · Manali +3", slug: "mountain-sunsets" },
            { src: travel2, label: "Coastal Nights", caption: "Goa · Gokarna · Varkala +3", slug: "coastal-nights" },
            { src: travel3, label: "Tropical Dawns", caption: "Pondicherry · Coorg · Alleppey +3", slug: "tropical-dawns" },
          ].map((t) => (
            <Link
              key={t.label}
              to="/collection/$slug"
              params={{ slug: t.slug }}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl surface block"
            >
              <img
                src={t.src}
                alt={t.label}
                loading="lazy"
                width={1280}
                height={768}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{t.caption}</p>
                <p className="font-display text-2xl font-semibold">{t.label}</p>
              </figcaption>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
