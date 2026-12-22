"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";

import logo from "@/public/images/brand/tpis-logo.webp";
import { navLinks } from "@/config/content";
import { admissionSession, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { ENQUIRY_PATH, mailHref, telHref } from "@/lib/links";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const onEnquiry = pathname === ENQUIRY_PATH;

  return (
    <>
      {/* Utility strip (desktop) */}
      <div className="hidden bg-navy-950 text-[0.8rem] text-white/80 md:block">
        <div className="container-x flex h-10 items-center justify-between gap-6">
          <p className="truncate">
            CBSE Affiliation No. {school.affiliation.affiliationNumber} · School Code {school.affiliation.schoolCode} ·{" "}
            {school.locationLabel}
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <TrackedLink href={telHref} event="phone_click" location="utility_bar" className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
              {school.contact.phoneDisplay}
            </TrackedLink>
            <a href={mailHref} className="hidden items-center gap-1.5 hover:text-white lg:inline-flex">
              <Mail className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
              {school.contact.email}
            </a>
            <TrackedLink
              href={school.urls.officialWebsite}
              event="official_website_click"
              location="utility_bar"
              className="inline-flex items-center gap-1 font-medium text-gold-300 hover:text-gold-400"
            >
              Official Website
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </TrackedLink>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? "border-line bg-ivory/95 shadow-[0_6px_24px_-16px_rgb(10_31_68/0.35)] backdrop-blur-md"
            : "border-transparent bg-ivory"
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <Image src={logo} alt="" width={48} height={48} priority className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-[1.05rem] font-semibold text-navy-900 sm:text-lg">
                The Pathseekers
              </span>
              <span className="block truncate text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
                International School
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7 text-[0.92rem] font-medium text-navy-900/85">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="relative py-2 transition-colors hover:text-saffron-700">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {!onEnquiry && (
              <TrackedLink
                href={ENQUIRY_PATH}
                event="admission_cta_click"
                location="header"
                className="btn-primary hidden min-h-11 px-5 py-2.5 text-sm sm:inline-flex"
              >
                Apply for {admissionSession.label}
              </TrackedLink>
            )}
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy-900 xl:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        <div
          id={menuId}
          hidden={!open}
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-ivory xl:hidden"
        >
          <nav aria-label="Mobile" className="container-x py-4">
            <ul className="grid gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-xl px-3 text-lg font-medium text-navy-900 hover:bg-sand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
              <TrackedLink
                href={ENQUIRY_PATH}
                event="admission_cta_click"
                location="mobile_menu"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Apply for Admission {admissionSession.label}
              </TrackedLink>
              <TrackedLink
                href={school.urls.officialWebsite}
                event="official_website_click"
                location="mobile_menu"
                className="btn-outline w-full"
              >
                Visit Official Website
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            </div>
            <p className="mt-5 text-sm text-muted">
              Admission office:{" "}
              <TrackedLink href={telHref} event="phone_click" location="mobile_menu" className="link-underline font-semibold text-navy-900">
                {school.contact.phoneDisplay}
              </TrackedLink>
            </p>
          </nav>
        </div>
      </header>
    </>
  );
}
