import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="py-20 md:py-32 px-5 sm:px-6 bg-card/40">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground mb-8 text-balance">
          Ready To <span className="text-gradient-gold">Start?</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10">
          Check the{" "}
          <Link
            href="#tracks"
            className="text-primary hover:text-gold-glow transition-colors"
          >
            Tracks
          </Link>
          . Check what&apos;s happening{" "}
          <Link
            href="/now"
            className="text-primary hover:text-gold-glow transition-colors"
          >
            Now
          </Link>
          . No fake urgency. No &ldquo;only 3 seats left&rdquo; pressure. PiFo
          will be here when you&apos;re ready. And when you are, so will we.
        </p>
        <Link
          href="#tracks"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-sm font-display text-base bg-primary text-primary-foreground glow-gold hover:brightness-110 transition-all"
        >
          Explore Tracks <ArrowRight className="w-5 h-5" />
        </Link>
        <p className="text-xs text-muted-foreground mt-6">
          More tracks dropping soon. This is just the beginning.
        </p>
      </div>
    </section>
  );
}
