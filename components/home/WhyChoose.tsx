import { ArrowRight } from "lucide-react";

import { whyChoose } from "@/config/content";
import { admissionSession } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ENQUIRY_PATH } from "@/lib/links";

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="section bg-sand/60">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          eyebrow="Why choose us"
          title="Why families choose The Pathseekers"
          intro="What parents can expect for their child, every day."
          align="center"
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item) => (
            <li key={item.title} className="reveal card flex flex-col p-6 transition-shadow hover:shadow-lift sm:p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-saffron-100 text-saffron-700">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-sans text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
          <li className="reveal flex flex-col justify-between rounded-2xl bg-saffron-700 p-6 text-white sm:p-7">
            <p className="font-display text-2xl leading-snug">Ready to see it for yourself?</p>
            <TrackedLink
              href={ENQUIRY_PATH}
              event="admission_cta_click"
              location="why_choose"
              className="mt-6 inline-flex items-center gap-2 font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white"
            >
              Start your {admissionSession.label} enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
