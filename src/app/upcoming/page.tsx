import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OfferingCard, { type Offering } from "@/components/OfferingCard";

export const metadata: Metadata = {
  title: "Upcoming at Pifo — PiFo",
  description:
    "What we're building next — books, cohorts, masterclasses, and more across all tracks. Join the waitlist to be first in line.",
};

const offerings: Offering[] = [
  {
    track: "BetterU",
    title: "BetterU Community",
    subtitle: "10-Year Membership",
    description:
      "A curated cohort of serious builders who hold each other accountable. Weekly challenges, expert AMAs, and direct access to mentors.",
    type: "community",
    status: "upcoming",
    price: { amount: 3650, period: "10-year access" },
    href: "/betteru/community",
    tags: ["80G eligible"],
  },
  {
    track: "AIPD",
    title: "AI Product Design — The Book",
    subtitle: "Coming in 2026",
    description:
      "Practical skills for designing AI-powered products. Not theory about AI — a hands-on guide for product designers and builders who want to lead in the AI era.",
    type: "book",
    status: "upcoming",
    href: "/#tracks",
  },
  {
    track: "AIPD",
    title: "AIPD Masterclass Cohort 1",
    subtitle: "Intensive · 6 Weeks",
    description:
      "A hands-on masterclass for product managers and designers who want to ship AI-native products. Limited seats, real projects, expert mentors.",
    type: "masterclass",
    status: "upcoming",
    href: "/#tracks",
  },
  {
    track: "Sensibowl",
    title: "Sensibowl — The Book",
    subtitle: "Master Your Metabolic Health",
    description:
      "Weight loss that actually lasts. No fads, no extreme diets — just the science of metabolic health made practical and sustainable.",
    type: "book",
    status: "upcoming",
    href: "/#tracks",
  },
];

export default function UpcomingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-32 pb-20 sm:pb-24 px-5 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">
              What&apos;s Next
            </p>
            <div className="line-gold mb-8 max-w-xs mx-auto" />
            <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 text-balance">
              Upcoming at <span className="text-gradient-gold">Pifo.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              What we&apos;re building next — books, cohorts, masterclasses,
              and more across all tracks. Join the waitlist to be first in
              line.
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
