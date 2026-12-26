import Image from "next/image";
import { ArrowRight, MapPin, Navigation, Phone } from "lucide-react";

import logo from "@/public/images/brand/tpis-logo.webp";
import { branchImages } from "@/config/content";
import { admissionSession, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { directionsHref, enquiryHref } from "@/lib/links";

/** The school's two branches, each with its address, directions and a branch-specific enquiry link. */
export function Branches() {
  return (
    <section id="branches" aria-labelledby="branches-title" className="section relative bg-gradient-to-b from-ivory via-royal-50 to-ivory">
      <div className="container-x">
        <SectionHeading
          id="branches-title"
          eyebrow="Our branches"
          title="One school, two branches"
          intro="Choose the branch that suits your family. We'll carry your choice into the enquiry form."
          align="center"
        />
        <ul className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-2 lg:gap-8">
          {school.branches.map((branch) => {
            const photo = branchImages[branch.key];
            return (
              <li key={branch.key} className="reveal card group flex flex-col overflow-hidden transition-shadow hover:shadow-lift">
                <div className="relative aspect-[2/1] overflow-hidden bg-navy-900">
                  {photo ? (
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-navy-800 to-navy-950 p-6 text-center">
                      <Image src={logo} alt="" width={112} height={112} className="h-20 w-20 sm:h-28 sm:w-28" />
                      <p className="hidden font-display text-xl italic text-gold-300 sm:block">“{school.motto}”</p>
                    </div>
                  )}
                </div>
                <div aria-hidden="true" className="crest-stripe" />
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl">{branch.name}</h3>
                  <p className="mt-1 text-sm text-muted">{school.name}</p>
                  <address className="mt-5 grid gap-3 not-italic">
                    <p className="flex gap-3 text-base leading-relaxed text-ink">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
                      {branch.address}
                    </p>
                    <p className="flex items-center gap-3 text-base">
                      <Phone className="h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
                      <TrackedLink
                        href={`tel:${branch.phone}`}
                        event="phone_click"
                        location={`branch_${branch.key}`}
                        className="link-underline inline-block py-1 font-semibold text-navy-900"
                      >
                        <span className="sr-only">Call {branch.name}: </span>
                        {branch.phoneDisplay}
                      </TrackedLink>
                    </p>
                  </address>
                  <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:flex-wrap">
                    <TrackedLink
                      href={enquiryHref(branch.key)}
                      event="admission_cta_click"
                      location={`branch_${branch.key}`}
                      className="btn-primary"
                    >
                      Enquire for {branch.locality}
                      <span className="sr-only"> branch, session {admissionSession.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </TrackedLink>
                    <a href={directionsHref(branch.address)} target="_blank" rel="noopener noreferrer" className="btn-outline">
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      Get directions
                      <span className="sr-only"> to {branch.name} (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
