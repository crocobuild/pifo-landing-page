import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] md:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-28 pb-20 sm:py-28 md:py-32 text-center">
        <p
          className="text-xs sm:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-8 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          Product Innovators Foundation
        </p>

        <div
          className="flex justify-center mb-10 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          <Image
            src="/logos/pifo-logo-yellow.svg"
            alt="PiFo"
            width={400}
            height={120}
            priority
            className="h-24 md:h-32 lg:h-40 w-auto"
          />
        </div>

        <h1
          className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground mb-8 text-balance opacity-0 animate-fade-up"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          Where Value Operators learn & grow
        </h1>

        <p
          className="max-w-3xl mx-auto text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed mb-12 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
        >
          PiFo is built so that product innovators can grow with betterment
          and purpose.
        </p>

        <div
          className="flex justify-center opacity-0 animate-fade-up"
          style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
        >
          <Link
            href="#tracks"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3 rounded-sm font-display bg-primary text-primary-foreground glow-gold hover:brightness-110 transition-all"
          >
            Explore Learning
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
