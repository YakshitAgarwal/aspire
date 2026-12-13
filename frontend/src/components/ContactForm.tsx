"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const field = "mt-1.5 w-full rounded-2xl border-2 border-sage bg-white px-4 py-3 outline-none focus:border-moss aria-[invalid=true]:border-berry";

export default function ContactForm() {
  const [done, setDone] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (!get("name")) next.name = "Add the name you go by.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Enter an email address we can reply to.";
    if (get("message").length < 10) next.message = "Write a few words so we know how to help.";
    setErrors(next);
    if (!Object.keys(next).length) setDone(get("name").split(" ")[0]);
  }

  if (done)
    return (
      <div className="self-start rounded-[40px] bg-leaf p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-marigold">
          <Check aria-hidden />
        </span>
        <h2 className="mt-5 text-3xl font-bold">Thanks, {done}. Your message is in.</h2>
        <p className="mt-3 max-w-md text-lg text-soft">
          In this preview nothing is sent anywhere. Once Aspire launches, we will reply by email within two working days.
        </p>
        <Link href="/explore" className="mt-6 inline-block rounded-full bg-pine px-6 py-3 font-semibold text-white hover:bg-moss">
          Meet the creators
        </Link>
      </div>
    );

  const err = (k: string) =>
    errors[k] && (
      <p id={`${k}-err`} role="alert" className="mt-1.5 text-sm font-semibold text-berry">
        {errors[k]}
      </p>
    );
  const a11y = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="space-y-5 self-start rounded-[40px] bg-sage p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="font-semibold">Your name</label>
          <input id="c-name" name="name" autoComplete="name" className={field} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="c-email" className="font-semibold">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" className={field} {...a11y("email")} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="c-topic" className="font-semibold">What is this about?</label>
        <select id="c-topic" name="topic" className={field}>
          <option>A question about staking</option>
          <option>I am a creator</option>
          <option>A partnership</option>
          <option>Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor="c-message" className="font-semibold">Your message</label>
        <textarea id="c-message" name="message" rows={6} className={field} {...a11y("message")} />
        {err("message")}
      </div>
      <button type="submit" className="rounded-full bg-marigold px-8 py-3.5 text-lg font-semibold hover:brightness-95">
        Send message
      </button>
    </form>
  );
}
