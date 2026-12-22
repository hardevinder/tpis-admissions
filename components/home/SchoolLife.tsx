import { school } from "@/config/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { Gallery } from "./Gallery";

export function SchoolLife() {
  return (
    <section id="school-life" aria-labelledby="life-title" className="section">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="life-title"
            eyebrow="School life"
            title="A glimpse of everyday life at TPIS"
            intro="Real moments from our campus — assemblies, classrooms, celebrations, sport and the joyful world of our youngest learners."
          />
          <a
            href={school.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline shrink-0"
          >
            <InstagramIcon className="h-4 w-4" />
            More on Instagram
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <Gallery />
      </div>
    </section>
  );
}
