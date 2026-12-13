import Link from "next/link";
import { type Creator, fundedShare, monthlyYield } from "@/lib/data";
import { pct, usd } from "@/lib/format";
import { Avatar, Progress, categoryIcon } from "./ui";

export default function CreatorCard({ creator, large = false }: { creator: Creator; large?: boolean }) {
  const Icon = categoryIcon[creator.category];
  const share = fundedShare(creator);
  return (
    <Link
      href={`/creators/${creator.id}`}
      className={`group flex h-full flex-col rounded-[28px] border border-sage bg-white/60 transition-colors hover:border-moss hover:bg-white ${
        large ? "p-7 md:p-9" : "p-6"
      }`}
    >
      <div className="flex items-center gap-4">
        <Avatar creator={creator} size={large ? 64 : 52} />
        <div className="min-w-0">
          <h3 className={`font-bold leading-tight ${large ? "text-2xl" : "text-xl"}`}>{creator.name}</h3>
          <p className="flex items-center gap-1.5 text-sm text-soft">
            <Icon size={14} aria-hidden /> {creator.craft} · {creator.location}
          </p>
        </div>
      </div>
      <p className={`mt-4 text-soft ${large ? "text-lg" : ""}`}>{creator.short}</p>
      <div className="mt-auto pt-6">
        <div className="mb-2 flex items-baseline justify-between text-sm">
          <span className="font-semibold">{pct(share)} of monthly goal</span>
          <span className="text-soft">
            {usd(monthlyYield(creator), true)} of {usd(creator.monthlyGoal, true)}
          </span>
        </div>
        <Progress value={share} label={`${creator.name} monthly goal`} />
        <p className="mt-3 text-sm text-soft">{creator.stakers} people staking</p>
      </div>
    </Link>
  );
}
