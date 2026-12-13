"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { APY } from "@/lib/config";
import type { Creator } from "@/lib/data";
import { usd } from "@/lib/format";
import { useStore } from "@/lib/store";

const chips = [100, 250, 500, 1000];

export default function StakePanel({ creator }: { creator: Creator }) {
  const { ready, connected, balance, openWallet, stake, withdraw, positionFor } = useStore();
  const [text, setText] = useState("500");
  const [error, setError] = useState("");
  const first = creator.name.split(" ")[0];
  const amount = Number(text);
  const valid = Number.isFinite(amount) && amount > 0;
  const position = connected ? positionFor(creator.id) : undefined;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = stake(creator.id, amount);
    setError(r.ok ? "" : r.error);
  }

  return (
    <aside aria-label={`Stake for ${creator.name}`} className="rounded-[36px] bg-sage p-3 lg:sticky lg:top-6">
      <div className="rounded-[28px] bg-white/70 p-6">
        {position && (
          <div className="mb-5 rounded-2xl bg-leaf p-4">
            <p className="flex items-center gap-2 font-semibold">
              <Check size={18} aria-hidden className="text-moss" /> You are backing {first}
            </p>
            <p className="mt-1 text-soft">
              {usd(position.principal)} staked, all of it withdrawable.
            </p>
            <button
              onClick={() => {
                const r = withdraw(creator.id, position.principal);
                setError(r.ok ? "" : r.error);
              }}
              className="mt-3 rounded-full border-2 border-pine px-4 py-1.5 text-sm font-semibold hover:bg-white"
            >
              Withdraw all {usd(position.principal)}
            </button>
          </div>
        )}

        <h2 className="text-2xl font-bold">{position ? "Add to your stake" : `Back ${first}`}</h2>

        <form onSubmit={submit} className="mt-4" noValidate>
          <label htmlFor="stake-amount" className="font-semibold">
            Amount in USDC
          </label>
          <div className="mt-2 flex items-center rounded-2xl border-2 border-sage bg-white px-4 focus-within:border-moss">
            <span aria-hidden className="text-xl text-soft">$</span>
            <input
              id="stake-amount"
              inputMode="decimal"
              value={text}
              onChange={(e) => {
                setText(e.target.value.replace(/[^0-9.]/g, ""));
                setError("");
              }}
              aria-invalid={!!error}
              aria-describedby={error ? "stake-error" : undefined}
              className="w-full bg-transparent px-2 py-3 font-display text-2xl font-bold outline-none"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setText(String(c));
                  setError("");
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                  amount === c ? "bg-pine text-white" : "bg-white hover:bg-leaf"
                }`}
              >
                {usd(c, true)}
              </button>
            ))}
          </div>
          {error && (
            <p id="stake-error" role="alert" className="mt-3 text-sm font-semibold text-berry">
              {error}
            </p>
          )}

          <dl className="mt-5 space-y-2 border-t border-sage pt-4 text-[15px]">
            <div className="flex justify-between gap-4">
              <dt className="text-soft">You can withdraw</dt>
              <dd className="font-semibold">{valid ? usd(amount) : "$0.00"}, any time</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-soft">{first} receives</dt>
              <dd className="font-semibold">about {usd(valid ? (amount * APY) / 12 : 0)} a month</dd>
            </div>
          </dl>

          {ready && connected ? (
            <>
              <button
                type="submit"
                disabled={!valid}
                className="mt-5 w-full rounded-full bg-marigold px-6 py-3.5 text-lg font-semibold text-pine hover:brightness-95 disabled:opacity-50"
              >
                {valid ? `Stake ${usd(amount)} for ${first}` : `Stake for ${first}`}
              </button>
              <p className="mt-2 text-center text-sm text-soft">Wallet balance {usd(balance)}</p>
            </>
          ) : (
            <button
              type="button"
              onClick={openWallet}
              className="mt-5 w-full rounded-full bg-marigold px-6 py-3.5 text-lg font-semibold text-pine hover:brightness-95"
            >
              Connect wallet to stake
            </button>
          )}
        </form>

        <p className="mt-5 flex gap-2 text-sm text-soft">
          <ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-moss" />
          Only the interest goes to {first}. Read the{" "}
          <Link href="/#faq" className="underline underline-offset-2">
            risks and questions
          </Link>
          .
        </p>
      </div>
    </aside>
  );
}
