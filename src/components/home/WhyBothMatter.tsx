"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0, 0, 0.2, 1] as const },
  },
};

const valueOS = [
  { label: "Craft", desc: "The quality of what you make" },
  { label: "Output", desc: "Shipping work that moves the needle" },
  { label: "Impact", desc: "Creating real-world change" },
];

const lifeOS = [
  { label: "Mindset", desc: "How you think under pressure" },
  { label: "Clarity", desc: "Knowing what matters and why" },
  { label: "Being", desc: "Showing up as your fullest self" },
];

export default function WhyBothMatter() {
  return (
    <section
      id="why-both-matter"
      className="py-20 md:py-32 px-5 sm:px-6 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Strikethrough roles */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-10"
        >
          <p className="font-display text-lg md:text-2xl text-muted-foreground/40 line-through tracking-wide">
            Designer · Product Manager · Leader · Developer
          </p>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="font-display text-[1.625rem] sm:text-3xl md:text-5xl lg:text-6xl text-center text-foreground mb-6 leading-tight text-balance"
        >
          In the AI era, job titles mean less.{" "}
          <span className="text-gradient-gold">
            How you operate with value
          </span>{" "}
          means everything.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="text-center text-primary italic text-lg md:text-xl mb-12"
        >
          The lines are blurring.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-2xl mx-auto space-y-4 text-center text-muted-foreground leading-relaxed mb-20"
        >
          <p>
            While everyone races to learn the next tool or skill, most learners
            miss the most important dimension: the person holding those skills
            and tools.
          </p>
          <p>
            Your mindset. Your agency. How you show up when things get hard.
            How you think, not just what you know.
          </p>
          <p className="font-semibold text-foreground">PiFo works on both.</p>
        </motion.div>

        {/* Two cards */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-6 items-stretch"
        >
          <div className="bg-card border border-border rounded-sm p-6 sm:p-8 md:p-10">
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-6">
              Value OS
            </p>
            <ul className="space-y-5">
              {valueOS.map((item) => (
                <li key={item.label}>
                  <p className="font-display text-xl md:text-2xl text-foreground mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex md:flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full border border-primary/30 bg-card flex items-center justify-center text-primary">
              <span className="hidden md:inline text-lg" aria-hidden>
                ⇄
              </span>
              <span className="md:hidden text-lg" aria-hidden>
                ⇅
              </span>
            </div>
          </div>

          <div className="bg-card border border-border rounded-sm p-6 sm:p-8 md:p-10">
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-6">
              Life OS
            </p>
            <ul className="space-y-5">
              {lifeOS.map((item) => (
                <li key={item.label}>
                  <p className="font-display text-xl md:text-2xl text-foreground mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="text-center text-muted-foreground mt-10 mb-20"
        >
          Two tracks. One whole person.
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="font-display text-xl sm:text-2xl md:text-4xl lg:text-5xl text-center italic text-gradient-gold leading-snug max-w-4xl mx-auto text-balance"
        >
          The most powerful upgrade in the AI era isn&apos;t a new tool. It&apos;s
          a fuller version of yourself.
        </motion.p>
      </div>
    </section>
  );
}
