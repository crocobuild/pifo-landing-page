"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  Play,
  Sparkles,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const heroBullets = [
  "7+ new videos every week",
  "Fully self-paced with live Q&As",
  "14-day group challenges (every 2 months)",
  "Use cases for workspace, business & daily life",
];

const trackChips = [
  "Learn Claude Code",
  "Build your SaaS",
  "AI for startups",
  "AI for Marketing",
  "AI for solopreneurs",
  "Daily Life AI Tools",
  "Agentic AI in businesses",
  "AI for teams",
];

const stats = [
  { value: "24,000+", label: "Followers across socials" },
  { value: "1,800+", label: "Students taught" },
  { value: "10+/week", label: "Videos dropping in the Vault" },
];

const tracks = [
  "Tokens and embeddings",
  "Prompt engineering",
  "Claude Code",
  "AI for marketing",
  "AI for solopreneurs",
  "Daily life AI tools",
  "Agentic AI",
  "Agentic AI in business",
];

const advancedTopics = [
  "Advanced agent architectures",
  "Building vector DBs from scratch",
  "MCPs from scratch",
  "AI security in production",
  "Multi-agent orchestration",
  "Fine-tuning your first model",
  "AI evals and testing",
  "LangGraph deep-dive",
  "AI for e-commerce",
  "AI compliance and governance",
];

const sampleLessons = [
  { title: "Why tokens even exist?", duration: "18 MIN", locked: false },
  { title: "How to think about embeddings?", duration: "26 MIN", locked: false },
  {
    title: "Interesting maths for all — with vector embeddings",
    duration: "21 MIN",
    locked: false,
  },
  { title: "Locked lesson", duration: "Unlock with Vault", locked: true },
];

const weeklyDrops = [
  {
    badge: "New",
    tag: "Claude 4.7",
    title: "The new reasoning modes — when to use which",
    duration: "24 MIN",
  },
  {
    badge: "MCPs",
    tag: "MCPs",
    title: "Your own Gmail MCP in 40 minutes",
    duration: "41 MIN",
  },
  {
    badge: "Agents",
    tag: "Agents",
    title: "Agentic email triage that doesn't hallucinate",
    duration: "28 MIN",
  },
];

const featuredTestimonials = [
  {
    quote:
      "I was tired of watching demos & overwhelmed by new things daily. The structure of the Vault helped me cut the noise and focus on actually building real products.",
    name: "Sarthak",
    role: "Founder, Kaart",
  },
  {
    quote:
      "I wanted to build multiple workflows inside my business but had no clue where to start. The Vault not only cleared my basics, its hands-on approach erased all my anxiety. Everything feels so much easier now!",
    name: "Yukti Agarwal",
    role: "Career and Life Coach",
  },
  {
    quote:
      "I knew the tools existed, but you always need someone to actually get you started. Adi helped me build my websites from scratch, step by step. I went from overwhelmed to confident, and now I ship on my own.",
    name: "Abhishek",
    role: "Founder, EcoFlyp",
  },
];

const testimonials = [
  {
    quote:
      "Adi is one of the few brilliant creators who is also a superb instructor. The clarity and depth he brings to every concept is rare.",
    name: "Shreeraj H",
    role: "APAC Learning Lead, 3M",
  },
  {
    quote:
      "THE BEST LEARNING EXPERIENCE I have enjoyed till date. Hands-on, structured, and immediately useful.",
    name: "Aditya Gupta",
    role: "Student",
  },
  {
    quote:
      "Starting from absolute zero — no skills, no social presence — the Vault gave me a path I could actually follow.",
    name: "Vineet Kumar",
    role: "Solopreneur",
  },
  {
    quote:
      "Adi was a great person to learn from — patient with every stumble, sharp with every nudge.",
    name: "Apoorv Dwivedi",
    role: "Digital Marketing Head, Herbal Strategi",
  },
  {
    quote:
      "Craziest experience ever — to learn something damn practical and start building from day one.",
    name: "Prashant Nayak",
    role: "Founder",
  },
  {
    quote:
      "The sessions are incredibly engaging and properly hands-on. Every lesson ends with something I can ship.",
    name: "Haridher Pandyan",
    role: "Engineer",
  },
  {
    quote:
      "Bite-size lessons, packed with value. I dip in for 15 minutes and walk out with a working build.",
    name: "Karan S",
    role: "Operator",
  },
  {
    quote:
      "Being a complete novice, I got to learn so much. The clarity of explanation made AI finally click for me.",
    name: "Payel Banerjee",
    role: "Artist",
  },
  {
    quote:
      "Enrolling with Adi was one of the best choices I made for my AI journey.",
    name: "Anshumaan Rathi",
    role: "Founder",
  },
  {
    quote:
      "The BEST learning experience I've ever joined — practical, focused, and zero fluff.",
    name: "Karthik",
    role: "PM",
  },
  {
    quote:
      "Aditya made every concept so clear and simple. I now understand things that used to feel impossible.",
    name: "Nandini Mittal",
    role: "Student",
  },
  {
    quote:
      "Aditya's expertise shines through — concepts are clear and the builds are real.",
    name: "Ankit Sharma",
    role: "Copywriter",
  },
];

const faqs = [
  {
    q: "How much access? What happens after I buy?",
    a: "One payment, lifetime access. Every video, every future drop, every prompt library and template — yours forever. No renewals, no auto-charge, no card on file. You buy once, the door stays open.",
  },
  {
    q: 'What does "lifetime" actually mean here?',
    a: 'Lifetime means exactly that — as long as the Vault exists, your access does. No 12-month limit, no quiet downgrade to "archive mode," no paywall dropped on old videos. New drops land in the same library you already own. If we ever sunset the Vault, everyone with access gets a final downloadable archive of everything they paid for.',
  },
  {
    q: "What happens in the 14-day track?",
    a: "A live group cohort runs every two months — Beginner or Advanced. Day 1 is kickoff: you pick your build. Day 7 is a mid-review — you show what's working, what's stuck. Day 14 is ship day: every person on the track ships a real, working AI project. Same calendar, same deadline, same finish line. Recordings and scaffolds stay in your Vault after.",
  },
  {
    q: "What happens after my plan ends?",
    a: 'There is no "after." The Vault is a one-time payment for lifetime access, not a subscription — nothing expires, nothing renews, nothing gets locked behind a new tier. You keep every video, every template, every future drop, and every community perk you had on day one.',
  },
  {
    q: "I'm a complete beginner to AI. Will this work for me?",
    a: "Yes. The Beginner Track takes you from zero to your first shipped AI build in 14 days. Most videos are no-code or low-code, and every decision is explained. If you can open a browser and follow along, you can build.",
  },
  {
    q: "What if I don't have time to watch everything?",
    a: "Good — you shouldn't. The Vault isn't a course you finish. It's a library you dip into when you're building something specific. Search, find the relevant build, copy the scaffold, ship your thing.",
  },
  {
    q: "How often does new stuff get added?",
    a: "Ten-plus videos a week, plus prompt and template drops. When a tool changes, the affected videos get replaced — not patched over. Every two months, a new 14-day live cohort runs (Beginner or Advanced).",
  },
  {
    q: "How do the live sessions work?",
    a: "Live Q&A every alternate Friday, 60–90 min — bring your build, we'll debug it on the call. Office hours Mon/Wed/Fri, 5–6 PM IST — drop in, ask anything. All recordings go straight into your Vault.",
  },
  {
    q: "Is there a community? Who else is in there?",
    a: "Yes — a private community channel with founders, solopreneurs, marketers, and operators shipping real AI work. You get a founding-member tag and priority on Q&A sessions.",
  },
  {
    q: "What tools or stack do I need?",
    a: "Claude (or any frontier model), a browser, and the willingness to type `npm install` sometimes. Most builds are no-code or low-code. Anything heavier is flagged upfront in the video.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes. If you've bought within the last 7 days and the Vault isn't for you, email us and we'll refund in full. No forms, no interrogation.",
  },
  {
    q: "How do I pay?",
    a: "Razorpay for Indian and international cards. UPI works. If your company needs an invoice, email us — we'll sort it.",
  },
];

function Initials({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div className="w-12 h-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-primary font-display text-sm shrink-0">
      {initials}
    </div>
  );
}

export default function VaultPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="pt-24 pb-24">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.15),transparent_60%)]" />
        </div>

        <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-12 pb-16 text-center">
          <motion.p
            {...fadeUp}
            className="text-xs sm:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6"
          >
            PiFo · Vault of AI
          </motion.p>

          <motion.h1
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground mb-6 text-balance leading-[1.05]"
          >
            15 minutes daily.
            <br />
            <span className="text-gradient-gold">
              Master AI by building real use-cases.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed mb-10"
          >
            Go from zero to building real AI products &amp; workflows
            confidently.
          </motion.p>

          <motion.ul
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.25 }}
            className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto mb-10 text-left"
          >
            {heroBullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 px-4 py-3 rounded-md border border-border/60 bg-card/40"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/90">{b}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="#pricing"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3 rounded-sm font-display bg-primary text-primary-foreground glow-gold hover:brightness-110 transition-all"
            >
              Get full access
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#inside"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3 rounded-sm font-display border border-border text-foreground hover:border-primary/60 hover:text-primary transition-all"
            >
              Check preview lessons
              <Play className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* TRACK CHIPS MARQUEE */}
      <section className="border-y border-border/50 bg-card/30 py-6 overflow-hidden">
        <div className="flex flex-wrap justify-center gap-2 px-5">
          {trackChips.map((c) => (
            <span
              key={c}
              className="px-4 py-1.5 rounded-full border border-border/60 bg-background/60 text-xs sm:text-sm text-foreground/80"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED TESTIMONIAL 1 */}
      <section className="max-w-3xl mx-auto px-5 sm:px-6 py-20 text-center">
        <motion.blockquote
          {...fadeUp}
          className="font-display text-xl sm:text-2xl md:text-3xl text-foreground/90 leading-relaxed mb-6"
        >
          “{featuredTestimonials[0].quote}”
        </motion.blockquote>
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="flex items-center justify-center gap-3"
        >
          <Initials name={featuredTestimonials[0].name} />
          <div className="text-left">
            <div className="font-display text-foreground">
              {featuredTestimonials[0].name}
            </div>
            <div className="text-sm text-muted-foreground">
              {featuredTestimonials[0].role}
            </div>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 py-12">
        <div className="grid sm:grid-cols-3 gap-4">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              {...fadeUp}
              className="rounded-md border border-border/60 bg-card-gradient p-6 text-center"
            >
              <div className="font-display text-3xl sm:text-4xl text-gradient-gold mb-2">
                {s.value}
              </div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHAT IS THE VAULT */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 py-20">
        <motion.h2
          {...fadeUp}
          className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-6"
        >
          What is the <span className="text-gradient-gold">Vault</span>?
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="text-center text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          The Vault is a{" "}
          <span className="text-foreground font-medium">
            one-stop platform to learn AI
          </span>
          . A collection of videos, tracks and live-sessions to build real
          use-cases.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: Video,
              title: "Full library access",
              body: "Every video in the Vault, unlocked from day one.",
            },
            {
              icon: Zap,
              title: "Weekly drops",
              body: "10+ new videos a week to keep you current and shipping.",
            },
            {
              icon: Sparkles,
              title: "90% building",
              body: "Most lessons end with you having shipped something real.",
            },
          ].map((it) => (
            <motion.div
              key={it.title}
              {...fadeUp}
              className="rounded-md border border-border/60 bg-card/50 p-6"
            >
              <it.icon className="w-6 h-6 text-primary mb-4" />
              <div className="font-display text-foreground mb-2">
                {it.title}
              </div>
              <div className="text-sm text-muted-foreground leading-relaxed">
                {it.body}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRACKS LIST */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 py-12">
        <motion.h2
          {...fadeUp}
          className="font-display text-2xl sm:text-3xl md:text-4xl mb-8"
        >
          Tracks <span className="text-gradient-gold">in the Vault</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {tracks.map((t) => (
            <div
              key={t}
              className="px-4 py-3 rounded-md border border-border/60 bg-card/40 text-sm text-foreground/90 flex items-center justify-between hover:border-primary/40 hover:text-primary transition-colors"
            >
              {t}
              <ArrowRight className="w-4 h-4" />
            </div>
          ))}
        </div>

        <motion.h3
          {...fadeUp}
          className="font-display text-lg sm:text-xl mb-4 text-foreground/80"
        >
          And going deeper —
        </motion.h3>
        <div className="flex flex-wrap gap-2">
          {advancedTopics.map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 rounded-full border border-border/50 bg-background/50 text-xs text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* SAMPLE TRACK */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 py-20">
        <motion.div {...fadeUp} className="mb-8">
          <div className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Sample track
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
            Tokens and embeddings
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {sampleLessons.map((l, i) => (
            <motion.div
              key={i}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.05 }}
              className={cn(
                "relative rounded-md overflow-hidden border border-border/60 bg-card-gradient p-6 min-h-[180px] flex flex-col justify-between",
                l.locked && "opacity-70"
              )}
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <span className="inline-flex items-center gap-1.5">
                  {l.locked ? (
                    <Lock className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-primary" />
                  )}
                  Lesson {i + 1}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {l.duration}
                </span>
              </div>
              <div className="font-display text-lg sm:text-xl text-foreground">
                {l.title}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="#pricing"
            className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-sm font-display bg-primary text-primary-foreground glow-gold hover:brightness-110 transition-all"
          >
            Get access to 300+ videos
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#inside"
            className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-sm font-display border border-border text-foreground hover:border-primary/60 hover:text-primary transition-all"
          >
            Watch preview lessons
            <Play className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* WHAT DO YOU GET INSIDE */}
      <section id="inside" className="max-w-6xl mx-auto px-5 sm:px-6 py-20">
        <motion.h2
          {...fadeUp}
          className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-4"
        >
          What do you get <span className="text-gradient-gold">inside?</span>
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          Four experiences that compound — a weekly drop, group cohorts, live
          Q&amp;As, and open office hours.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Experience 01 */}
          <motion.div
            {...fadeUp}
            className="rounded-lg border border-border/60 bg-card-gradient p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="text-xs tracking-[0.3em] uppercase text-primary">
                Experience 01
              </div>
              <Video className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-3">
              The Weekly Drop
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              10+ fresh videos a week — the latest AI tools and models, turned
              into practical builds.
            </p>
            <div className="text-xs text-foreground/70 mb-3">
              This week · 10 drops · Week 17 / 2026
            </div>
            <ul className="space-y-2 mb-2">
              {weeklyDrops.map((d) => (
                <li
                  key={d.title}
                  className="rounded-md border border-border/50 bg-background/40 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-primary mb-0.5">
                      {d.tag}
                    </div>
                    <div className="text-sm text-foreground/90 truncate">
                      {d.title}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {d.duration}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Experience 02 */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.05 }}
            className="rounded-lg border border-border/60 bg-card-gradient p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="text-xs tracking-[0.3em] uppercase text-primary">
                Experience 02
              </div>
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-3">
              2-Week AI Tracks
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Same calendar, same deadline, same finish line — every cohort
              ends with a shipped build.
            </p>
            <div className="space-y-3">
              <div className="rounded-md border border-border/50 bg-background/40 px-4 py-3">
                <div className="text-[10px] uppercase tracking-widest text-primary mb-1">
                  Beginner Track
                </div>
                <div className="text-sm text-foreground/90">
                  Jun 3 → Jun 16 · 14 days
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Kickoff → mid-review → ship day
                </div>
              </div>
              <div className="rounded-md border border-border/50 bg-background/40 px-4 py-3">
                <div className="text-[10px] uppercase tracking-widest text-primary mb-1">
                  Advanced Track
                </div>
                <div className="text-sm text-foreground/90">
                  Aug 12 → Aug 25 · 14 days
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Agentic systems · RAG · orchestration
                </div>
              </div>
            </div>
          </motion.div>

          {/* Experience 03 */}
          <motion.div
            {...fadeUp}
            className="rounded-lg border border-border/60 bg-card-gradient p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="text-xs tracking-[0.3em] uppercase text-primary">
                Experience 03
              </div>
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-3">
              Live Q&amp;A
            </h3>
            <div className="text-sm text-foreground/80 mb-3">
              Fri · 8:30 PM IST · 60–90 min · every alternate Friday
            </div>
            <p className="text-sm text-muted-foreground mb-5">
              Bring your build. Leave with the fix. Screen-share your code; it
              gets debugged on the call. Recording goes straight into your
              private Vault.
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <Users className="w-4 h-4 text-primary" />
              +42 already in the room
            </div>
          </motion.div>

          {/* Experience 04 */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.05 }}
            className="rounded-lg border border-border/60 bg-card-gradient p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="text-xs tracking-[0.3em] uppercase text-primary">
                Experience 04
              </div>
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-3">
              Office Hours
            </h3>
            <div className="text-sm text-foreground/80 mb-3">
              Mon · Wed · Fri · 5 → 6 PM IST
            </div>
            <p className="text-sm text-muted-foreground mb-5">
              Direct access — bring stuck code, messy prompts, half-finished
              ideas.
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              {["No tickets", "No forms", "Just drop in"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full border border-primary/30 text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED TESTIMONIAL 2 */}
      <section className="max-w-3xl mx-auto px-5 sm:px-6 py-16 text-center">
        <motion.blockquote
          {...fadeUp}
          className="font-display text-xl sm:text-2xl md:text-3xl text-foreground/90 leading-relaxed mb-6"
        >
          “{featuredTestimonials[1].quote}”
        </motion.blockquote>
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="flex items-center justify-center gap-3"
        >
          <Initials name={featuredTestimonials[1].name} />
          <div className="text-left">
            <div className="font-display text-foreground">
              {featuredTestimonials[1].name}
            </div>
            <div className="text-sm text-muted-foreground">
              {featuredTestimonials[1].role}
            </div>
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIAL GRID */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-20">
        <motion.h2
          {...fadeUp}
          className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3"
        >
          Built on <span className="text-gradient-gold">trust</span>.
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="text-center text-muted-foreground mb-12"
        >
          From 1,800+ students.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 6) * 0.05 }}
              className="rounded-md border border-border/60 bg-card/40 p-5 flex flex-col gap-4"
            >
              <p className="text-sm text-foreground/85 leading-relaxed">
                “{t.quote}”
              </p>
              <div className="flex items-center gap-3 mt-auto pt-2 border-t border-border/40">
                <Initials name={t.name} />
                <div>
                  <div className="text-sm font-display text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="max-w-3xl mx-auto px-5 sm:px-6 py-24"
      >
        <motion.div
          {...fadeUp}
          className="rounded-2xl border border-primary/40 bg-card-gradient p-8 sm:p-12 text-center glow-gold-strong"
        >
          <div className="text-xs tracking-[0.3em] uppercase text-primary mb-4">
            Pricing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mb-3">
            Get the Vault <span className="text-gradient-gold">forever</span>.
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            No drip. No module gates. Pay once, open the whole shelf.
          </p>

          <ul className="text-left max-w-md mx-auto space-y-3 mb-10">
            {[
              "Full access to every video on the platform",
              "7+ new videos dropped every single week",
              "Free access to 14-day tracks for a year",
              "Live Q&A sessions",
              "Office hours every alternate day",
              "No expiry date on platform access",
            ].map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-sm text-foreground/90"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                {b}
              </li>
            ))}
          </ul>

          <div className="mb-2 text-sm text-muted-foreground">
            Goal: go from zero to building AI products and workflows for real
            use cases.
          </div>

          <div className="flex items-end justify-center gap-3 mb-2">
            <span className="font-display text-4xl sm:text-5xl text-gradient-gold">
              ₹20,000
            </span>
            <span className="text-muted-foreground line-through text-lg pb-2">
              ₹50,000
            </span>
          </div>
          <div className="text-xs text-primary mb-8">
            For the first 20 people only · until May 20th
          </div>

          <a
            href="https://rzp.io/rzp/3e80mnOa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-8 py-4 rounded-sm font-display bg-primary text-primary-foreground glow-gold hover:brightness-110 transition-all"
          >
            Get full access for one year
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="text-xs text-muted-foreground mt-4">
            Payments via Razorpay — UPI, cards, international checkout. Invoice
            on request.
          </div>
        </motion.div>
      </section>

      {/* FEATURED TESTIMONIAL 3 */}
      <section className="max-w-3xl mx-auto px-5 sm:px-6 py-16 text-center">
        <motion.blockquote
          {...fadeUp}
          className="font-display text-xl sm:text-2xl md:text-3xl text-foreground/90 leading-relaxed mb-6"
        >
          “{featuredTestimonials[2].quote}”
        </motion.blockquote>
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="flex items-center justify-center gap-3"
        >
          <Initials name={featuredTestimonials[2].name} />
          <div className="text-left">
            <div className="font-display text-foreground">
              {featuredTestimonials[2].name}
            </div>
            <div className="text-sm text-muted-foreground">
              {featuredTestimonials[2].role}
            </div>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-5 sm:px-6 py-20">
        <motion.div {...fadeUp} className="text-center mb-10">
          <div className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Questions
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
            The ones people <span className="text-gradient-gold">actually</span>{" "}
            ask.
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const open = openFaq === i;
            return (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: (i % 6) * 0.03 }}
                className="rounded-md border border-border/60 bg-card/40 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left hover:bg-muted/30 transition-colors"
                  aria-expanded={open}
                >
                  <span className="font-display text-foreground text-base sm:text-lg">
                    {f.q}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 w-6 h-6 rounded-full border border-border/60 flex items-center justify-center text-primary transition-transform",
                      open && "rotate-45"
                    )}
                  >
                    +
                  </span>
                </button>
                {open && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {f.a}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div {...fadeUp} className="text-center mt-12">
          <Link
            href="#pricing"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-sm font-display bg-primary text-primary-foreground glow-gold hover:brightness-110 transition-all"
          >
            Still thinking? The Vault is open
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
