import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import logo from "@/public/images/brand/tpis-logo.webp";
import { navLinks } from "@/config/content";
import { admissionSession, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { ENQUIRY_PATH, mailHref, telHref } from "@/lib/links";

const socials = [
  { href: school.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: school.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: school.social.youtube, label: "YouTube", Icon: YoutubeIcon },
  { href: school.social.x, label: "X (Twitter)", Icon: XIcon },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 pb-28 text-white/75 md:pb-0">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image src={logo} alt="" width={56} height={56} className="h-14 w-14" />
            <span className="font-display text-xl leading-tight text-white">
              The Pathseekers
              <br />
              International School
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            A CBSE-affiliated, English-medium, co-educational school with branches at Ramgarh and Vijaypur, District Samba.
            <span className="mt-2 block italic text-gold-300">“{school.motto}”</span>
          </p>
          <ul className="mt-6 flex gap-3" aria-label="School social media">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-gold-400 hover:text-gold-300"
                >
                  <Icon className="h-[18px] w-[18px]" />
                  <span className="sr-only">{label} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white">Explore</h2>
          <ul className="mt-5 grid gap-1 text-sm [&_a]:inline-block [&_a]:py-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white">Admissions</h2>
          <ul className="mt-5 grid gap-1 text-sm [&_a]:inline-block [&_a]:py-1">
            <li>
              <TrackedLink href={ENQUIRY_PATH} event="admission_cta_click" location="footer" className="hover:text-white">
                Admission Enquiry {admissionSession.label}
              </TrackedLink>
            </li>
            <li>
              <Link href="/#process" className="hover:text-white">
                Admission Process
              </Link>
            </li>
            <li>
              <Link href="/#documents" className="hover:text-white">
                Documents Required
              </Link>
            </li>
            <li>
              <a href={school.urls.publicDisclosure} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                CBSE Public Disclosure<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <TrackedLink
                href={school.urls.officialWebsite}
                event="official_website_click"
                location="footer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                Official Website <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </TrackedLink>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy Notice
              </Link>
            </li>
          </ul>
        </div>

        <address className="not-italic">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white">Contact</h2>
          <ul className="mt-5 grid gap-4 text-sm">
            {school.branches.map((branch) => (
              <li key={branch.key} className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-white">{branch.name}</span>
                  {branch.address}
                  <br />
                  <a href={`tel:${branch.phone}`} className="inline-block py-1 hover:text-white">
                    {branch.phoneDisplay}
                  </a>
                </span>
              </li>
            ))}
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              <span>
                <TrackedLink href={telHref} event="phone_click" location="footer" className="inline-block py-1 hover:text-white">
                  {school.contact.phoneDisplay}
                </TrackedLink>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              <a href={mailHref} className="inline-block break-all py-1 hover:text-white">
                {school.contact.email}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {school.name}. All rights reserved.
          </p>
          <p>
            Admissions Technology Powered by{" "}
            <a
              href="https://www.edubridgeerp.in/"
              target="_blank"
              rel="noopener"
              className="text-white/80 underline underline-offset-4 hover:text-white"
            >
              EduBridge ERP
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
