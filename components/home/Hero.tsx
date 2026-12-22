import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import logo from "@/public/images/brand/tpis-logo.webp";
import heroPoster from "@/public/images/campus/main-building.webp";
import { admissionSession, enquiryClassRange, features, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { ENQUIRY_PATH } from "@/lib/links";
import { HeroVideo } from "./HeroVideo";
import { SchoolFilm } from "./SchoolFilm";

export function Hero() {
  const session = admissionSession.label;
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950">
      {/* Background: photograph first, video layered on top when appropriate */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={heroPoster}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[60%_center]"
        />
        {features.heroVideo && <HeroVideo />}
        <div className="absolute inset-0 bg-navy-950/45 sm:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/65 to-navy-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/30" />
      </div>

      <div className="container-x flex min-h-[min(88svh,820px)] flex-col justify-center py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl animate-fade-up">
          <div className="flex items-center gap-3">
            <Image src={logo} alt={`${school.name} crest`} width={64} height={64} className="h-14 w-14 drop-shadow-lg sm:h-16 sm:w-16" />
            {admissionSession.isOpen && (
              <p className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-navy-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-300" aria-hidden="true" />
                Admissions Open {session}
              </p>
            )}
          </div>

          <h1 id="hero-title" className="mt-7 text-white">
            <span className="block font-sans text-sm font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-base">
              {school.name}
            </span>
            <span className="mt-3 block text-[2.4rem] leading-[1.06] sm:text-6xl lg:text-[4.25rem]">
              Where Young Minds Discover Their <em className="font-normal text-gold-300">Potential</em>
            </span>
          </h1>

          <p className="mt-5 flex items-center gap-2 text-sm text-white/80 sm:text-base">
            <MapPin className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
            {school.locationLabel}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            A CBSE-affiliated, English-medium school where children grow in knowledge, discipline and character. We
            welcome enquiries from families for {enquiryClassRange} for the {session} session.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <TrackedLink href={ENQUIRY_PATH} event="admission_cta_click" location="hero" className="btn-primary px-7 text-base">
              Apply for Admission {session}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <Link href="/#about" className="btn-ghost-light px-7 text-base">
              Explore Our School
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-white/85">
            {features.schoolFilm && (
              <SchoolFilm poster={heroPoster.src} className="inline-flex items-center gap-2 hover:text-white" />
            )}
            <TrackedLink
              href={school.urls.officialWebsite}
              event="official_website_click"
              location="hero"
              className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              Visit Official Website
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
