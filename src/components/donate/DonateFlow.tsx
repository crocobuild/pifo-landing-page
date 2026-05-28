"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Cake,
  Check,
  Coffee,
  Copy,
  Heart,
  IndianRupee,
  Sparkles,
  Smartphone,
  Users,
  Image as ImageIcon,
  ArrowLeft,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const UPI_ID = "pinationfoundation.8790622972.ibz@icici";
const UPI_PAYEE_NAME = "PiFo Foundation";

type Step = "campaigns" | "custom" | "info" | "pay" | "done";

interface Campaign {
  id: string;
  title: string;
  tagline: string;
  amount: number;
  description: string;
  Icon: LucideIcon;
}

const campaigns: Campaign[] = [
  {
    id: "birthday",
    title: "Spend Your Birthday with Pifo",
    tagline: "Turn your birthday into someone's breakthrough",
    amount: 1000,
    description:
      "Instead of gifts you'll forget, sponsor a learner's month at Pifo. We'll send you a personalised note on how your birthday changed someone's trajectory.",
    Icon: Cake,
  },
  {
    id: "sponsor",
    title: "Sponsor a Learner",
    tagline: "Cover a full year for one deserving builder",
    amount: 3650,
    description:
      "₹10/day is all it takes for a determined young builder to access everything Pifo offers for a year. You'll receive quarterly updates on their progress.",
    Icon: Users,
  },
  {
    id: "coffee",
    title: "Skip a Coffee",
    tagline: "One less coffee, one more builder",
    amount: 200,
    description:
      "A small, spontaneous act of generosity. Every ₹200 goes directly toward content, mentors, and keeping this accessible to everyone.",
    Icon: Coffee,
  },
  {
    id: "free-book",
    title: "Fund the Free Book",
    tagline: "Help us give the book to those who can't pay",
    amount: 500,
    description:
      "We want to give the BetterU book free to students who truly can't afford it. Your contribution directly funds those free copies.",
    Icon: BookOpen,
  },
  {
    id: "champion",
    title: "PiFo Champion",
    tagline: "A meaningful annual commitment",
    amount: 10000,
    description:
      "Become a named champion of the PiFo mission. We'll publish your name (or keep it anonymous — your call) on our supporters wall and send you an annual impact report.",
    Icon: Award,
  },
];

const customCampaign: Campaign = {
  id: "custom",
  title: "Custom Donation",
  tagline: "Any amount is welcome and appreciated.",
  amount: 0,
  description: "",
  Icon: Heart,
};

function buildUpiUrl(amount: number) {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: UPI_PAYEE_NAME,
    am: amount.toString(),
    cu: "INR",
    tn: "PiFo Donation",
  });
  return `upi://pay?${params.toString()}`;
}

export default function DonateFlow() {
  const [step, setStep] = useState<Step>("campaigns");
  const [activeCampaign, setActiveCampaign] = useState<Campaign | null>(null);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [senderVpa, setSenderVpa] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const amount = useMemo(() => {
    if (!activeCampaign) return 0;
    if (activeCampaign.id === "custom") return Number(customAmount) || 0;
    return activeCampaign.amount;
  }, [activeCampaign, customAmount]);

  const upiUrl = useMemo(() => buildUpiUrl(amount), [amount]);

  const reset = () => {
    setStep("campaigns");
    setActiveCampaign(null);
    setCustomAmount("");
    setName("");
    setEmail("");
    setMessage("");
    setSenderVpa("");
    setCopied(false);
  };

  const startCampaign = (c: Campaign) => {
    setActiveCampaign(c);
    setStep("info");
  };

  const startCustom = () => {
    setActiveCampaign(customCampaign);
    setStep("custom");
  };

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* no-op */
    }
  };

  const handleConfirmDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // In the live site this writes to Supabase; in this rebuild we only confirm.
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    setStep("done");
  };

  if (step === "done") {
    const firstName = name.split(" ")[0] || "Friend";
    return (
      <section className="pt-28 pb-20 sm:py-24 px-5 sm:px-6">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mb-8">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-5 text-balance">
            Thank You, {firstName}.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Your donation for{" "}
            <span className="text-foreground/90">{activeCampaign?.title}</span>{" "}
            has been recorded. We&apos;ll verify it shortly and send a
            confirmation to {email}.
          </p>
          <p className="text-primary italic mb-10">
            &ldquo;Those who have, fund those who don&apos;t.&rdquo; — That&apos;s
            you, now.
          </p>
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm font-display border border-border text-foreground/80 hover:border-primary/50 hover:text-primary transition-all"
          >
            Back to PiFo
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-28 pb-20 sm:py-24 px-5 sm:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-sm mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Be Generous
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 text-balance">
            Fund India&apos;s Builder{" "}
            <span className="text-gradient-gold">Revolution</span>
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            PiFo is a not-for-profit. Everything you give goes directly to
            making great education accessible to those who can&apos;t afford
            it.
          </p>
        </div>

        {/* Spend allocation */}
        <SpendAllocation />

        {step === "campaigns" && (
          <>
            <div className="text-center mt-20 mb-10">
              <h2 className="font-display text-2xl md:text-3xl text-foreground mb-3">
                Choose a Campaign
              </h2>
              <p className="text-sm text-muted-foreground max-w-lg mx-auto">
                Each one is designed to make your generosity meaningful and
                memorable.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {campaigns.map((c) => (
                <button
                  key={c.id}
                  onClick={() => startCampaign(c)}
                  className="text-left bg-card border border-border rounded-sm p-5 sm:p-6 hover:border-primary/40 hover:bg-card/80 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-sm bg-primary/15 border border-primary/20 flex items-center justify-center shrink-0">
                      <c.Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3 mb-1">
                        <h3 className="font-display text-lg md:text-xl text-foreground leading-tight">
                          {c.title}
                        </h3>
                        <p className="text-primary font-display text-base shrink-0">
                          ₹{c.amount.toLocaleString("en-IN")}
                        </p>
                      </div>
                      <p className="text-xs italic text-primary/80 mb-3">
                        {c.tagline}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {c.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={startCustom}
              className="mt-4 w-full bg-card/40 border border-dashed border-border rounded-sm p-6 hover:border-primary/40 transition-all"
            >
              <div className="flex items-center justify-center gap-3">
                <Heart className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="font-display text-foreground">
                    Donate a Custom Amount
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Any amount is welcome and appreciated.
                  </p>
                </div>
              </div>
            </button>
          </>
        )}

        {step === "custom" && (
          <div className="mt-16 max-w-md mx-auto">
            <BackButton onClick={() => setStep("campaigns")} />
            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-2">
              Custom Amount
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Enter the amount you&apos;d like to donate.
            </p>
            <div className="relative mb-6">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                ₹
              </span>
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="500"
                value={customAmount}
                onChange={(e) =>
                  setCustomAmount(e.target.value.replace(/[^0-9]/g, ""))
                }
                className="w-full bg-background border border-border rounded-sm pl-8 pr-3 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
              />
            </div>
            <button
              disabled={!customAmount || Number(customAmount) <= 0}
              onClick={() => {
                if (activeCampaign) {
                  setActiveCampaign({
                    ...activeCampaign,
                    title: "Custom Donation",
                    amount: Number(customAmount),
                  });
                }
                setStep("info");
              }}
              className="w-full bg-primary text-primary-foreground font-display rounded-sm py-3 glow-gold disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 transition-all"
            >
              Continue
            </button>
          </div>
        )}

        {step === "info" && activeCampaign && (
          <div className="mt-16 max-w-md mx-auto">
            <BackButton
              onClick={() =>
                setStep(activeCampaign.id === "custom" ? "custom" : "campaigns")
              }
            />
            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-2">
              Your Details
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Donating ₹{amount.toLocaleString("en-IN")} for{" "}
              <em className="text-foreground/85">{activeCampaign.title}</em>
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStep("pay");
              }}
              className="space-y-4"
            >
              <Field
                label="Full Name"
                value={name}
                onChange={setName}
                required
                placeholder="Your name"
              />
              <Field
                label="Email"
                value={email}
                onChange={setEmail}
                required
                placeholder="you@example.com"
                type="email"
              />
              <div>
                <label className="block text-xs tracking-wide uppercase text-muted-foreground mb-2">
                  Leave a message (optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What inspired you to give?"
                  rows={3}
                  className="w-full bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground font-display rounded-sm py-3 glow-gold hover:brightness-110 transition-all inline-flex items-center justify-center gap-2"
              >
                <IndianRupee className="w-4 h-4" />
                Pay ₹{amount.toLocaleString("en-IN")} via UPI
              </button>
            </form>
          </div>
        )}

        {step === "pay" && activeCampaign && (
          <div className="mt-16 max-w-md mx-auto">
            <BackButton onClick={() => setStep("info")} />
            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-2">
              Scan &amp; Pay
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Pay ₹{amount.toLocaleString("en-IN")} using any UPI app
            </p>

            <div className="bg-card border border-border rounded-sm p-6 flex flex-col items-center mb-5">
              <div className="bg-white p-3 rounded-sm mb-5">
                {/* Inline QR placeholder — real site uses qrcode.react */}
                <QrPlaceholder data={upiUrl} />
              </div>
              <p className="text-xs text-muted-foreground mb-2">UPI ID</p>
              <div className="w-full flex items-center gap-2 bg-background border border-border rounded-sm px-3 py-2 mb-4">
                <code className="font-mono text-sm text-foreground/90 truncate flex-1">
                  {UPI_ID}
                </code>
                <button
                  type="button"
                  onClick={copyUpi}
                  className="text-primary hover:text-gold-glow transition-colors"
                  aria-label="Copy UPI ID"
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <a
                href={upiUrl}
                className="md:hidden w-full bg-primary text-primary-foreground font-display rounded-sm py-3 inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all"
              >
                <Smartphone className="w-4 h-4" /> Open UPI App
              </a>
            </div>

            <form onSubmit={handleConfirmDonation} className="space-y-4">
              <Field
                label="Your UPI ID (the one you paid from)"
                value={senderVpa}
                onChange={setSenderVpa}
                placeholder="name@bank"
              />
              <div>
                <label className="block text-xs tracking-wide uppercase text-muted-foreground mb-2">
                  Screenshot (optional)
                </label>
                <label className="flex items-center gap-3 bg-background border border-dashed border-border rounded-sm px-3 py-3 cursor-pointer hover:border-primary/40 transition-colors">
                  <ImageIcon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Upload payment screenshot
                  </span>
                  <input type="file" accept="image/*" className="hidden" />
                </label>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-primary-foreground font-display rounded-sm py-3 glow-gold disabled:opacity-60 hover:brightness-110 transition-all"
              >
                {submitting ? "Submitting…" : "I've Paid — Confirm Donation"}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
    >
      <ArrowLeft className="w-4 h-4" /> Back
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-xs tracking-wide uppercase text-muted-foreground mb-2">
        {label}
      </label>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
      />
    </div>
  );
}

const allocations = [
  { label: "Learner Scholarships", percent: 40 },
  { label: "Content & Curriculum", percent: 30 },
  { label: "Mentor Honorariums", percent: 20 },
  { label: "Ops & Platform", percent: 10 },
];

function SpendAllocation() {
  return (
    <div className="bg-card border border-border rounded-xl p-7">
      <p className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-5">
        How We Spend Every Rupee
      </p>
      <div className="space-y-4 mb-5">
        {allocations.map((a) => (
          <div key={a.label}>
            <div className="flex items-center justify-between mb-1.5 text-sm">
              <span className="text-foreground/85">{a.label}</span>
              <span className="text-primary font-display">{a.percent}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full",
                  "bg-gradient-to-r from-primary/80 to-primary"
                )}
                style={{ width: `${a.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        We publish an annual impact report. PiFo is a Section 8 nonprofit with
        80G tax exemption — donations are tax deductible.
      </p>
    </div>
  );
}

/**
 * Lightweight QR-like placeholder using a deterministic dot grid.
 * Lets us render something on the page without adding qrcode.react as a
 * dependency. The encoded URL is also exposed via the link button below.
 */
function QrPlaceholder({ data }: { data: string }) {
  const size = 21;
  const cells: boolean[][] = useMemo(() => {
    const grid: boolean[][] = [];
    let h = 0;
    for (let i = 0; i < data.length; i++) h = (h * 31 + data.charCodeAt(i)) | 0;
    for (let y = 0; y < size; y++) {
      const row: boolean[] = [];
      for (let x = 0; x < size; x++) {
        h = (h * 1103515245 + 12345) & 0x7fffffff;
        row.push((h & 1) === 1);
      }
      grid.push(row);
    }
    // finder patterns at 3 corners
    const draw = (cx: number, cy: number) => {
      for (let y = -1; y <= 7; y++) {
        for (let x = -1; x <= 7; x++) {
          const gx = cx + x;
          const gy = cy + y;
          if (gx < 0 || gy < 0 || gx >= size || gy >= size) continue;
          const onBorder = x === 0 || x === 6 || y === 0 || y === 6;
          const center = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          const margin = x === -1 || x === 7 || y === -1 || y === 7;
          grid[gy][gx] = !margin && (onBorder || center);
        }
      }
    };
    draw(0, 0);
    draw(size - 7, 0);
    draw(0, size - 7);
    return grid;
  }, [data]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={180}
      height={180}
      role="img"
      aria-label="UPI QR code"
    >
      <rect width={size} height={size} fill="#fff" />
      {cells.map((row, y) =>
        row.map((on, x) =>
          on ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill="#000"
            />
          ) : null
        )
      )}
    </svg>
  );
}
