import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { images, legacy } from "@/config/content";
import { school } from "@/config/school";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About the school"
            title={
              <>
                A school built on discipline, care and <em className="font-normal text-royal-600">purpose</em>
              </>
            }
          />
          <div className="reveal mt-6 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              {school.name} is a co-educational, CBSE-affiliated, English-medium school with branches at Ramgarh and
              Vijaypur. It was founded by S. Bhupinder Singh, a retired Senior Superintendent of Police, to bring
              quality public-school education to families in the border areas of Jammu &amp; Kashmir.
            </p>
            <p>
              Here, strong academics go hand in hand with values, routine and self-belief, guided by teachers who treat
              parents as partners.
            </p>
          </div>
          <dl className="reveal mt-8 grid grid-cols-3 items-end gap-4 border-y border-line py-6">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">Founded</dt>
              <dd className="mt-1 font-display text-2xl text-navy-900 sm:text-3xl">{school.foundedYear}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">CBSE since</dt>
              <dd className="mt-1 font-display text-2xl text-navy-900 sm:text-3xl">{school.affiliation.affiliatedSince}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">Ramgarh branch</dt>
              <dd className="mt-1 font-display text-2xl text-navy-900 sm:text-3xl">
                {Math.round(school.campus.areaSqM).toLocaleString("en-IN")}
                <span className="ml-1 font-sans text-sm text-muted">sq m</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="reveal relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-lift">
            <Image
              src={images.earlyYearsSteps}
              alt="Young learners in house colours holding certificates on the steps of the Ramgarh branch"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Legacy timeline */}
      <div className="container-x mt-14 lg:mt-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h3 className="reveal text-2xl sm:text-3xl">Our journey so far</h3>
          <a
            href={school.urls.historyPage}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1 text-sm font-medium text-navy-900"
          >
            Read the school&apos;s history <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <ol className="reveal swipe mt-8 gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {legacy.map((item) => (
            <li key={item.year} className="card relative overflow-hidden border-t-4 border-t-saffron-500 p-5 sm:p-6">
              <span className="font-display text-2xl sm:text-3xl text-saffron-600">{item.year}</span>
              <h4 className="mt-1 font-sans text-base sm:mt-3 font-semibold text-navy-900">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
