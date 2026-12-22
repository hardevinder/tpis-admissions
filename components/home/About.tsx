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
              {school.name} is a co-educational, English-medium school in Ramgarh, District Samba, affiliated to the
              Central Board of Secondary Education. Founded by S. Bhupinder Singh, a retired Senior Superintendent of
              Police, the school was created to bring quality public-school education to families in the border areas of
              Jammu &amp; Kashmir.
            </p>
            <p>
              Here, strong academics go hand in hand with values, routine and self-belief. Children learn in smart
              classrooms, play on open green fields, and find their voice on stage — guided by teachers who treat parents
              as partners.
            </p>
          </div>
          <dl className="reveal mt-8 grid grid-cols-3 gap-4 border-y border-line py-6">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">Founded</dt>
              <dd className="mt-1 font-display text-2xl text-navy-900 sm:text-3xl">{school.foundedYear}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">CBSE since</dt>
              <dd className="mt-1 font-display text-2xl text-navy-900 sm:text-3xl">{school.affiliation.affiliatedSince}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">Campus</dt>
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
              src={images.morningAssembly}
              alt="Students in their house colours at morning assembly on the TPIS lawn"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <figure className="absolute -bottom-8 left-4 w-[58%] max-w-xs overflow-hidden rounded-2xl border-4 border-ivory shadow-lift sm:left-[-1.5rem]">
            <Image
              src={images.awardCeremony}
              alt="School representative receiving a certificate of recognition"
              sizes="320px"
              placeholder="blur"
              className="aspect-[3/2] object-cover"
            />
          </figure>
        </div>
      </div>

      {/* Legacy timeline */}
      <div className="container-x mt-24">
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
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {legacy.map((item) => (
            <li key={item.year} className="reveal card relative p-6">
              <span className="font-display text-3xl text-saffron-600">{item.year}</span>
              <h4 className="mt-3 font-sans text-base font-semibold text-navy-900">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
