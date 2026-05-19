"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Phone, ArrowRight } from "lucide-react";
import { brand, nav } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-navy-100 shadow-sm"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container-wide flex h-20 items-center justify-between">
        <Link
          href="/"
          aria-label={`Accueil ${brand.legalName}`}
          className="group flex items-center gap-3"
        >
          <Logo className="h-11 w-11" />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-base font-bold tracking-wide text-navy-800">
              {brand.legalName.toUpperCase()}
            </span>
            <span className="text-[11px] uppercase tracking-wider2 text-steel">
              Transport · Commission · Formation
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <NavItem key={item.href} item={item} />
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${brand.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 text-sm font-medium text-navy-800 hover:text-accent transition"
          >
            <Phone className="h-4 w-4" strokeWidth={2.2} />
            {brand.phoneDisplay}
          </a>
          <Link href="/contact" className="btn-accent">
            Devis gratuit
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md text-navy-800 hover:bg-navy-50"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 bg-white border-b border-navy-100",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="container-wide py-4 flex flex-col gap-1">
          {nav.map((item) => (
            <MobileItem key={item.href} item={item} onClose={() => setOpen(false)} />
          ))}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={`tel:${brand.phone.replace(/\s+/g, "")}`}
              className="btn-ghost"
            >
              <Phone className="h-4 w-4" />
              Appeler
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-accent"
            >
              Devis gratuit
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavItem({ item }: { item: (typeof nav)[number] }) {
  const [hover, setHover] = useState(false);
  if (item.children) {
    return (
      <div
        className="relative"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <Link
          href={item.href}
          className="inline-flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium text-navy-800 hover:text-accent hover:bg-navy-50 transition"
        >
          {item.label}
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform",
              hover && "rotate-180"
            )}
            strokeWidth={2.5}
          />
        </Link>
        <div
          className={cn(
            "absolute left-0 top-full pt-3 min-w-[320px] transition-all duration-200",
            hover
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-1 pointer-events-none"
          )}
        >
          <div className="rounded-xl border border-navy-100 bg-white p-2 shadow-soft">
            {item.children.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="block rounded-lg p-3 hover:bg-navy-50 transition"
              >
                <div className="text-sm font-semibold text-navy-800">
                  {c.label}
                </div>
                {c.description && (
                  <div className="text-xs text-steel mt-0.5">
                    {c.description}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <Link
      href={item.href}
      className="rounded-md px-4 py-2 text-sm font-medium text-navy-800 hover:text-accent hover:bg-navy-50 transition"
    >
      {item.label}
    </Link>
  );
}

function MobileItem({
  item,
  onClose,
}: {
  item: (typeof nav)[number];
  onClose: () => void;
}) {
  return (
    <div className="border-b border-navy-100/60 last:border-b-0 py-1">
      <Link
        href={item.href}
        onClick={onClose}
        className="block py-3 text-base font-semibold text-navy-800"
      >
        {item.label}
      </Link>
      {item.children && (
        <div className="ml-3 pb-2 flex flex-col gap-1 border-l-2 border-navy-100 pl-3">
          {item.children.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={onClose}
              className="text-sm text-steel py-1.5 hover:text-accent"
            >
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
