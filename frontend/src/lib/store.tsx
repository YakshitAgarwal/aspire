"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { APY, DEMO_BALANCE, YEAR_MS } from "./config";

export type Position = { creatorId: string; principal: number; since: number; accrued: number };

type Persisted = {
  connected: boolean;
  balance: number;
  positions: Position[];
  closedYield: number;
};

const INITIAL: Persisted = { connected: false, balance: DEMO_BALANCE, positions: [], closedYield: 0 };
const KEY = "aspire-demo-v1";
export const DEMO_ADDRESS = "0x7a3F…c91E";

type Result = { ok: true } | { ok: false; error: string };

type Store = Persisted & {
  ready: boolean;
  address: string;
  walletOpen: boolean;
  toast: string;
  openWallet: () => void;
  closeWallet: () => void;
  connect: () => void;
  disconnect: () => void;
  stake: (creatorId: string, amount: number) => Result;
  withdraw: (creatorId: string, amount: number) => Result;
  positionFor: (creatorId: string) => Position | undefined;
  yieldOf: (p: Position, now: number) => number;
  totalPrincipal: number;
  totalYield: (now: number) => number;
};

const Ctx = createContext<Store | null>(null);

export function yieldOf(p: Position, now: number) {
  return p.accrued + (p.principal * APY * Math.max(0, now - p.since)) / YEAR_MS;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Persisted>(INITIAL);
  const [ready, setReady] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const [toast, setToastText] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...INITIAL, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, ready]);

  const showToast = useCallback((text: string) => {
    setToastText(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastText(""), 4500);
  }, []);

  const connect = useCallback(() => {
    setState((s) => ({ ...s, connected: true }));
    setWalletOpen(false);
    showToast("Demo wallet connected. You have 5,000 test USDC.");
  }, [showToast]);

  const disconnect = useCallback(() => {
    setState((s) => ({ ...s, connected: false }));
    showToast("Wallet disconnected. Your stakes are saved for next time.");
  }, [showToast]);

  const stake = useCallback(
    (creatorId: string, amount: number): Result => {
      if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: "Enter an amount greater than $0." };
      if (amount > state.balance) return { ok: false, error: "That is more than your wallet balance." };
      const now = Date.now();
      setState((s) => {
        const existing = s.positions.find((p) => p.creatorId === creatorId);
        const positions = existing
          ? s.positions.map((p) =>
              p.creatorId === creatorId
                ? { creatorId, principal: p.principal + amount, since: now, accrued: yieldOf(p, now) }
                : p,
            )
          : [...s.positions, { creatorId, principal: amount, since: now, accrued: 0 }];
        return { ...s, balance: s.balance - amount, positions };
      });
      return { ok: true };
    },
    [state.balance],
  );

  const withdraw = useCallback(
    (creatorId: string, amount: number): Result => {
      const pos = state.positions.find((p) => p.creatorId === creatorId);
      if (!pos) return { ok: false, error: "You have no stake with this creator." };
      if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: "Enter an amount greater than $0." };
      if (amount > pos.principal + 1e-9) return { ok: false, error: "That is more than you have staked." };
      const now = Date.now();
      setState((s) => ({
        ...s,
        balance: s.balance + Math.min(amount, pos.principal),
        positions: s.positions.map((p) =>
          p.creatorId === creatorId
            ? { creatorId, principal: Math.max(0, p.principal - amount), since: now, accrued: yieldOf(p, now) }
            : p,
        ),
      }));
      return { ok: true };
    },
    [state.positions],
  );

  const value = useMemo<Store>(() => {
    return {
      ...state,
      ready,
      address: DEMO_ADDRESS,
      walletOpen,
      toast,
      openWallet: () => setWalletOpen(true),
      closeWallet: () => setWalletOpen(false),
      connect,
      disconnect,
      stake,
      withdraw,
      positionFor: (id) => state.positions.find((p) => p.creatorId === id && p.principal > 0.000001),
      yieldOf,
      totalPrincipal: state.positions.reduce((n, p) => n + p.principal, 0),
      totalYield: (now) => state.closedYield + state.positions.reduce((n, p) => n + yieldOf(p, now), 0),
    };
  }, [state, ready, walletOpen, toast, connect, disconnect, stake, withdraw]);

  // announce successful actions
  const origStake = value.stake;
  const origWithdraw = value.withdraw;
  const wrapped = useMemo<Store>(
    () => ({
      ...value,
      stake: (id, amt) => {
        const r = origStake(id, amt);
        if (r.ok) showToast("Staked. Your deposit is safe and the yield is on its way to your creator.");
        return r;
      },
      withdraw: (id, amt) => {
        const r = origWithdraw(id, amt);
        if (r.ok) showToast("Withdrawn. The money is back in your wallet.");
        return r;
      },
    }),
    [value, origStake, origWithdraw, showToast],
  );

  return <Ctx.Provider value={wrapped}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}
