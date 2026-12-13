"use client";

import { useState } from "react";
import { APY } from "@/lib/config";
import { creators } from "@/lib/data";
import { usd } from "@/lib/format";
import { Avatar } from "./ui";

const picks = creators.slice(0, 3);
// Spots on the canopy, in the order fruit appears as the stake grows.
const spots: [number, number][] = [
  [180, 78], [205, 92], [150, 120], [235, 128], [120, 150], [260, 150], [180, 130], [150, 80],
  [215, 60], [100, 135], [195, 175], [240, 100], [160, 170], [135, 110], [225, 165], [250, 125],
  [120, 185], [205, 190], [170, 50], [140, 65], [110, 170], [270, 130],
];
const MIN_AMOUNT = 100;
const MAX_AMOUNT = 10000;
const CYCLE = 3.4;
// Basket sits at roughly (440, 262) in the 560x360 scene.
const BASKET = { x: 440, y: 255 };

export default function OrchardHero() {
  const [amount, setAmount] = useState(1000);
  const [pick, setPick] = useState(0);
  const creator = picks[pick];
  const perMonth = (amount * APY) / 12;
  const count = Math.round(3 + ((amount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * (spots.length - 3));
  const growing = spots.slice(0, count);
  const falling = growing.slice(0, Math.min(count, 5));

  return (
    <div className="rounded-[44px] bg-sage p-3 md:p-4">
      <div className="relative overflow-hidden rounded-[34px] bg-leaf">
        <svg viewBox="0 0 560 360" className="block w-full" role="img" aria-label="A tree standing for your stake, dropping fruit that stands for yield into a creator's basket.">
          <circle cx="470" cy="70" r="46" fill="#fbe3b0" />
          <circle cx="470" cy="70" r="28" fill="#f2a93b" />
          <path d="M0 300 Q140 270 280 292 T560 285 V360 H0Z" fill="#cfe0cf" />
          <path d="M0 330 Q160 304 300 322 T560 318 V360 H0Z" fill="#2f6b50" />
          {/* trunk */}
          <path d="M172 330 C176 270 170 235 168 200 L192 200 C190 235 186 275 194 330Z" fill="#7a4e2d" />
          {/* canopy */}
          <circle cx="135" cy="150" r="58" fill="#2f6b50" />
          <circle cx="225" cy="140" r="64" fill="#3b7a5c" />
          <circle cx="180" cy="95" r="62" fill="#2f6b50" />
          <circle cx="182" cy="165" r="56" fill="#3b7a5c" />
          {growing.map(([x, y]) => (
            <circle key={`t${x}-${y}`} cx={x} cy={y} r="9" fill="#f2a93b" className="pop" />
          ))}
          {/* falling fruit */}
          {falling.map(([x, y], i) => (
            <g
              key={`f${i}`}
              className="fruit-x"
              style={{ ["--dx" as string]: `${BASKET.x - x}px`, animationDelay: `${(i * CYCLE) / falling.length}s` }}
            >
              <circle
                cx={x}
                cy={y}
                r="9"
                fill="#f2a93b"
                stroke="#fbe3b0"
                strokeWidth="3"
                className="fruit-y"
                style={{ ["--dy" as string]: `${BASKET.y - y}px`, animationDelay: `${(i * CYCLE) / falling.length}s` }}
              />
            </g>
          ))}
          {/* basket */}
          <path d="M392 262 H488 L476 322 Q440 332 404 322Z" fill="#b9731f" />
          <path d="M398 280 H482 M401 298 H479" stroke="#8a5412" strokeWidth="3" fill="none" />
          <path d="M392 262 H488" stroke="#8a5412" strokeWidth="6" strokeLinecap="round" />
        </svg>

        <p className="absolute bottom-5 left-4 max-w-[46%] rounded-2xl bg-pine px-4 py-2.5 text-sm font-semibold leading-snug text-white md:left-6 md:text-base">
          You keep {usd(amount, true)}.<span className="block font-normal text-sage">Always. Withdraw any time.</span>
        </p>
        <p className="absolute bottom-3 right-4 max-w-[44%] rounded-2xl bg-marigold px-4 py-2.5 text-right text-sm font-semibold leading-snug text-pine md:right-6 md:text-base">
          {creator.name.split(" ")[0]} receives about {usd(perMonth)}
          <span className="block font-normal">every month</span>
        </p>
      </div>

      <div className="grid gap-5 p-4 pt-5 md:p-6">
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="amount" className="font-semibold">
              If I stake
            </label>
            <output htmlFor="amount" className="font-display text-3xl font-bold">
              {usd(amount, true)}
            </output>
          </div>
          <input
            id="amount"
            type="range"
            min={MIN_AMOUNT}
            max={MAX_AMOUNT}
            step={100}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </div>

        <fieldset>
          <legend className="mb-2 font-semibold">to back</legend>
          <div className="flex flex-wrap gap-2">
            {picks.map((c, i) => (
              <label
                key={c.id}
                className={`flex cursor-pointer items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 font-medium has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lake ${
                  i === pick ? "bg-pine text-white" : "bg-white/70 hover:bg-white"
                }`}
              >
                <input type="radio" name="creator" className="sr-only" checked={i === pick} onChange={() => setPick(i)} />
                <Avatar creator={c} size={32} />
                {c.name.split(" ")[0]}
              </label>
            ))}
          </div>
        </fieldset>

        <p className="text-sm text-soft">
          Based on a {(APY * 100).toFixed(1)}% yearly rate. The rate moves with the market, so the monthly amount can go
          up or down. Your {usd(amount, true)} does not.
        </p>
      </div>
    </div>
  );
}
