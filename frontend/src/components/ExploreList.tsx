"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import CreatorCard from "./CreatorCard";
import { categories, creators, fundedShare, type Category } from "@/lib/data";

type Sort = "needs" | "popular" | "close";

export default function ExploreList() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");
  const [sort, setSort] = useState<Sort>("needs");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return creators
      .filter((c) => cat === "all" || c.category === cat)
      .filter((c) => !term || [c.name, c.craft, c.location].some((s) => s.toLowerCase().includes(term)))
      .sort((a, b) =>
        sort === "popular"
          ? b.stakers - a.stakers
          : sort === "close"
            ? fundedShare(b) - fundedShare(a)
            : fundedShare(a) - fundedShare(b),
      );
  }, [q, cat, sort]);

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-pine text-white" : "bg-leaf hover:bg-sage"}`;

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex min-w-64 flex-1 items-center gap-3 rounded-full border-2 border-sage bg-white/70 px-4 focus-within:border-moss">
          <Search size={18} aria-hidden className="text-soft" />
          <label htmlFor="q" className="sr-only">Search creators</label>
          <input
            id="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, craft or city"
            className="w-full bg-transparent py-3 outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-semibold">Sort by</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-full border-2 border-sage bg-white/70 px-4 py-2.5 text-sm font-semibold"
          >
            <option value="needs">Needs the most support</option>
            <option value="close">Closest to goal</option>
            <option value="popular">Most supporters</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button className={chip(cat === "all")} aria-pressed={cat === "all"} onClick={() => setCat("all")}>
          Everyone
        </button>
        {categories.map((c) => (
          <button key={c.id} className={chip(cat === c.id)} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-soft" aria-live="polite">
        {list.length} {list.length === 1 ? "creator" : "creators"}
      </p>

      {list.length ? (
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[32px] bg-leaf p-10 text-center">
          <p className="text-xl font-semibold">No one matches that yet</p>
          <p className="mt-1 text-soft">Try a different search or choose Everyone.</p>
          <button
            onClick={() => {
              setQ("");
              setCat("all");
            }}
            className="mt-4 rounded-full bg-pine px-6 py-2.5 font-semibold text-white"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
