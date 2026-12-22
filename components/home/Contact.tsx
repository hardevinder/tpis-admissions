import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";

import { features, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { landlineHref, mailHref, mapsSearchHref, telHref, whatsappHref } from "@/lib/links";
import { MapEmbed } from "./MapEmbed";

export function Contact() {
  const { address, contact, vijaypurOffice } = school;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-sand/60">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact & location"
            title="Visit us in Ramgarh"
            intro="Parents are welcome to call, message or visit the campus. Our admission office will be glad to show you around."
          />

          <div className="reveal mt-8 grid gap-4 sm:grid-cols-2">
            <TrackedLink href={telHref} event="phone_click" location="contact" className="card flex items-center gap-4 p-5 hover:shadow-lift">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-wider text-muted">Call admissions</span>
                <span className="block font-semibold text-navy-900">{contact.phoneDisplay}</span>
              </span>
            </TrackedLink>
            {features.whatsappButton && (
              <TrackedLink href={whatsappHref} event="whatsapp_click" location="contact" className="card flex items-center gap-4 p-5 hover:shadow-lift">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-leaf-600 text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium uppercase tracking-wider text-muted">WhatsApp</span>
                  <span className="block font-semibold text-navy-900">Chat with us</span>
                </span>
                <span className="sr-only">(opens WhatsApp)</span>
              </TrackedLink>
            )}
          </div>

          <address className="reveal mt-8 grid gap-6 not-italic">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-base font-semibold text-navy-900">Ramgarh Campus</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">
                  {address.street}, {address.locality}, District {address.district}, {address.region} – {address.postalCode}
                </p>
                <p className="mt-1 text-[0.95rem] text-muted">
                  Landline:{" "}
                  <a href={landlineHref} className="link-underline text-navy-900">
                    {contact.landlineDisplay}
                  </a>
                </p>
                <a
                  href={mapsSearchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-base font-semibold text-navy-900">{vijaypurOffice.label}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{vijaypurOffice.address}</p>
                <p className="mt-1 text-[0.95rem] text-muted">
                  Phone:{" "}
                  <a href={`tel:${vijaypurOffice.phone}`} className="link-underline text-navy-900">
                    {vijaypurOffice.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-base font-semibold text-navy-900">Email</h3>
                <a href={mailHref} className="link-underline mt-1 inline-block break-all text-[0.95rem] text-navy-900">
                  {contact.email}
                </a>
              </div>
            </div>
            {features.showOfficeHours && (
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-base font-semibold text-navy-900">Office hours</h3>
                  <p className="mt-1 text-[0.95rem] text-muted">{contact.officeHours}</p>
                </div>
              </div>
            )}
          </address>
        </div>

        <div className="reveal">
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}
