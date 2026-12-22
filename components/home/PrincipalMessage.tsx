import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";

import { principalMessage } from "@/config/content";
import { school } from "@/config/school";

export function PrincipalMessage() {
  const p = principalMessage;
  return (
    <section aria-labelledby="principal-title" className="section">
      <div className="container-x">
        <div className="reveal grid items-center gap-10 overflow-hidden rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-line sm:p-10 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-16 lg:p-14">
          <figure className="mx-auto w-full max-w-[300px] text-center">
            <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-full ring-8 ring-sand">
              <Image src={p.image} alt={`${p.name}, ${p.title}`} fill sizes="176px" placeholder="blur" className="object-cover" />
            </div>
            <figcaption className="mt-5">
              <span className="block font-display text-xl text-navy-900">{p.name}</span>
              <span className="block text-sm font-medium text-saffron-700">{p.title}</span>
              <span className="mt-1 block text-xs text-muted">{p.qualifications}</span>
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">From the Principal&apos;s desk</p>
            <h2 id="principal-title" className="sr-only">
              Principal&apos;s message
            </h2>
            <blockquote className="mt-5">
              <Quote className="h-10 w-10 text-saffron-300" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl leading-snug text-navy-900 sm:text-3xl lg:text-[2.2rem]">
                {p.pullQuote}
              </p>
            </blockquote>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{p.summary}</p>
            <p className="mt-4 text-base italic leading-relaxed text-navy-900 sm:text-lg">“{p.closing}”</p>
            <a
              href={school.urls.principalPage}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy-900"
            >
              Read the full message <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
