import type { Metadata } from "next";
import { LifeBuoy, Sprout, Handshake } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact us · Aspire" };

const topics = [
  { icon: LifeBuoy, title: "Questions about staking", text: "How deposits, withdrawals and yield work, or what to expect before you stake." },
  { icon: Sprout, title: "Creators", text: "Help with an application, or updates to your profile and what the funds cover." },
  { icon: Handshake, title: "Partnerships", text: "Clubs, labels, schools and communities who want to bring talent to Aspire." },
];

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-24 pt-4 md:px-8 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">Say hello. A real person will answer.</h1>
        <p className="mt-5 max-w-md text-xl text-soft">
          Ask anything, especially if you are unsure about staking. No question is too small when it is your money.
        </p>
        <ul className="mt-10 space-y-6">
          {topics.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-marigold">
                <Icon size={20} aria-hidden />
              </span>
              <div>
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="text-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
