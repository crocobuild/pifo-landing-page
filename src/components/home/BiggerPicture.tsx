interface Pillar {
  heading: string;
  body: string;
  glow?: boolean;
}

const pillars: Pillar[] = [
  {
    heading: "You pay for tracks that help you grow.",
    body: "BetterU. AIPD. Sensibowl. Practical skills. Real transformation.",
  },
  {
    heading: "Surplus builds more value operators.",
    body: "Every extra rupee goes toward bringing Tier 2 and Tier 3 city builders into the PiFo ecosystem. People with potential who just need access.",
    glow: true,
  },
  {
    heading: "The flywheel keeps spinning.",
    body: "You grow. They grow. The world gets more people who create, lead and build with purpose.",
  },
];

export default function BiggerPicture() {
  return (
    <section id="bigger-picture" className="py-20 md:py-32 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">
            The Bigger Picture
          </p>
          <div className="line-gold mb-8 max-w-xs mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-foreground mb-8 text-balance">
            When You Grow, <span className="text-gradient-gold">India Grows</span>
          </h2>
          <div className="max-w-2xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
            <p>
              PiFo is a Section 8 nonprofit. No shareholders. No profit
              distribution. Every rupee goes straight into the mission. The
              mission is simple: build more Value Operators, especially in
              Tier 2 and Tier 3 cities where access to world-class learning is
              still rare.
            </p>
            <p className="font-semibold text-foreground">
              The mission? Make India more innovative. Simple as that.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {pillars.map((p) => (
            <div
              key={p.heading}
              className={`bg-card border rounded-sm p-6 sm:p-7 flex flex-col ${
                p.glow
                  ? "border-primary/30 glow-gold"
                  : "border-border"
              }`}
            >
              <h3 className="font-display text-xl md:text-2xl text-foreground mb-3 leading-snug">
                {p.heading}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center max-w-3xl mx-auto space-y-5">
          <p className="text-muted-foreground">
            They need ideas. They need resources to scale. Your membership
            makes that happen.
          </p>
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-gradient-gold leading-snug text-balance">
            We call it The Value Forward Model. You level up, they scale up.
            Everybody wins.
          </p>
        </div>
      </div>
    </section>
  );
}
