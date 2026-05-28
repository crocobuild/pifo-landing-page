import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-border/50 bg-card/40">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Image
              src="/logos/pifo-logo-onDark.svg"
              alt="PiFo"
              width={120}
              height={32}
              className="h-8 w-auto"
            />
            <p className="text-sm text-muted-foreground italic">
              Where Value Operators Grow.
            </p>
          </div>

          {/* Tracks */}
          <div>
            <h3 className="font-display text-sm tracking-[0.2em] uppercase text-primary mb-4">
              Tracks
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/viber"
                  className="text-foreground/80 hover:text-foreground transition-colors"
                >
                  Viber
                </Link>
              </li>
              <li>
                <Link
                  href="/betteru"
                  className="text-foreground/80 hover:text-foreground transition-colors"
                >
                  BetterU
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground/60">AIPD (Coming Soon)</span>
              </li>
              <li>
                <span className="text-muted-foreground/60">
                  Sensibowl (Coming Soon)
                </span>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-display text-sm tracking-[0.2em] uppercase text-primary mb-4">
              About
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/#founder"
                  className="text-foreground/80 hover:text-foreground transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/now"
                  className="text-foreground/80 hover:text-foreground transition-colors"
                >
                  What&apos;s Happening
                </Link>
              </li>
              <li>
                <Link
                  href="/donate"
                  className="text-foreground/80 hover:text-foreground transition-colors"
                >
                  Support PiFo
                </Link>
              </li>
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <h3 className="font-display text-sm tracking-[0.2em] uppercase text-primary mb-4">
              Get in Touch
            </h3>
            <a
              href="mailto:karthi@pifoundation.in"
              className="text-sm text-foreground/80 hover:text-primary transition-colors break-all"
            >
              karthi@pifoundation.in
            </a>
          </div>
        </div>

        <div className="line-gold mt-14 mb-6" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {year} Pifo — Product Innovators Foundation. Section 8 Nonprofit |
            80G Tax Exemption Available
          </p>
          <p className="italic">Where Value Operators Grow.</p>
        </div>
      </div>
    </footer>
  );
}
