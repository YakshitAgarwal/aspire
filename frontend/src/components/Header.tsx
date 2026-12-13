"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Sprout, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { usd } from "@/lib/format";

const links = [
  { href: "/explore", label: "Explore" },
  { href: "/dashboard", label: "My stakes" },
  { href: "/apply", label: "For creators" },
  { href: "/contact", label: "Contact us" },
];

export default function Header() {
  const { connected, balance, address, openWallet, ready } = useStore();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-48 px-5 py-5 md:px-8">
      <Link
        href="/"
        className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss text-white">
          <Sprout size={20} aria-hidden />
        </span>
        Aspire
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={path === l.href ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-base font-medium hover:bg-leaf ${
              path === l.href ? "bg-leaf" : ""
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        {ready && connected ? (
          <Link
            href="/dashboard"
            className="rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white hover:bg-moss"
          >
            {usd(balance)} · {address}
          </Link>
        ) : (
          <button
            onClick={openWallet}
            className="rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white hover:bg-moss"
          >
            Connect wallet
          </button>
        )}
        <button
          className="rounded-full p-2.5 hover:bg-leaf md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="absolute inset-x-5 top-20 z-30 flex flex-col rounded-3xl border border-sage bg-mist p-3 md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-medium hover:bg-leaf"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
