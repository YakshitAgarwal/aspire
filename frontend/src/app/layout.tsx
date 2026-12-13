import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WalletDialog from "@/components/WalletDialog";
import Toast from "@/components/Toast";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aspire: keep your money, back a rising talent",
  description:
    "Stake once and keep all of it. The interest your stake earns goes to an undiscovered artist or athlete you choose.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${figtree.variable} flex min-h-screen flex-col`}>
        <StoreProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-marigold focus:px-4 focus:py-2">
            Skip to content
          </a>
          <div className="relative flex flex-1 flex-col">
            <Header />
            <main id="main" className="flex flex-1 flex-col">{children}</main>
          </div>
          <Footer />
          <WalletDialog />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
