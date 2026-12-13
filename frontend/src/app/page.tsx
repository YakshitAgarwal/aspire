import Link from "next/link";
import { HandHeart, Info, ShieldCheck } from "lucide-react";
import OrchardHero from "@/components/OrchardHero";
import CreatorCard from "@/components/CreatorCard";
import Faq from "@/components/Faq";
import { creators } from "@/lib/data";
import { APY } from "@/lib/config";

export default function Home() {
  const featured = creators.slice(0, 3);
  return (
    <div className="pb-24">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-8 pt-6 md:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-12">
        <div className="rise">
          <h1 className="text-[clamp(2.6rem,6vw,4.6rem)] font-bold leading-[1.02]">
            Keep every dollar. Lift someone who is rising.
          </h1>
          <p className="mt-6 max-w-xl text-xl text-soft">
            Stake USDC for an undiscovered artist or athlete. Their funding comes from the interest your stake earns.
            Your deposit stays yours, and you can withdraw all of it whenever you like.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/explore" className="rounded-full bg-marigold px-7 py-3.5 text-lg font-semibold text-pine hover:brightness-95">
              Choose who to back
            </Link>
            <Link href="#how" className="rounded-full border-2 border-pine px-7 py-3 text-lg font-semibold hover:bg-leaf">
              See how it works
            </Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-soft">
            <ShieldCheck size={20} aria-hidden className="text-moss" />
            No fees in this preview. Withdraw in one step.
          </p>
        </div>
        <OrchardHero />
      </section>

      <section id="how" className="mx-auto mt-24 max-w-6xl scroll-mt-6 px-5 md:px-8">
        <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">Your deposit stays put. Only the interest travels.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-[1fr_1.1fr_1fr] md:items-stretch">
          <div className="rounded-[36px] bg-pine p-8 text-white">
            <p className="font-display text-3xl font-bold">You stake $1,000</p>
            <p className="mt-3 text-sage">Pick a creator and deposit USDC. You get your stake back as a balance you can see at any time.</p>
          </div>
          <div className="rounded-[36px] rounded-tr-[96px] bg-sage p-8">
            <p className="font-display text-3xl font-bold">The vault earns about {(APY * 100).toFixed(1)}% a year</p>
            <p className="mt-3 text-soft">Your deposit sits in a lending vault. The interest it earns is separated from your principal as it arrives.</p>
          </div>
          <div className="grid gap-5">
            <div className="rounded-[28px] bg-moss p-6 text-white">
              <p className="font-display text-xl font-bold">$1,000 is still yours</p>
              <p className="mt-1 text-leaf">Withdraw all or some at any time.</p>
            </div>
            <div className="rounded-[28px] rounded-bl-[64px] bg-marigold p-6">
              <p className="font-display text-xl font-bold">About $42 a year goes to your creator</p>
              <p className="mt-1">Paid out monthly for training, studio time and materials.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-xl text-4xl font-bold leading-tight md:text-5xl">People who could use a first break</h2>
          <Link href="/explore" className="font-semibold underline decoration-2 underline-offset-4 hover:text-moss">
            See all creators
          </Link>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <CreatorCard creator={featured[0]} large />
          <div className="grid gap-5">
            <CreatorCard creator={featured[1]} />
            <CreatorCard creator={featured[2]} />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5 md:px-8">
        <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">What we promise, and what to know</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-[36px] bg-leaf p-8">
            <h3 className="flex items-center gap-3 text-2xl font-bold">
              <HandHeart aria-hidden className="text-moss" /> Our promise
            </h3>
            <ul className="mt-5 space-y-3 text-lg">
              <li>We never spend your principal. Only interest is sent to creators.</li>
              <li>You can withdraw any amount, at any time, in one step.</li>
              <li>You see exactly where your yield went, down to the second.</li>
            </ul>
          </div>
          <div className="rounded-[36px] border-2 border-sage p-8">
            <h3 className="flex items-center gap-3 text-2xl font-bold">
              <Info aria-hidden className="text-lake" /> Honest about risk
            </h3>
            <ul className="mt-5 space-y-3 text-lg text-soft">
              <li>If interest rates fall, creators receive less. You still keep your deposit.</li>
              <li>Smart contracts can contain bugs, and a stablecoin can lose its peg.</li>
              <li>Stake an amount you are comfortable holding in a stablecoin vault.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto mt-24 grid max-w-6xl scroll-mt-6 gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-4xl font-bold leading-tight md:text-5xl">Questions people ask first</h2>
        <Faq />
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5 md:px-8">
        <div className="rounded-[48px] bg-pine px-8 py-14 text-center text-white md:px-16">
          <h2 className="mx-auto max-w-2xl text-4xl font-bold leading-tight md:text-5xl">Your money can sit still and still do something kind.</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-sage">Try it with the demo wallet. It takes about a minute.</p>
          <Link href="/explore" className="mt-8 inline-block rounded-full bg-marigold px-8 py-4 text-lg font-semibold text-pine hover:brightness-95">
            Start staking
          </Link>
        </div>
      </section>
    </div>
  );
}
