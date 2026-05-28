import Image from "next/image";

export default function Founder() {
  return (
    <section id="founder" className="py-20 md:py-32 px-5 sm:px-6 bg-card/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">
            The Founder
          </p>
          <div className="line-gold mb-8 max-w-xs mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-foreground text-balance">
            Built By Someone{" "}
            <span className="text-gradient-gold">In The Arena</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-start">
          <div className="flex justify-center md:justify-start">
            <Image
              src="/images/karthi.jpg"
              alt="Karthi Subbaraman"
              width={192}
              height={192}
              className="w-44 h-44 md:w-48 md:h-48 rounded-full object-cover border-2 border-primary/30"
            />
          </div>

          <div className="space-y-5 text-foreground/85 leading-relaxed">
            <p className="font-display text-2xl md:text-3xl text-foreground">
              I&apos;m Karthi Subbaraman.
            </p>
            <p>
              25+ years building digital products, designing complex systems,
              and leading design in Fortune 50 companies. Products used by
              millions. Multiple ventures built from scratch. But none of that
              is why PiFo exists.
            </p>
            <p>
              <span className="font-semibold text-foreground">
                PiFo is my purpose project for this lifetime. My holy cow. It
                exists because leaving this world better than you found it
                isn&apos;t optional.{" "}
              </span>
              <span className="text-gradient-gold font-semibold">
                It&apos;s a responsibility.
              </span>
            </p>
            <p>
              I spent years working at the intersection of product design,
              business design, and something I&apos;ve come to call{" "}
              <strong className="text-foreground">life design</strong>. The
              same principles that shape great products shape great people.
              How we think. How we grow. How we show up. I needed a system for
              all of it. So I built one for myself first. The frameworks, the
              tracks, the community. I kept building and refining for years.
              Then I shared it to find out if someone like me would benefit.
              My LinkedIn has always been that too; learnings and reflections
              to my younger self, shared with intention.
            </p>

            <blockquote className="border-l-2 border-primary pl-5 italic text-foreground/90">
              We build Value Operators in the AI era. They give back. We build
              more, especially in Tier 2 and Tier 3 cities where access to
              world-class learning is still rare. No complicated model. Just a
              flywheel powered by people who believe in paying it forward.
            </blockquote>

            <p>
              PiFo is a Section 8, non-profit registered in India. There are
              no investors. No shareholders. No deadline. We plant this tree
              knowing we may never enjoy the shade. That&apos;s exactly the
              point.
            </p>
            <p className="italic">
              That is how we leave this world a little better than we found it.
            </p>
            <p className="font-display italic text-primary text-2xl">Karthi</p>

            <div className="pt-4 mt-2 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">
                Want the full story? How Pifo came to be, the lessons, the why
                behind everything.
              </p>
              <span className="inline-block px-4 py-2 rounded-sm border border-border text-sm text-muted-foreground/70 cursor-not-allowed select-none">
                Read The Story of Pifo — Coming Soon
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
