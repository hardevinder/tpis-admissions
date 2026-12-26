import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { images, whyChoose } from "@/config/content";
import { admissionSession } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ENQUIRY_PATH } from "@/lib/links";

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="section bg-sand/60">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="reveal relative isolate flex min-h-80 items-end overflow-hidden rounded-[2rem] bg-navy-900 shadow-lift max-lg:order-last sm:min-h-[26rem] lg:sticky lg:top-28 lg:h-[34rem] lg:self-start">
          <Image
            src={images.houseDrill}
            alt="Students in red, green and yellow house shirts raising their arms on the school field"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            placeholder="blur"
            className="-z-10 object-cover object-[60%_center]"
          />
          <div className="w-full bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent p-6 pt-28 sm:p-8 sm:pt-32">
            <p className="font-display text-2xl leading-snug text-white sm:text-3xl">Ready to see it for yourself?</p>
            <TrackedLink href={ENQUIRY_PATH} event="admission_cta_click" location="why_choose" className="btn-primary mt-5">
              Start your {admissionSession.label} enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>
        <div>
          <SectionHeading
            id="why-title"
            eyebrow="Why choose us"
            title="Why families choose The Pathseekers"
            intro="What parents can expect for their child, every day."
          />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {whyChoose.map((item) => (
              <li key={item.title} className="flex gap-4 py-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron-100 text-saffron-700">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold sm:text-lg">{item.title}</h3>
                  <p className="mt-0.5 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
