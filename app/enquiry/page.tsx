import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Phone, ShieldCheck } from "lucide-react";

import { images } from "@/config/content";
import { admissionSession, enquiryClassRange, school } from "@/config/school";
import { EnquiryForm } from "@/components/admissions/EnquiryForm";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/structured-data";
import { telHref, whatsappHref } from "@/lib/links";

const session = admissionSession.label;

export const metadata: Metadata = {
  title: `Admission Enquiry Form ${session}`,
  description: `Submit an online admission enquiry for ${enquiryClassRange} at the Ramgarh or Vijaypur branch of ${school.name} for the ${session} session. The admission office will call you back.`,
  alternates: { canonical: "/enquiry" },
  openGraph: {
    url: "/enquiry",
    title: `Admission Enquiry ${session} — ${school.name}`,
    description: `Enquire online for ${enquiryClassRange} for the ${session} session. Takes about two minutes.`,
  },
  twitter: {
    title: `Admission Enquiry ${session} — ${school.name}`,
    description: `Enquire online for ${enquiryClassRange} for the ${session} session.`,
  },
};

export default function EnquiryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: "Admissions", path: "/" },
              { name: `Admission Enquiry ${session}`, path: "/enquiry" },
            ]),
          ),
        }}
      />

      <section className="relative overflow-hidden bg-navy-950 pb-28 pt-10 text-white sm:pb-32 sm:pt-14">
        <Image src={images.courtyard} alt="" fill priority sizes="100vw" placeholder="blur" className="-z-0 object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 to-navy-950" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-white">
                Admission Enquiry
              </li>
            </ol>
          </nav>
          <p className="eyebrow eyebrow-light mt-8">Admissions Open {session}</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight text-white sm:text-5xl">Admission Enquiry Form</h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Choose a branch, tell us a little about your child and how to reach you. It takes about two minutes, and our admission office
            will call you back to guide you through the next steps for {enquiryClassRange}.
          </p>
        </div>
      </section>

      <div className="container-x relative -mt-20 pb-20 sm:-mt-24 lg:pb-28">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="rounded-[1.75rem] bg-white p-5 shadow-lift ring-1 ring-line sm:p-8 lg:p-10">
            <EnquiryForm />
          </div>

          <aside aria-label="Admission help" className="space-y-5 lg:sticky lg:top-24">
            <div className="card p-6">
              <h2 className="font-sans text-base font-semibold text-navy-900">After you submit</h2>
              <ol className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-600" aria-hidden="true" />
                  The admission office calls you back with fee and seat information.
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron-600" aria-hidden="true" />
                  You plan a campus visit and collect the admission form.
                </li>
                <li className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-saffron-600" aria-hidden="true" />
                  Your details are used only for admission communication.
                </li>
              </ol>
            </div>

            <div className="overflow-hidden rounded-2xl bg-navy-900 text-white">
              <div className="relative aspect-[16/9]">
                <Image
                  src={images.mainBuilding}
                  alt="The Pathseekers International School building at the Ramgarh branch"
                  fill
                  sizes="360px"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="font-sans text-base font-semibold text-white">Prefer to talk?</h2>
                <p className="mt-1 text-sm text-white/70">Call or WhatsApp the admission office.</p>
                <div className="mt-4 grid gap-2">
                  <TrackedLink href={telHref} event="phone_click" location="enquiry_aside" className="btn-primary min-h-11 py-2 text-sm">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {school.contact.phoneDisplay}
                  </TrackedLink>
                  <TrackedLink href={whatsappHref} event="whatsapp_click" location="enquiry_aside" className="btn-ghost-light min-h-11 py-2 text-sm">
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp us
                  </TrackedLink>
                </div>
              </div>
            </div>

            <p className="px-1 text-xs leading-relaxed text-muted">
              Submitting an enquiry does not confirm admission. Admission is subject to the school&apos;s process,
              document verification and seat availability. Read our{" "}
              <Link href="/privacy" className="link-underline">
                privacy notice
              </Link>
              .
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
