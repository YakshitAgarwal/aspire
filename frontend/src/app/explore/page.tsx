import type { Metadata } from "next";
import ExploreList from "@/components/ExploreList";

export const metadata: Metadata = { title: "Explore creators · Aspire" };

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-4 md:px-8">
      <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Choose who your interest helps</h1>
      <p className="mt-4 max-w-xl text-xl text-soft">
        Every creator here is waiting for a first break. Back one, or back several. Your deposit stays yours either way.
      </p>
      <p className="mt-2 text-sm text-soft">Preview build: creators and amounts are sample data.</p>
      <ExploreList />
    </div>
  );
}
