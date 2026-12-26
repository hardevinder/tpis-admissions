import { ArrowRight, Check } from "lucide-react";

import { images } from "@/config/content";
import { features } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ENQUIRY_PATH } from "@/lib/links";
import { SchoolFilm } from "./SchoolFilm";

const SEEN_IN_FILM = ["Classrooms and a science lab", "Outdoor sports courts and lawns", "The stage, reception and activity spaces"];

/** Portrait campus film. Nothing but the poster loads until the visitor presses play. */
export function CampusTour() {
  return (
    <section id="campus-tour" aria-labelledby="tour-title" className="section overflow-hidden bg-navy-950 text-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="tour-title"
            tone="dark"
            eyebrow="Campus tour"
            title="Step inside The Pathseekers"
            intro="Walk through the front doors with our students. In under a minute, see where your child could learn, play and perform."
          />
          <ul className="mt-7 grid gap-3">
            {SEEN_IN_FILM.map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/85">
                <Check className="h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <TrackedLink href={ENQUIRY_PATH} event="admission_cta_click" location="campus_tour" className="btn-primary px-7">
              Start your enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            {features.schoolFilm && (
              <SchoolFilm poster={images.mainBuilding.src} className="btn-ghost-light" />
            )}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[21rem] rounded-[2rem] bg-white/10 p-2.5 shadow-2xl">
          <video
            className="aspect-[9/16] w-full rounded-[1.5rem] bg-black object-cover"
            width={720}
            height={1280}
            src="/videos/tpis-campus-tour.mp4"
            poster={images.campusTourPoster.src}
            controls
            playsInline
            preload="none"
            aria-label="Campus tour of The Pathseekers International School, 41 seconds"
          >
            Your browser cannot play this video.{" "}
            <a href="/videos/tpis-campus-tour.mp4">Download the campus tour</a>.
          </video>
        </div>
      </div>
    </section>
  );
}
