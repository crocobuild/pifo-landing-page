"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0, 0, 0.2, 1] as const },
  },
};

interface Tier {
  number: string;
  title: string;
  what: string;
  why: string;
  Icon: LucideIcon;
}

const tiers: Tier[] = [
  {
    number: "01",
    title: "Content",
    what: "Books. Guides. Essays. Articles. Email Series.",
    why: "Your entry point. Get a feel and discover if this track speaks to you.",
    Icon: BookOpen,
  },
  {
    number: "02",
    title: "Course",
    what: "Self-paced and/or cohort-based.",
    why: "Go deeper on your terms. Move at your own rhythm or learn alongside others. Frameworks that work, either way.",
    Icon: GraduationCap,
  },
  {
    number: "03",
    title: "Community + Challenges",
    what: "Where learning becomes doing.",
    why: "Peers, accountability, and real challenges that test what you've learned.",
    Icon: Users,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 md:py-32 px-5 sm:px-6 bg-background relative"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">
            How It Works
          </p>
          <div className="line-gold mb-8 max-w-xs mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight text-balance">
            Pick a Track. Start anywhere.{" "}
            <span className="text-gradient-gold">Choose your depth.</span>
          </h2>
          <div className="max-w-2xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
            <p>
              PiFo is organized into two operating systems. Life OS for your
              inner growth. Value OS for your craft and impact. Each OS has
              Tracks - focused areas of deep, ongoing work.
            </p>
            <p>
              Every Track is built in four tiers. Some people start light and
              go deeper as they go. Others know exactly what they want and
              jump straight in. Both are right. The structure holds either way.
            </p>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8 max-w-3xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.number}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-sm p-5 sm:p-6 md:p-8 flex gap-4 sm:gap-5 md:gap-7 items-start hover:border-primary/30 transition-colors md:[margin-left:var(--indent)]"
              style={{ ["--indent" as any]: `${i * 1.5}rem` }}
            >
              <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center">
                <tier.Icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="font-display text-primary text-sm">
                    {tier.number}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl text-foreground">
                    {tier.title}
                  </h3>
                </div>
                <p className="text-foreground/80 mb-1">{tier.what}</p>
                <p className="text-sm text-muted-foreground">{tier.why}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center italic text-muted-foreground mt-14 max-w-2xl mx-auto">
          The deeper you go, the more skin you put in. And the more you change.
        </p>
      </div>
    </section>
  );
}
