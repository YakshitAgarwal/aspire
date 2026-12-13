"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { getCreator } from "@/lib/data";
import { usd, usdPrecise } from "@/lib/format";
import { useNow, useStore, type Position } from "@/lib/store";
import { Avatar } from "./ui";

function PositionRow({ position, now }: { position: Position; now: number }) {
  const { withdraw, yieldOf } = useStore();
  const creator = getCreator(position.creatorId);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(String(position.principal));
  const [error, setError] = useState("");
  if (!creator) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = withdraw(position.creatorId, Number(text));
    if (r.ok) setOpen(false);
    else setError(r.error);
  }

  return (
    <li className="rounded-[28px] border border-sage bg-white/60 p-5 md:p-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href={`/creators/${creator.id}`}
          className="flex min-w-56 flex-1 items-center gap-4"
        >
          <Avatar creator={creator} size={52} />
          <span>
            <span className="block text-xl font-bold leading-tight">
              {creator.name}
            </span>
            <span className="text-sm text-soft">{creator.craft}</span>
          </span>
        </Link>
        <div>
          <p className="text-sm text-soft">Your deposit</p>
          <p className="font-display text-2xl font-bold">
            {usd(position.principal)}
          </p>
        </div>
        <div>
          <p className="text-sm text-soft">
            Yield sent to {creator.name.split(" ")[0]}
          </p>
          <p className="font-display text-2xl font-bold tabular-nums">
            {usdPrecise(yieldOf(position, now))}
          </p>
        </div>
        <button
          onClick={() => {
            setOpen(!open);
            setText(String(position.principal));
            setError("");
          }}
          aria-expanded={open}
          className="rounded-full border-2 border-pine px-5 py-2 font-semibold hover:bg-white"
        >
          Withdraw
        </button>
      </div>
      {open && (
        <form
          onSubmit={submit}
          className="mt-5 flex flex-wrap items-end gap-3 border-t border-sage pt-5"
          noValidate
        >
          <div>
            <label
              htmlFor={`w-${creator.id}`}
              className="block text-sm font-semibold"
            >
              Amount to withdraw
            </label>
            <input
              id={`w-${creator.id}`}
              inputMode="decimal"
              value={text}
              onChange={(e) => {
                setText(e.target.value.replace(/[^0-9.]/g, ""));
                setError("");
              }}
              className="mt-1 w-44 rounded-2xl border-2 border-sage bg-white px-4 py-2.5 font-display text-xl font-bold"
            />
          </div>
          <button
            type="button"
            onClick={() => setText(String(position.principal))}
            className="rounded-full bg-leaf px-4 py-2.5 text-sm font-semibold hover:bg-sage"
          >
            Max
          </button>
          <button
            type="submit"
            className="rounded-full bg-pine px-6 py-2.5 font-semibold text-white hover:bg-moss"
          >
            Withdraw to wallet
          </button>
          {error && (
            <p role="alert" className="w-full text-sm font-semibold text-berry">
              {error}
            </p>
          )}
        </form>
      )}
    </li>
  );
}

export default function Dashboard() {
  const {
    ready,
    connected,
    balance,
    positions,
    openWallet,
    disconnect,
    totalPrincipal,
    totalYield,
  } = useStore();
  const now = useNow(1000);
  const live = positions.filter((p) => p.principal > 0.000001);

  if (!ready) return <div className="flex-1" aria-hidden />;

  if (!connected) {
    return (
      <div className="mx-auto my-auto w-full max-w-xl rounded-[40px] bg-leaf p-10 text-center">
        <h1 className="text-4xl font-bold">See your stakes</h1>
        <p className="mt-3 text-lg text-soft">
          Connect a wallet to see your deposits and how much yield they have
          sent to creators.
        </p>
        <button
          onClick={openWallet}
          className="mt-7 rounded-full bg-marigold px-8 py-3.5 text-lg font-semibold hover:brightness-95"
        >
          Connect wallet
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          Your stakes
        </h1>
        <button
          onClick={disconnect}
          className="rounded-full px-4 py-2 text-sm font-semibold text-soft underline underline-offset-4 hover:text-pine"
        >
          Disconnect wallet
        </button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-[1.2fr_1.2fr_0.8fr]">
        <div className="rounded-[32px] bg-moss p-7 text-white">
          <p className="flex items-center gap-2 text-leaf">
            <ShieldCheck size={18} aria-hidden /> Your deposits, all
            withdrawable
          </p>
          <p className="mt-2 font-display text-5xl font-bold">
            {usd(totalPrincipal)}
          </p>
        </div>
        <div className="rounded-[32px] rounded-tr-[80px] bg-marigold p-7">
          <p>Yield you have sent to creators</p>
          <p className="mt-2 font-display text-5xl font-bold tabular-nums">
            {usdPrecise(totalYield(now))}
          </p>
        </div>
        <div className="rounded-[32px] bg-sage p-7">
          <p className="text-soft">In your wallet</p>
          <p className="mt-2 font-display text-3xl font-bold">{usd(balance)}</p>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold">Creators you back</h2>
      {live.length ? (
        <ul className="mt-5 space-y-4">
          {live.map((p) => (
            <PositionRow key={p.creatorId} position={p} now={now} />
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-[32px] bg-leaf p-10 text-center">
          <p className="text-xl font-semibold">
            You are not backing anyone yet
          </p>
          <p className="mx-auto mt-1 max-w-md text-soft">
            Pick a creator and stake any amount. You can withdraw all of it
            whenever you like.
          </p>
          <Link
            href="/explore"
            className="mt-5 inline-block rounded-full bg-marigold px-7 py-3 font-semibold hover:brightness-95"
          >
            Choose who to back
          </Link>
        </div>
      )}
    </>
  );
}
