import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import StakePanel from "@/components/StakePanel";
import { Avatar, Progress, categoryIcon } from "@/components/ui";
import { creators, fundedShare, getCreator, monthlyYield } from "@/lib/data";
import { pct, usd } from "@/lib/format";

export function generateStaticParams() {
  return creators.map((c) => ({ id: c.id }));
}

export default async function CreatorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const creator = getCreator(id);
  if (!creator) notFound();
  const Icon = categoryIcon[creator.category];
  const share = fundedShare(creator);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-4 md:px-8">
      <Link href="/explore" className="text-soft underline underline-offset-4 hover:text-pine">
        All creators
      </Link>

      <div className="mt-6 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex items-center gap-5">
            <Avatar creator={creator} size={84} />
            <div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">{creator.name}</h1>
              <p className="mt-1 flex items-center gap-2 text-soft">
                <Icon size={16} aria-hidden /> {creator.craft} · {creator.location}
              </p>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-xl leading-relaxed">{creator.story}</p>

          <div className="mt-10 rounded-[32px] bg-leaf p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-bold">This month’s funding</h2>
              <p className="text-soft">{creator.stakers} people staking</p>
            </div>
            <p className="mt-3 font-display text-4xl font-bold">
              {usd(monthlyYield(creator), true)}
              <span className="text-xl font-semibold text-soft"> of {usd(creator.monthlyGoal, true)} goal</span>
            </p>
            <div className="mt-4">
              <Progress value={share} label={`${creator.name} monthly funding`} />
            </div>
            <p className="mt-3 text-soft">
              {pct(share)} covered by interest on {usd(creator.totalStaked, true)} staked. Every staker still holds their own deposit.
            </p>
          </div>

          <h2 className="mt-12 text-2xl font-bold">What the yield pays for</h2>
          <ul className="mt-4 space-y-3">
            {creator.usedFor.map((u) => (
              <li key={u} className="flex items-start gap-3 text-lg">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-marigold">
                  <Check size={14} aria-hidden />
                </span>
                {u}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-bold">Updates from {creator.name.split(" ")[0]}</h2>
          <ol className="mt-5 space-y-5 border-l-2 border-sage pl-6">
            {creator.updates.map((u) => (
              <li key={u.text} className="relative">
                <span aria-hidden className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-moss" />
                <p className="text-sm font-semibold text-soft">{u.date}</p>
                <p className="text-lg">{u.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <StakePanel creator={creator} />
      </div>
    </div>
  );
}
