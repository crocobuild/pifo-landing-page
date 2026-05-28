import Link from "next/link";
import { ArrowRight, Calendar, IndianRupee } from "lucide-react";

import { cn } from "@/lib/utils";

export type OfferingStatus = "live" | "upcoming" | "closed";
export type OfferingType =
  | "book"
  | "cohort"
  | "masterclass"
  | "community"
  | "workshop";

export interface Offering {
  track: string;
  title: string;
  subtitle?: string;
  description: string;
  type: OfferingType;
  status: OfferingStatus;
  price?: { amount: number; period?: string } | null;
  date?: string;
  spotsLeft?: number;
  href: string;
  tags?: string[];
}

const typeLabels: Record<OfferingType, string> = {
  book: "Book",
  cohort: "Cohort",
  masterclass: "Masterclass",
  community: "Community",
  workshop: "Workshop",
};

function StatusBadge({ status }: { status: OfferingStatus }) {
  if (status === "live") {
    return (
      <span className="inline-block text-[11px] tracking-[0.2em] uppercase bg-primary/15 text-primary font-bold px-2 py-0.5 rounded-sm">
        Open Now
      </span>
    );
  }
  if (status === "closed") {
    return (
      <span className="inline-block text-[11px] tracking-[0.2em] uppercase bg-destructive/15 text-destructive font-bold px-2 py-0.5 rounded-sm">
        Closed
      </span>
    );
  }
  return (
    <span className="inline-block text-[11px] tracking-[0.2em] uppercase bg-muted text-muted-foreground font-bold px-2 py-0.5 rounded-sm">
      Coming Soon
    </span>
  );
}

export default function OfferingCard({ offering }: { offering: Offering }) {
  const ctaLabel =
    offering.status === "live"
      ? "Explore"
      : offering.status === "closed"
        ? "Enrolment Closed"
        : "Join Waitlist";

  const Wrapper = offering.status === "closed" ? "div" : Link;
  const wrapperProps =
    offering.status === "closed" ? {} : { href: offering.href };

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "group flex flex-col h-full bg-card border rounded-sm p-7 transition-all",
        offering.status === "live"
          ? "border-primary/20 glow-gold hover:border-primary/40"
          : offering.status === "closed"
            ? "border-border opacity-70"
            : "border-border hover:border-primary/30"
      )}
    >
      <div className="flex items-center justify-between mb-4 gap-2">
        <p className="text-[11px] tracking-[0.2em] uppercase text-primary/70 font-medium">
          {offering.track}
        </p>
        <StatusBadge status={offering.status} />
      </div>

      <span className="inline-block self-start text-[10px] tracking-[0.18em] uppercase bg-secondary text-foreground/70 font-medium px-2 py-0.5 rounded-sm mb-3">
        {typeLabels[offering.type]}
      </span>

      <h3 className="font-display text-2xl md:text-3xl text-foreground leading-tight mb-1">
        {offering.title}
      </h3>
      {offering.subtitle && (
        <p className="text-primary/80 text-sm mb-3">{offering.subtitle}</p>
      )}
      <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
        {offering.description}
      </p>

      {offering.tags && offering.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {offering.tags.map((t) => (
            <span
              key={t}
              className="text-[10px] tracking-wide uppercase border border-border rounded-sm px-2 py-0.5 text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-5">
        {offering.price ? (
          <span className="inline-flex items-center gap-1 text-foreground/85">
            <IndianRupee className="w-3.5 h-3.5" />
            {offering.price.amount.toLocaleString("en-IN")}
            {offering.price.period && (
              <span className="text-muted-foreground">
                · {offering.price.period}
              </span>
            )}
          </span>
        ) : null}
        {offering.date && (
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {offering.date}
          </span>
        )}
        {!offering.date && offering.status === "upcoming" && (
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> Date TBA
          </span>
        )}
        {offering.spotsLeft !== undefined && (
          <span>{offering.spotsLeft} spots left</span>
        )}
      </div>

      <span
        className={cn(
          "inline-flex items-center gap-1 text-sm font-display",
          offering.status === "closed"
            ? "text-muted-foreground"
            : "text-primary group-hover:translate-x-1 transition-transform"
        )}
      >
        {ctaLabel}
        {offering.status !== "closed" && <ArrowRight className="w-4 h-4" />}
      </span>
    </Wrapper>
  );
}
