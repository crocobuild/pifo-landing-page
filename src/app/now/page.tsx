import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OfferingCard, { type Offering } from "@/components/OfferingCard";

export const metadata: Metadata = {
  title: "Now at Pifo — PiFo",
  description:
    "Everything you can explore, buy, or join right now. Books, cohorts, masterclasses, and more across all tracks.",
};

const offerings: Offering[] = [
  {
    track: "BetterU",
    title: "BetterU — The Book",
    subtitle: "Pifo Bytes · Vol. 1",
    description:
      "The foundational 100-page guide to becoming 1% better every day. Body, mind, relationships, career, wealth, and purpose — distilled into daily practice.",
    type: "book",
    status: "live",
    price: { amount: 299, period: "one-time" },
    href: "/betteru/book",
  },
];

export default function NowPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-32 pb-20 sm:pb-24 px-5 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">
              What&apos;s Live
            </p>
            <div className="line-gold mb-8 max-w-xs mx-auto" />
            <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 text-balance">
              Now at <span className="text-gradient-gold">Pifo.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              Everything you can explore, buy, or join right now. Books,
              cohorts, masterclasses, and more across all tracks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {offerings.map((o) => (
              <OfferingCard key={o.title} offering={o} />
            ))}
          </div>

          <div className="line-gold mt-20 mb-10 max-w-2xl mx-auto" />

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-muted-foreground mb-5">
              When you grow, our innovation capital grows.
            </p>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-sm font-display bg-primary text-primary-foreground glow-gold hover:brightness-110 transition-all"
            >
              Support PiFo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
