import { Award, BookOpen, GraduationCap, Languages } from "lucide-react";

import { features, school } from "@/config/school";

/** Verified facts only — sourced from the school's CBSE public disclosure and website. */
export function TrustBar() {
  const results = school.classXResults;
  const items = [
    {
      Icon: Award,
      title: "CBSE Affiliated",
      text: `Affiliation No. ${school.affiliation.affiliationNumber}`,
    },
    features.showClassXResults && results.length
      ? {
          Icon: GraduationCap,
          title: "100% Class X Results",
          text: `${results[0].year} to ${results[results.length - 1].year}`,
        }
      : null,
    { Icon: Languages, title: "English Medium", text: "Equal emphasis on Hindi" },
    { Icon: BookOpen, title: "Pre-Nursery to Class 9", text: "Enquiries open online" },
  ].filter(Boolean) as { Icon: typeof Award; title: string; text: string }[];

  return (
    <section aria-label="School at a glance" className="relative z-10 -mt-10 sm:-mt-12">
      <div className="container-x">
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-white shadow-lift lg:grid-cols-4">
          {items.map(({ Icon, title, text }, i) => (
            <li
              key={title}
              className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-4 sm:p-6 ${
                i % 2 === 1 ? "border-l border-line" : ""
              } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-navy-900">{title}</span>
                <span className="block text-sm text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
        {features.showClassXResults && (
          <p className="mt-3 text-center text-xs text-muted">
            Results and affiliation as published in the school&apos;s{" "}
            <a href={school.urls.publicDisclosure} target="_blank" rel="noopener noreferrer" className="link-underline">
              CBSE public disclosure<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
