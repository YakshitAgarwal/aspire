import Link from "next/link";
import { Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-pine text-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="flex items-center gap-2.5 font-display text-2xl font-bold">
            <Sprout aria-hidden className="text-marigold" /> Aspire
          </p>
          <p className="mt-3 max-w-sm text-sage">
            Stake, keep every dollar, and let the interest fund a talent who is just getting started.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2">
          <Link href="/explore" className="hover:text-marigold">Explore creators</Link>
          <Link href="/dashboard" className="hover:text-marigold">My stakes</Link>
          <Link href="/apply" className="hover:text-marigold">Apply as a creator</Link>
          <Link href="/#faq" className="hover:text-marigold">Questions</Link>
          <Link href="/contact" className="hover:text-marigold">Contact us</Link>
        </nav>
        <p className="text-sm text-sage">
          This is a preview build with a demo wallet and sample creators. No real funds move. Staking onchain carries
          smart contract and stablecoin risk once live.
        </p>
      </div>
    </footer>
  );
}
