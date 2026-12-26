import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, PlayCircle } from "lucide-react";

import { images } from "@/config/content";
import { admissionSession, enquiryClassRange, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { ENQUIRY_PATH } from "@/lib/links";

export function Hero() {
  const session = admissionSession.label;
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-saffron-100/70 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-52 -left-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-royal-100/70 blur-3xl" />

      <div className="container-x grid items-center gap-7 pb-20 sm:gap-10 sm:pb-28 sm:pt-12 lg:grid-cols-[1fr_1.12fr] lg:gap-14 lg:pb-32 lg:pt-16">
        <div className="animate-fade-up">
          {admissionSession.isOpen && (
            <p className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
              <span className="h-2 w-2 rounded-full bg-gold-300" aria-hidden="true" />
              Admissions Open {session}
            </p>
          )}

          <h1 id="hero-title" className="mt-6">
            <span className="block font-sans text-sm font-semibold tracking-normal text-royal-600 sm:text-base">{school.name}</span>
            <span className="mt-3 block text-[2.5rem] leading-[1.06] sm:text-6xl lg:text-[4rem]">
              Where Young Minds Discover Their <em className="font-normal text-saffron-700">Potential</em>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            A CBSE-affiliated, English-medium school where children grow in knowledge, discipline and character. We
            welcome enquiries for {enquiryClassRange}.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <TrackedLink href={ENQUIRY_PATH} event="admission_cta_click" location="hero" className="btn-primary px-7 text-base">
              Apply for Admission {session}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <Link href="/#campus-tour" className="btn-outline px-7 text-base">
              <PlayCircle className="h-5 w-5" aria-hidden="true" />
              Take the campus tour
            </Link>
          </div>

          <p className="mt-6 flex items-start gap-2 text-sm text-muted sm:text-base">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-600" aria-hidden="true" />
            <span>
              One school, two branches: <strong className="font-semibold text-navy-900">Ramgarh</strong> and{" "}
              <strong className="font-semibold text-navy-900">Vijaypur</strong>.{" "}
              <Link href="/#branches" className="link-underline inline-block font-semibold text-navy-900">
                See addresses
              </Link>
            </span>
          </p>
        </div>

        <div className="relative max-lg:order-first max-sm:-mx-5 sm:pb-24">
          <div aria-hidden="true" className="absolute -right-5 -top-5 hidden h-40 w-40 rounded-[2rem] bg-saffron-500 sm:block" />
          <div aria-hidden="true" className="absolute bottom-16 right-10 hidden h-28 w-28 rounded-full bg-royal-600 sm:block" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-b-[2rem] shadow-lift sm:aspect-[2/1] sm:rounded-[2rem] lg:aspect-[3/2]">
            <Image
              src={images.studentsWelcome}
              alt="Smiling students in school uniform waving on the Pathseekers playground"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-6 hidden w-[36%] overflow-hidden rounded-2xl border-[6px] border-ivory shadow-lift sm:block">
            <Image
              src={images.studentsFriends}
              alt="Three classmates standing arm in arm"
              sizes="280px"
              placeholder="blur"
              className="aspect-[3/2] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
