import Image from "next/image";

import { facilities } from "@/config/content";
import { school } from "@/config/school";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Campus() {
  return (
    <section id="campus" aria-labelledby="campus-title" className="section bg-sand/60">
      <div className="container-x">
        <SectionHeading
          id="campus-title"
          eyebrow="Campus & facilities"
          title="Room to learn, room to play"
          intro={`Our Ramgarh branch spans ${school.campus.areaSqM.toLocaleString("en-IN")} sq m, with ${school.campus.classrooms} classrooms, ${school.campus.labs} laboratories including a computer lab, and open fields for sport.`}
        />
        <ul className="reveal swipe mt-10 gap-4 sm:mt-14 sm:grid sm:auto-rows-[15rem] sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-3">
          {facilities.map((f, i) => (
            <li
              key={f.title}
              className={`group relative isolate flex min-h-72 items-end overflow-hidden rounded-2xl bg-navy-900 shadow-soft sm:min-h-0 ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : i === facilities.length - 1 ? "sm:max-lg:col-span-2" : ""
              }`}
            >
              <Image
                src={f.image}
                alt={f.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw"}
                placeholder="blur"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="w-full bg-gradient-to-t from-navy-950 via-navy-950/75 to-transparent p-5 pt-14 text-white">
                <h3 className={`flex items-center gap-2.5 font-sans font-semibold text-white ${i === 0 ? "text-lg sm:text-2xl" : "text-lg"}`}>
                  <Icon name={f.icon} className="h-5 w-5 shrink-0 text-gold-300" />
                  {f.title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/85">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Campus figures are for the Ramgarh branch, from the school&apos;s CBSE public disclosure. For facilities at
          Vijaypur, transport and other services, please ask the admission office.
        </p>
      </div>
    </section>
  );
}
