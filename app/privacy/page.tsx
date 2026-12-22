import type { Metadata } from "next";
import Link from "next/link";

import { school } from "@/config/school";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/structured-data";
import { mailHref, telHref } from "@/lib/links";

export const metadata: Metadata = {
  title: "Privacy Notice for Admission Enquiries",
  description: `How ${school.name} collects and uses the information parents share through the online admission enquiry form.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: "Admissions", path: "/" },
              { name: "Privacy Notice", path: "/privacy" },
            ]),
          ),
        }}
      />
      <article className="container-x max-w-3xl py-16 sm:py-24">
        <p className="eyebrow">Privacy</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Privacy notice for admission enquiries</h1>
        <p className="mt-4 text-sm text-muted">This notice applies to the admission enquiry form on this website.</p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-ink [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          <section>
            <h2>Who we are</h2>
            <p>
              {school.name} (“the school”), {school.address.locality}, District {school.address.district},{" "}
              {school.address.region}. The school decides how enquiry information is used. The enquiry system is provided
              to the school by EduBridge ERP, which stores the information on the school&apos;s behalf.
            </p>
          </section>

          <section>
            <h2>What we collect</h2>
            <p>Only what you choose to enter in the enquiry form:</p>
            <ul>
              <li>Required: the student&apos;s name, the class you are enquiring about and a mobile number.</li>
              <li>
                Optional: date of birth, gender, current or previous school, parents&apos; names, email address,
                address and any notes you add.
              </li>
            </ul>
          </section>

          <section>
            <h2>Why we use it</h2>
            <ul>
              <li>To contact you about your admission enquiry and answer your questions.</li>
              <li>To share information about fees, seat availability, campus visits and the admission process.</li>
              <li>To manage the admission process if you decide to proceed.</li>
            </ul>
            <p>We do not sell your information or use it for unrelated marketing.</p>
          </section>

          <section>
            <h2>Analytics and cookies</h2>
            <p>
              If the school turns on website analytics, you will be asked for permission first. Analytics tools only
              receive general information such as which buttons were clicked. They never receive the details you type
              into the enquiry form. The map on the homepage loads from Google only if you choose to show it.
            </p>
          </section>

          <section>
            <h2>How long we keep it</h2>
            <p>
              Enquiry information is kept only for as long as it is needed for the admission process and the
              school&apos;s record-keeping, in line with school policy.
            </p>
          </section>

          <section>
            <h2>Your choices</h2>
            <p>
              You can ask the school to see, correct or delete the information you submitted, or to stop contacting you,
              by calling{" "}
              <a href={telHref} className="link-underline">
                {school.contact.phoneDisplay}
              </a>{" "}
              or emailing{" "}
              <a href={mailHref} className="link-underline break-all">
                {school.contact.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2>Children&apos;s information</h2>
            <p>
              The enquiry form is meant to be filled in by a parent or legal guardian. Please do not include sensitive
              details, such as medical information, in the notes field.
            </p>
          </section>
        </div>

        <p className="mt-12">
          <Link href="/enquiry" className="btn-primary">
            Back to the enquiry form
          </Link>
        </p>
      </article>
    </>
  );
}
