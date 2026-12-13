import type { Metadata } from "next";
import ApplyForm from "@/components/ApplyForm";

export const metadata: Metadata = { title: "Apply as a creator · Aspire" };

export default function ApplyPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-4 md:px-8 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">Tell us what you are working toward</h1>
        <p className="mt-5 max-w-md text-xl text-soft">
          Supporters stake once and the interest reaches you every month. You never ask anyone to give money away.
        </p>
        <ul className="mt-8 space-y-3 text-lg">
          <li>We read every application by hand.</li>
          <li>You choose what the funds cover and share updates as you go.</li>
          <li>There are no fees to be listed in this preview.</li>
        </ul>
      </div>
      <ApplyForm />
    </div>
  );
}
