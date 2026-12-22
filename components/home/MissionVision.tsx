import { Compass, Eye } from "lucide-react";

import { mission } from "@/config/content";
import { school } from "@/config/school";

export function MissionVision() {
  return (
    <section aria-labelledby="mission-title" className="section relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[20rem] w-[20rem] rounded-full border border-white/5"
      />
      <div className="container-x relative">
        <p className="eyebrow eyebrow-light">Mission &amp; Vision</p>
        <h2 id="mission-title" className="reveal mt-4 max-w-3xl text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
          {mission.heading.charAt(0).toUpperCase() + mission.heading.slice(1)}
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="reveal rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-9">
            <Compass className="h-8 w-8 text-gold-300" aria-hidden="true" />
            <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">Our Mission</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{mission.mission}</p>
          </article>
          <article className="reveal rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-9">
            <Eye className="h-8 w-8 text-gold-300" aria-hidden="true" />
            <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">Our Vision</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{mission.vision}</p>
          </article>
        </div>
        <p className="reveal mt-12 text-center font-display text-2xl italic text-white/90 sm:text-3xl">
          “{school.motto}”
          <span className="mt-2 block font-sans text-xs font-medium not-italic uppercase tracking-[0.2em] text-white/50">
            The school motto
          </span>
        </p>
      </div>
    </section>
  );
}
