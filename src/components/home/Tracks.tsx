"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface UpcomingTrack {
  name: string;
  subtitle: string;
  description: string;
  tiers: string;
}

const upcomingTracks: UpcomingTrack[] = [
  {
    name: "AIPD",
    subtitle: "AI Product Design",
    description:
      "For product designers who want to up-level in the AI era. Learn fundamentals of designing in the AI era along with practical skills for designing AI-native products.",
    tiers: "Book · Path · Designers Community · 1:1 Coaching",
  },
  {
    name: "Sensibowl",
    subtitle: "Master Your Metabolic Health",
    description:
      "Your body is a system. When you understand it, everything changes. Sensibowl is a cognitive scientist's approach to sustainable weight loss and real wellbeing.",
    tiers: "Book · Course · Community",
  },
  {
    name: "Declutter",
    subtitle: "Own Less. Live More.",
    description:
      "Clutter isn't just physical. It's the commitments that drain you, the spending that doesn't serve you, the noise that crowds out what matters. Declutter is a practical system to clear all of it.",
    tiers: "Guide · Course · Community",
  },
];

function WaitlistForm({ trackName }: { trackName: string }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mt-5 flex items-start gap-3 text-sm text-primary">
        <Check className="w-4 h-4 mt-0.5 shrink-0" />
        <p>
          You&apos;re on the list! We&apos;ll reach out when {trackName}{" "}
          launches.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="mt-5 flex flex-col sm:flex-row gap-2"
    >
      <input
        required
        type="text"
        placeholder="Your name"
        className="flex-1 bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
      />
      <input
        required
        type="email"
        placeholder="Email"
        className="flex-1 bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
      />
      <button
        type="submit"
        className="bg-primary text-primary-foreground font-display text-sm px-4 py-2 rounded-sm hover:brightness-110 transition-all"
      >
        Join
      </button>
    </form>
  );
}

function TrackCard({ track }: { track: UpcomingTrack }) {
  const [showForm, setShowForm] = useState(false);
  return (
    <div className="bg-card border border-border rounded-sm p-6 sm:p-7 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-medium">
          Coming Soon
        </span>
      </div>
      <h3 className="font-display text-2xl md:text-3xl text-foreground mb-1">
        {track.name}
      </h3>
      <p className="text-primary/80 text-sm mb-4">{track.subtitle}</p>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
        {track.description}
      </p>
      <p className="text-xs text-foreground/70 mb-5">{track.tiers}</p>
      {showForm ? (
        <WaitlistForm trackName={track.name} />
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="self-start text-sm text-primary hover:text-gold-glow transition-colors inline-flex items-center gap-1"
        >
          Join Waitlist <ArrowRight className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

export default function Tracks() {
  return (
    <section id="tracks" className="py-20 md:py-32 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">
            Tracks
          </p>
          <div className="line-gold mb-8 max-w-xs mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
            Pick Your <span className="text-gradient-gold">Track</span>
          </h2>
          <div className="max-w-2xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
            <p>
              PiFo is organised around Tracks. A Track is a focused area of
              growth - built around something real you want to get better at.
              Your AI skills, your life design, your leadership.
            </p>
            <p>
              Every Track gives you four ways to go deep: content to start, a
              course to go further, a community to stay accountable, and
              coaching when you&apos;re ready to go all in. Pick what calls
              you. Start where it makes sense.
            </p>
          </div>
        </div>

        {/* Featured Viber */}
        <Link
          href="/viber"
          className="block bg-card border border-primary/20 rounded-sm p-6 sm:p-8 md:p-10 mb-6 glow-gold hover:glow-gold-strong hover:border-primary/40 transition-all group"
        >
          <div className="flex items-start gap-6 flex-col md:flex-row">
            <Image
              src="/images/viber-icon.png"
              alt="Viber"
              width={80}
              height={80}
              className="h-16 w-16 md:h-20 md:w-20 rounded-full shrink-0"
            />
            <div className="flex-1">
              <span className="inline-block text-[11px] tracking-[0.2em] uppercase bg-primary/15 text-primary font-bold px-2 py-0.5 rounded-sm mb-3">
                Open Now
              </span>
              <h3 className="font-display text-3xl md:text-5xl text-foreground mb-3">
                Viber
              </h3>
              <p className="text-foreground/85 text-base md:text-lg mb-2">
                Stop watching the AI wave. Start riding it. Learn it. Build
                with it.
              </p>
              <p className="text-sm text-muted-foreground mb-5">
                Vibe Coding Playbook · Masterclass · Community
              </p>
              <span className="inline-flex items-center gap-1 text-primary font-display group-hover:translate-x-1 transition-transform">
                Explore Viber <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Link>

        {/* BetterU + grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/betteru"
            className="bg-card border border-primary/20 rounded-sm p-6 sm:p-7 glow-gold hover:border-primary/40 hover:glow-gold-strong transition-all group flex flex-col h-full"
          >
            <span className="self-start inline-block text-[11px] tracking-[0.2em] uppercase bg-primary/15 text-primary font-bold px-2 py-0.5 rounded-sm mb-3">
              Open Now
            </span>
            <h3 className="font-display text-2xl md:text-3xl text-foreground mb-1">
              BetterU
            </h3>
            <p className="text-primary/80 text-sm mb-4">
              A System for Becoming Better. Every Day.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
              Everyone craves growth. Not knowing how stops most people.
              BetterU gives you the mindset, skillset, and toolset to get 1%
              better every day both in your work and your life
            </p>
            <p className="text-xs text-foreground/70 mb-4">
              Book · Masterclass · Community
            </p>
            <span className="inline-flex items-center gap-1 text-primary font-display group-hover:translate-x-1 transition-transform">
              Explore BetterU <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {upcomingTracks.map((track) => (
            <TrackCard key={track.name} track={track} />
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-14 max-w-2xl mx-auto">
          These are just the first few. Many more tracks are coming.{" "}
          <Link
            href="#contact"
            className="text-primary hover:text-gold-glow transition-colors"
          >
            Tell us what tracks you want to master.
          </Link>
        </p>
      </div>
    </section>
  );
}
