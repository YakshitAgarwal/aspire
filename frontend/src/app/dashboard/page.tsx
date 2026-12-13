import type { Metadata } from "next";
import Dashboard from "@/components/Dashboard";

export const metadata: Metadata = { title: "My stakes · Aspire" };

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-16 pt-4 md:px-8">
      <Dashboard />
    </div>
  );
}
