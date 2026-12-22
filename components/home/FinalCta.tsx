import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

import { images } from "@/config/content";
import { admissionSession, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { ENQUIRY_PATH, telHref, whatsappHref } from "@/lib/links";

export function FinalCta() {
  const session = admissionSession.label;
  return (
    <section aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-navy-950 py-20 sm:py-28">
      <Image
        src={images.choir}
        alt=""
        fill
        sizes="100vw"
        placeholder="blur"
        className="-z-10 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/70 to-navy-950/95" />
      <div className="container-x text-center">
        <p className="eyebrow eyebrow-light justify-center">Admissions {session}</p>
        <h2 id="final-cta-title" className="reveal mx-auto mt-5 max-w-3xl text-3xl leading-tight text-white sm:text-5xl">
          Help your child find their path at The Pathseekers
        </h2>
        <p className="reveal mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
          The enquiry takes about two minutes. Our admission office will call you back with everything you need to know.
        </p>
        <div className="reveal mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <TrackedLink href={ENQUIRY_PATH} event="admission_cta_click" location="final_cta" className="btn-primary w-full px-8 text-base sm:w-auto">
            Start Admission Enquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
          <TrackedLink href={telHref} event="phone_click" location="final_cta" className="btn-ghost-light w-full px-7 sm:w-auto">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {school.contact.phoneDisplay}
          </TrackedLink>
          <TrackedLink href={whatsappHref} event="whatsapp_click" location="final_cta" className="btn-ghost-light w-full px-7 sm:w-auto">
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
