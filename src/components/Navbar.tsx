"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";

import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [mobileLearnOpen, setMobileLearnOpen] = useState(false);
  const [mobileTracksOpen, setMobileTracksOpen] = useState(false);
  const [mobileBelongOpen, setMobileBelongOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);

  const tracksHref = isHome ? "#tracks" : "/#tracks";

  useEffect(() => {
    if (!isHome && document.documentElement.classList.contains("light")) {
      document.documentElement.classList.remove("light");
      setIsLight(false);
    }
  }, [isHome]);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
  };

  const close = () => {
    setOpen(false);
    setMobileLearnOpen(false);
    setMobileTracksOpen(false);
    setMobileBelongOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="PiFo home">
          <Image
            src="/logos/pifo-logo-yellow.svg"
            alt="PiFo"
            width={200}
            height={56}
            className="h-12 sm:h-14 w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link
            href="/books"
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            Books
          </Link>

          {/* Learn hover dropdown */}
          <div className="group/learn relative">
            <button
              type="button"
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground transition-colors"
            >
              Learn
              <ChevronDown className="w-4 h-4 transition-transform group-hover/learn:rotate-180" />
            </button>

            <div className="invisible opacity-0 group-hover/learn:visible group-hover/learn:opacity-100 transition-opacity absolute left-0 top-full pt-2">
              <div className="min-w-[200px] rounded-md border border-border/60 bg-background/95 backdrop-blur-md shadow-lg py-2">
                <Link
                  href={tracksHref}
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/40"
                >
                  Tracks
                </Link>
                <a
                  href="https://buildwithadi.com/vault"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/40"
                >
                  Vault of AI
                </a>
                <Link
                  href="#sessions"
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/40"
                >
                  Sessions
                </Link>
              </div>
            </div>
          </div>

          {/* Belong hover dropdown */}
          <div className="group/belong relative">
            <button
              type="button"
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground transition-colors"
            >
              Belong
              <ChevronDown className="w-4 h-4 transition-transform group-hover/belong:rotate-180" />
            </button>

            <div className="invisible opacity-0 group-hover/belong:visible group-hover/belong:opacity-100 transition-opacity absolute left-0 top-full pt-2">
              <div className="min-w-[220px] rounded-md border border-border/60 bg-background/95 backdrop-blur-md shadow-lg py-2">
                <Link
                  href="/communities"
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/40"
                >
                  Join communities
                </Link>
                <Link
                  href="/updates"
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/40"
                >
                  PiFo updates
                </Link>
                <Link
                  href="/dossier"
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/40"
                >
                  Dossier
                </Link>
                <Link
                  href="/press"
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/40"
                >
                  PiFo press
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/store"
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            Store
          </Link>

          {isHome && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              aria-pressed={isLight}
              className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-border/60 text-foreground/80 hover:text-foreground hover:border-primary/60 transition-colors"
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          )}

          <span className="text-border">|</span>
          <Link
            href="/donate"
            className={cn(
              "px-5 py-2 rounded-sm font-display text-sm",
              "bg-primary text-primary-foreground",
              "hover:brightness-110 transition-all glow-gold"
            )}
          >
            Donate
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-border/50 text-foreground/80 hover:text-foreground"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
          <nav className="px-5 sm:px-6 py-5 flex flex-col gap-2 text-sm">
            <Link href="/books" onClick={close} className="py-2 text-foreground/80">
              Books
            </Link>

            <button
              type="button"
              onClick={() => setMobileLearnOpen((v) => !v)}
              className="py-2 inline-flex items-center justify-between text-foreground/80"
            >
              Learn
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform",
                  mobileLearnOpen && "rotate-180"
                )}
              />
            </button>
            {mobileLearnOpen && (
              <div className="pl-4 flex flex-col gap-1 border-l border-border/40">
                <Link
                  href={tracksHref}
                  onClick={close}
                  className="py-2 text-foreground/80"
                >
                  Tracks
                </Link>
                <a
                  href="https://buildwithadi.com/vault"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="py-2 text-foreground/80"
                >
                  Vault of AI
                </a>
                <Link
                  href="#sessions"
                  onClick={close}
                  className="py-2 text-foreground/80"
                >
                  Sessions
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileBelongOpen((v) => !v)}
              className="py-2 inline-flex items-center justify-between text-foreground/80"
            >
              Belong
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform",
                  mobileBelongOpen && "rotate-180"
                )}
              />
            </button>
            {mobileBelongOpen && (
              <div className="pl-4 flex flex-col gap-1 border-l border-border/40">
                <Link href="/communities" onClick={close} className="py-2 text-foreground/80">
                  Join communities
                </Link>
                <Link href="/updates" onClick={close} className="py-2 text-foreground/80">
                  PiFo updates
                </Link>
                <Link href="/dossier" onClick={close} className="py-2 text-foreground/80">
                  Dossier
                </Link>
                <Link href="/press" onClick={close} className="py-2 text-foreground/80">
                  PiFo press
                </Link>
              </div>
            )}

            <Link href="/store" onClick={close} className="py-2 text-foreground/80">
              Store
            </Link>

            {isHome && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={isLight}
                className="py-2 inline-flex items-center justify-between text-foreground/80"
              >
                <span>{isLight ? "Dark mode" : "Light mode"}</span>
                {isLight ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </button>
            )}

            <Link
              href="/donate"
              onClick={close}
              className="mt-2 inline-block px-5 py-2 rounded-sm font-display bg-primary text-primary-foreground text-center glow-gold"
            >
              Donate
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
