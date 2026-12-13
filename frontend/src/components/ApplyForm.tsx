"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { categories } from "@/lib/data";

const field = "mt-1.5 w-full rounded-2xl border-2 border-sage bg-white px-4 py-3 outline-none focus:border-moss aria-[invalid=true]:border-berry";

export default function ApplyForm() {
  const [done, setDone] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (!get("name")) next.name = "Add the name you go by.";
    if (!get("craft")) next.craft = "Say what you do, for example “400m sprinter”.";
    if (get("story").length < 40) next.story = "Tell us a little more. A few sentences is plenty.";
    const goal = Number(get("goal"));
    if (!goal || goal < 50) next.goal = "Enter a monthly amount of $50 or more.";
    if (!/^0x[a-fA-F0-9]{40}$/.test(get("wallet"))) next.wallet = "Enter a wallet address that starts with 0x and has 42 characters.";
    setErrors(next);
    if (!Object.keys(next).length) setDone(get("name").split(" ")[0]);
  }

  if (done)
    return (
      <div className="rounded-[40px] bg-leaf p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-marigold">
          <Check aria-hidden />
        </span>
        <h2 className="mt-5 text-3xl font-bold">Thanks, {done}. We have your application.</h2>
        <p className="mt-3 max-w-md text-lg text-soft">
          In this preview nothing is sent anywhere. When Aspire launches, a person on our team will read it and write back.
        </p>
        <Link href="/explore" className="mt-6 inline-block rounded-full bg-pine px-6 py-3 font-semibold text-white hover:bg-moss">
          Meet the creators already here
        </Link>
      </div>
    );

  const err = (k: string) => errors[k] && (
    <p id={`${k}-err`} role="alert" className="mt-1.5 text-sm font-semibold text-berry">
      {errors[k]}
    </p>
  );
  const a11y = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-[40px] bg-sage p-6 md:p-8">
      <div>
        <label htmlFor="name" className="font-semibold">Your name</label>
        <input id="name" name="name" autoComplete="name" className={field} {...a11y("name")} />
        {err("name")}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="craft" className="font-semibold">What you do</label>
          <input id="craft" name="craft" className={field} {...a11y("craft")} />
          {err("craft")}
        </div>
        <div>
          <label htmlFor="category" className="font-semibold">Category</label>
          <select id="category" name="category" className={field}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="story" className="font-semibold">Your story and what the funds would cover</label>
        <textarea id="story" name="story" rows={5} className={field} {...a11y("story")} />
        {err("story")}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="goal" className="font-semibold">Monthly funding goal (USD)</label>
          <input id="goal" name="goal" inputMode="numeric" className={field} {...a11y("goal")} />
          {err("goal")}
        </div>
        <div>
          <label htmlFor="wallet" className="font-semibold">Wallet address to receive yield</label>
          <input id="wallet" name="wallet" spellCheck={false} className={field} {...a11y("wallet")} />
          {err("wallet")}
        </div>
      </div>
      <button type="submit" className="rounded-full bg-marigold px-8 py-3.5 text-lg font-semibold hover:brightness-95">
        Send my application
      </button>
    </form>
  );
}
