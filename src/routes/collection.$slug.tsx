import * as React from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Sparkles } from "lucide-react";
import { COLLECTIONS, type Collection } from "@/lib/collections";

export const Route = createFileRoute("/collection/$slug")({
  head: ({ params }) => {
    const c = COLLECTIONS[params.slug];
    return {
      meta: [
        { title: c ? `${c.title} — VibeBus` : "Collection — VibeBus" },
        { name: "description", content: c?.description ?? "Curated bus routes on VibeBus." },
      ],
    };
  },
  loader: ({ params }) => {
    const collection = COLLECTIONS[params.slug];
    if (!collection) throw notFound();
    return { collection };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Collection not found</h1>
      <p className="mt-2 text-muted-foreground">Try another curated set.</p>
      <Link to="/" className="mt-6 inline-flex text-vapor hover:underline">Back home</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
      <Link to="/" className="mt-6 inline-flex text-vapor hover:underline">Back home</Link>
    </div>
  ),
  component: CollectionPage,
});

function CollectionPage() {
  const { collection } = Route.useLoaderData() as { collection: Collection };
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>

      <header className="relative mt-6 overflow-hidden rounded-[2rem] surface">
        <img src={collection.image} alt={collection.title} className="h-64 w-full object-cover sm:h-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <Sparkles className="h-3 w-3 text-vapor" /> Curated collection
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            <span className="text-vapor animate-vapor-shimmer">{collection.title}</span>
          </h1>
          <p className="mt-2 max-w-xl text-muted-foreground">{collection.description}</p>
        </div>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {collection.routes.map((r, i) => (
          <Link
            key={`${r.from}-${r.to}`}
            to="/buses"
            search={{ from: r.from, to: r.to, date: today }}
            className="group surface rounded-3xl p-5 transition hover:shadow-vapor-sm hover:-translate-y-0.5 animate-vapor-in"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground">
                  <MapPin className="h-3 w-3 text-vapor" /> {r.state}
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold">
                  {r.from} <span className="text-vapor">→</span> {r.to}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.blurb}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">From</p>
                <p className="font-display text-xl font-bold text-vapor">₹{r.fromPrice}</p>
              </div>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-vapor opacity-80 group-hover:opacity-100">
              View buses <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
