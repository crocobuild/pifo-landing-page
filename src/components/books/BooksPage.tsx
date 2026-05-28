"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  amazon: string;
  summary: string;
  takeaways: string[];
};

const books: Book[] = [
  {
    id: "lean-startup",
    title: "The Lean Startup",
    author: "Eric Ries",
    isbn: "9780307887894",
    amazon: "https://www.amazon.com/dp/0307887898?tag=pifo-20",
    summary:
      "Ries reframes startups as experiments. Build the smallest viable thing, measure how the market actually responds, and learn fast enough that capital outlasts your wrong ideas.",
    takeaways: [
      "Validated learning beats vanity metrics — every release should answer one risky question.",
      "MVPs exist to test belief, not to ship features. Cut anything that doesn't change the answer.",
      "Build → Measure → Learn loops compress the cost of being wrong.",
      "Innovation accounting tracks if your product is actually moving toward product-market fit.",
      "Pivot or persevere is a scheduled meeting, not a vibe — make the call on data.",
      "Cohort metrics expose what averages hide.",
      "Continuous deployment lets you learn in days instead of quarters.",
      "Five Whys turns every outage into a permanent process upgrade.",
      "Small batches ship faster than big ones, even when intuition says the opposite.",
      "The riskiest assumption is the one nobody is willing to write on the wall.",
    ],
  },
  {
    id: "hooked",
    title: "Hooked",
    author: "Nir Eyal",
    isbn: "9781591847786",
    amazon: "https://www.amazon.com/dp/1591847788?tag=pifo-20",
    summary:
      "A four-step model — Trigger, Action, Variable Reward, Investment — for building products people return to without prompting.",
    takeaways: [
      "External triggers earn attention; internal triggers earn habit.",
      "Reduce the action to the simplest possible motion the user can take.",
      "Variable rewards keep the dopamine loop alive — predictability kills habit.",
      "Investment in the product (data, content, social) compounds switching cost.",
      "Map the user's emotional pain to the trigger that brings them in.",
      "Habits form when frequency × perceived utility crosses a threshold.",
      "Onboarding is the first lap of the Hook — design it like a complete loop.",
      "Stored value beats stored data — the user has to feel ownership.",
      "Test your hook with the Manipulation Matrix before you ship.",
      "Every feature should answer: what trigger, what action, what reward, what investment?",
    ],
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    author: "Peter Thiel",
    isbn: "9780804139298",
    amazon: "https://www.amazon.com/dp/0804139296?tag=pifo-20",
    summary:
      "Thiel argues real progress is 0→1, not 1→n. Monopolies on real value, contrarian truths, and patient execution beat competition every time.",
    takeaways: [
      "Competition is for losers — find a market where you can be a monopoly.",
      "Ask: what important truth do very few people agree with you on?",
      "Distribution is half the product. Pick a CAC channel, master it.",
      "Last mover advantage matters more than first.",
      "Definite optimism beats indefinite optimism — plan, don't drift.",
      "Power law: most of your returns will come from one bet. Concentrate.",
      "Sales is invisible because it's good — invest in it like engineering.",
      "Secrets still exist. The frontier isn't gone, it's just unfashionable.",
      "Founders should be slightly weird — culture is downstream of founders.",
      "Start small and monopolise the smallest defensible market first.",
    ],
  },
  {
    id: "inspired",
    title: "Inspired",
    author: "Marty Cagan",
    isbn: "9781119387503",
    amazon: "https://www.amazon.com/dp/111938750X?tag=pifo-20",
    summary:
      "The playbook for how the best product teams discover what's worth building — empowered teams, opportunity assessments, and continuous discovery.",
    takeaways: [
      "Empowered teams are given problems, not features.",
      "Discovery and delivery run in parallel, not in sequence.",
      "Risk falls in four buckets: value, usability, feasibility, business viability.",
      "Outcomes over output — measure if the problem moved.",
      "Opportunity assessments force you to articulate the why before the what.",
      "Roadmaps full of features are vanity; roadmaps of outcomes are accountability.",
      "Strong PMs work in three dimensions: customer, product, business.",
      "Prototypes resolve risk faster than tickets.",
      "Engineers should see customers — without exception.",
      "If a feature doesn't move a metric you care about, kill it.",
    ],
  },
  {
    id: "mom-test",
    title: "The Mom Test",
    author: "Rob Fitzpatrick",
    isbn: "9781492180746",
    amazon: "https://www.amazon.com/dp/1492180742?tag=pifo-20",
    summary:
      "How to ask customers questions that don't lie back to you. A tactical guide to early customer conversations that actually de-risk a product.",
    takeaways: [
      "Talk about their life, not your idea.",
      "Ask about specifics in the past, not generics about the future.",
      "Talk less, listen more — leave 80% of the airtime to them.",
      "Compliments are the worst signal — politely deflect them.",
      "Commitments and advancements are the only data that matters.",
      "Pre-empt the polite no — make it cheap for them to push back.",
      "Anchor every claim with a story they've already lived.",
      "Customer segments are validated by behaviour, not demographics.",
      "If they're not paying, they're not buying — even if they say they will.",
      "The truth is in the calendar — what they did last Tuesday, not what they'd love.",
    ],
  },
  {
    id: "crossing-chasm",
    title: "Crossing the Chasm",
    author: "Geoffrey Moore",
    isbn: "9780062292988",
    amazon: "https://www.amazon.com/dp/0062292986?tag=pifo-20",
    summary:
      "The reason most tech products stall after early adopters — and the bowling-alley strategy for breaking into the pragmatist mainstream.",
    takeaways: [
      "Early adopters and early majority are different species — don't expect referrals.",
      "Pick one beachhead segment, dominate it completely, then expand.",
      "Whole product thinking: pragmatists buy the ecosystem, not the feature.",
      "Position against an alternative the customer already understands.",
      "Reference customers in the same vertical close more deals than features.",
      "Pricing for early markets is value-based; mainstream is competitive.",
      "Channels matter — distribution to mainstream looks nothing like to enthusiasts.",
      "The chasm kills via distraction — saying yes to too many segments.",
      "Tornado markets reward standardisation and operational rigour.",
      "Marketing communication has to change tone the moment you cross.",
    ],
  },
  {
    id: "dont-make-me-think",
    title: "Don't Make Me Think",
    author: "Steve Krug",
    isbn: "9780321965516",
    amazon: "https://www.amazon.com/dp/0321965515?tag=pifo-20",
    summary:
      "The shortest, sharpest book on usability. Users scan, satisfice, and muddle through — design for the way they actually behave.",
    takeaways: [
      "Make every page self-evident — if it isn't, make it self-explanatory.",
      "Users don't read, they scan. Design hierarchies that survive that.",
      "Conventions exist for a reason — innovate elsewhere.",
      "Eliminate words by half, then by half again.",
      "Make clickable things obviously clickable.",
      "Remove question marks from the user's head — every one is friction.",
      "Three-click rule is a myth; ease of choice matters more than depth.",
      "Test with five users — you'll find more than you can fix.",
      "Mobile constrains good — small screens force priority.",
      "Trust is earned in pixels, lost in popups.",
    ],
  },
  {
    id: "sprint",
    title: "Sprint",
    author: "Jake Knapp",
    isbn: "9781501121746",
    amazon: "https://www.amazon.com/dp/150112174X?tag=pifo-20",
    summary:
      "Five days, one big problem, one prototype, one test with real users. The Google Ventures method for compressing months of debate into a week.",
    takeaways: [
      "Mondays are for mapping — agree on the long-term goal and the bottleneck.",
      "Tuesdays diverge — sketch silently, share without selling.",
      "Decide on Wednesday using sticky-dot voting and a single decider.",
      "Build a façade prototype on Thursday — fake it convincingly.",
      "Test with five users on Friday — patterns emerge by user three.",
      "Time-boxing forces decisions out of debate.",
      "A facilitator with authority is non-negotiable.",
      "Constraints (one room, one week, no laptops) increase output.",
      "Show, don't pitch — bias toward visible work.",
      "Sprints kill the meeting cycle that pretends to be progress.",
    ],
  },
  {
    id: "design-of-everyday-things",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    isbn: "9780465050659",
    amazon: "https://www.amazon.com/dp/0465050654?tag=pifo-20",
    summary:
      "The foundational text on signifiers, affordances, and feedback. Why bad design is rarely user error — and what to do about it.",
    takeaways: [
      "Affordances suggest, signifiers communicate — design both intentionally.",
      "Mapping should be natural — controls should look like the thing they control.",
      "Feedback is mandatory — every action confirms or clarifies.",
      "Constraints prevent error more reliably than instructions.",
      "Knowledge in the world beats knowledge in the head.",
      "Errors are systemic — design out slips and mistakes.",
      "The Gulf of Execution and Gulf of Evaluation frame every interaction.",
      "Conceptual models in the user's head must match the system.",
      "Simplicity is reduction of cognitive load, not minimalism.",
      "Human-centred design is iterative observation, not opinion.",
    ],
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "9780735211292",
    amazon: "https://www.amazon.com/dp/0735211299?tag=pifo-20",
    summary:
      "Identity-based habit change in four laws — make it obvious, attractive, easy, satisfying. The compounding cousin of product retention.",
    takeaways: [
      "Tiny improvements compound — 1% better daily is a different person yearly.",
      "Habits cast votes for the identity you're becoming.",
      "Make it obvious — environment design beats willpower.",
      "Make it attractive — pair the habit with something you love.",
      "Make it easy — reduce friction to the action you want.",
      "Make it satisfying — reward yourself the moment of completion.",
      "Two-minute rule lowers the activation cost.",
      "Habit stacking ties new behaviour to existing cues.",
      "Track the streak — never miss twice.",
      "Systems beat goals — the score takes care of itself.",
    ],
  },
  {
    id: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    isbn: "9781455586691",
    amazon: "https://www.amazon.com/dp/1455586692?tag=pifo-20",
    summary:
      "The case for cognitively demanding, distraction-free work — and the rituals that protect it in a world optimised for the opposite.",
    takeaways: [
      "Deep work is increasingly rare and increasingly valuable.",
      "Schedule deep work in blocks — willpower is depleted, calendars aren't.",
      "Embrace boredom — practice not reaching for the phone.",
      "Quit social media that doesn't pay rent on your attention.",
      "Drain the shallows — bound shallow work to a budget.",
      "Rituals lower the friction of starting hard work.",
      "Grand gestures (a hotel room, a cabin) signal seriousness to yourself.",
      "Plan every minute of the workday and adjust as you go.",
      "Quantify the depth of every task — bias toward depth.",
      "Productive meditation: think hard about a problem during physical activity.",
    ],
  },
  {
    id: "thinking-fast-slow",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    isbn: "9780374533557",
    amazon: "https://www.amazon.com/dp/0374533555?tag=pifo-20",
    summary:
      "The architecture of human judgement — System 1 fast and intuitive, System 2 slow and deliberate — and the biases hiding inside both.",
    takeaways: [
      "System 1 is fast, automatic, biased; System 2 is slow, deliberate, lazy.",
      "Anchoring biases nearly every numeric judgement.",
      "Availability heuristic: easy to recall is mistaken for common.",
      "Loss aversion: losses feel ~2× as bad as equivalent gains.",
      "Framing changes the answer without changing the facts.",
      "Planning fallacy: estimates ignore base rates.",
      "Regression to the mean is real — beware praise/punishment causality.",
      "Experiencing self vs remembering self optimise different things.",
      "Confidence is a feeling — not a measure of accuracy.",
      "Pre-mortems flip overconfidence into useful caution.",
    ],
  },
  {
    id: "influence",
    title: "Influence",
    author: "Robert Cialdini",
    isbn: "9780061241895",
    amazon: "https://www.amazon.com/dp/006124189X?tag=pifo-20",
    summary:
      "The six universal principles by which humans say yes — reciprocity, commitment, social proof, authority, liking, and scarcity.",
    takeaways: [
      "Reciprocity: give first, especially something unexpected.",
      "Commitment & consistency: small yes leads to bigger yes.",
      "Social proof: people copy people like themselves under uncertainty.",
      "Authority: signals (titles, uniforms, data) cut through deliberation.",
      "Liking: similarity, compliments, cooperation drive yes.",
      "Scarcity: rare and time-bound feel more valuable.",
      "Unity (the seventh): shared identity is the strongest pull.",
      "Defenses against influence are also designs for ethical persuasion.",
      "Frame the request immediately after the trigger fires.",
      "Ethical use compounds; manipulation collapses on the second meeting.",
    ],
  },
  {
    id: "made-to-stick",
    title: "Made to Stick",
    author: "Chip Heath & Dan Heath",
    isbn: "9781400064281",
    amazon: "https://www.amazon.com/dp/1400064287?tag=pifo-20",
    summary:
      "The SUCCESs framework — Simple, Unexpected, Concrete, Credible, Emotional, Stories — for ideas that survive being told.",
    takeaways: [
      "Find the core — the single most important thing.",
      "Break expectations to grab attention; fill the gap to hold it.",
      "Concrete beats abstract — paint the picture in nouns and verbs.",
      "Credibility comes from internal stats and external authorities.",
      "Emotion: people care about people, not categories.",
      "Stories simulate experience and inspire action.",
      "Curse of knowledge: once you know it, you can't un-know it.",
      "The proverb test: can it survive 200 years?",
      "Springboard stories invite imagination, not instruction.",
      "Specificity is the antidote to forgetability.",
    ],
  },
  {
    id: "hard-thing",
    title: "The Hard Thing About Hard Things",
    author: "Ben Horowitz",
    isbn: "9780062273208",
    amazon: "https://www.amazon.com/dp/0062273205?tag=pifo-20",
    summary:
      "An honest field guide to the parts of building a company nobody talks about — layoffs, demotions, near-deaths, the loneliness of the call.",
    takeaways: [
      "There are no easy answers — just hard ones owned with conviction.",
      "Tell the truth, especially when telling it costs.",
      "Wartime CEO and peacetime CEO are different operating modes.",
      "Take care of the people, the product, and the profits — in that order.",
      "Train your people; the alternative is worse.",
      "Hire for strength, not lack of weakness.",
      "Politics enters when accountability is unclear.",
      "Demote, don't fire, when the loyalty earned it.",
      "The struggle is the only path to the breakthrough.",
      "Embrace the contradictions — leadership lives in tension.",
    ],
  },
  {
    id: "continuous-discovery",
    title: "Continuous Discovery Habits",
    author: "Teresa Torres",
    isbn: "9781736633304",
    amazon: "https://www.amazon.com/dp/1736633309?tag=pifo-20",
    summary:
      "Weekly customer touchpoints, opportunity solution trees, and assumption testing — turning discovery from a phase into a habit.",
    takeaways: [
      "Talk to customers every week — the only frequency that compounds.",
      "Opportunity solution trees connect outcome → opportunity → solution → test.",
      "Outcomes, not output: the team owns a metric, not a feature.",
      "Generate three solutions for every opportunity — kill the false binary.",
      "Test assumptions, not ideas — the smallest experiment that resolves risk.",
      "Story-based interviews surface real behaviour, not preferences.",
      "Map the opportunity space before picking a solution.",
      "Visualise your thinking — trees expose what slides hide.",
      "Decide which opportunity to attack with weighted criteria, not vibes.",
      "Habits over heroics — discovery is sustained, not sprinted.",
    ],
  },
];

function coverUrl(isbn: string) {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
}

export default function BooksPage() {
  const [active, setActive] = useState<Book | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <main className="pt-24 pb-24">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 pt-12 pb-14 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs sm:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6"
        >
          PiFo · Reading List
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-balance leading-[1.05] mb-5"
        >
          Where pages lead to{" "}
          <span className="text-gradient-gold">purpose</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground"
        >
          Sixteen books every product innovator should keep within reach.
          Tap any cover for a summary, an Amazon link, and the ten ideas
          worth carrying forward.
        </motion.p>
      </section>

      {/* Grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-6">
          {books.map((b, i) => (
            <motion.button
              key={b.id}
              type="button"
              onClick={() => setActive(b)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 8) * 0.04 }}
              className="group relative text-left rounded-md focus:outline-none focus:ring-2 focus:ring-primary/60"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md border border-border/60 bg-card">
                <Image
                  src={coverUrl(b.isbn)}
                  alt={`${b.title} by ${b.author}`}
                  fill
                  sizes="(min-width: 768px) 22vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity glow-gold">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="font-display text-sm sm:text-base text-foreground leading-tight">
                  {b.title}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {b.author}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setActive(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative max-w-4xl w-full max-h-[85vh] overflow-y-auto rounded-lg border border-border/60 bg-background shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full border border-border/60 bg-background/80 backdrop-blur flex items-center justify-center text-foreground/80 hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid md:grid-cols-[260px_1fr] gap-0">
                <div className="relative aspect-[2/3] md:aspect-auto md:min-h-full bg-card border-b md:border-b-0 md:border-r border-border/60">
                  <Image
                    src={coverUrl(active.isbn)}
                    alt={`${active.title} by ${active.author}`}
                    fill
                    sizes="(min-width: 768px) 260px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
                    {active.author}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl mb-4 leading-tight">
                    {active.title}
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                    {active.summary}
                  </p>

                  <a
                    href={active.amazon}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm font-display text-sm bg-primary text-primary-foreground hover:brightness-110 transition-all glow-gold mb-8"
                  >
                    Buy on Amazon
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <div className="font-display text-foreground mb-4 flex items-center gap-3">
                    <span className="text-gradient-gold">10 ideas</span>
                    <span className="text-muted-foreground text-sm font-sans">
                      worth carrying forward
                    </span>
                  </div>

                  <ol className="space-y-3">
                    {active.takeaways.map((t, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm text-foreground/90 leading-relaxed"
                      >
                        <span
                          className={cn(
                            "shrink-0 w-7 h-7 rounded-full border border-primary/40 bg-primary/10 text-primary",
                            "font-display flex items-center justify-center text-xs"
                          )}
                        >
                          {i + 1}
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
