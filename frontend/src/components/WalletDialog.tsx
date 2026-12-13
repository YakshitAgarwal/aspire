"use client";

import { useEffect, useRef } from "react";
import { Coins, X } from "lucide-react";
import { useStore } from "@/lib/store";

export default function WalletDialog() {
  const { walletOpen, closeWallet, connect } = useStore();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (walletOpen && !d.open) d.showModal();
    if (!walletOpen && d.open) d.close();
  }, [walletOpen]);

  return (
    <dialog
      ref={ref}
      onClose={closeWallet}
      onClick={(e) => e.target === ref.current && closeWallet()}
      className="m-auto w-[min(92vw,28rem)] rounded-[32px] bg-mist p-0 text-pine"
      aria-labelledby="wallet-title"
    >
      <div className="p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id="wallet-title" className="text-2xl font-bold">
            Connect a wallet
          </h2>
          <button onClick={closeWallet} aria-label="Close" className="-m-2 rounded-full p-2 hover:bg-leaf">
            <X size={20} />
          </button>
        </div>
        <p className="mt-2 text-soft">
          This preview runs on a demo wallet, so you can try staking and withdrawing without spending anything.
        </p>

        <button
          onClick={connect}
          className="mt-6 flex w-full items-center gap-4 rounded-2xl bg-marigold p-4 text-left font-semibold hover:brightness-95"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pine text-marigold">
            <Coins size={22} aria-hidden />
          </span>
          <span>
            Use the demo wallet
            <span className="block text-sm font-normal">Comes with 5,000 test USDC</span>
          </span>
        </button>

        <p className="mt-4 text-sm text-soft">
          MetaMask, Coinbase Wallet and WalletConnect will be added when the vault contract goes live.
        </p>
      </div>
    </dialog>
  );
}
