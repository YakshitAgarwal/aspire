import { Music, Trophy, Palette, PenLine, Sparkles, type LucideIcon } from "lucide-react";
import type { Category, Creator, Tone } from "@/lib/data";

export const categoryIcon: Record<Category, LucideIcon> = {
  music: Music,
  sport: Trophy,
  art: Palette,
  dance: Sparkles,
  writing: PenLine,
};

const toneClass: Record<Tone, string> = {
  moss: "bg-moss text-white",
  berry: "bg-berry text-white",
  lake: "bg-lake text-white",
  marigold: "bg-marigold text-pine",
};

export function Avatar({ creator, size = 48 }: { creator: Pick<Creator, "name" | "tone">; size?: number }) {
  const initials = creator.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold ${toneClass[creator.tone]}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </span>
  );
}

export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="h-2.5 w-full overflow-hidden rounded-full bg-sage"
    >
      <div className="h-full rounded-full bg-marigold" style={{ width: `${Math.max(4, value * 100)}%` }} />
    </div>
  );
}
