import { ArrowRight, CalendarCheck, ClipboardList, FileText, Info, PhoneCall, Plus } from "lucide-react";

import { admissionSteps, documents } from "@/config/content";
import { admissionSession, ageCriteria, enquiryClassRange, school } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ENQUIRY_PATH, telHref } from "@/lib/links";

export function Admissions() {
  const session = admissionSession.label;
  return (
    <>
      {/* M. Admissions overview */}
      <section id="admissions" aria-labelledby="admissions-title" className="section relative overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]"
        />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="admissions-title"
              tone="dark"
              eyebrow={`Admissions ${session}`}
              title={
                <>
                  Admissions are open for <span className="text-gold-300">{session}</span>
                </>
              }
              intro={`We welcome enquiries for ${enquiryClassRange} for the academic session ${admissionSession.longLabel}. Share a few details online and our admission office will guide you through every step.`}
            />
            <ul className="reveal mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { Icon: PhoneCall, t: "A personal call-back", d: "Our admission team contacts you to answer your questions." },
                { Icon: FileText, t: "Fee & seat information", d: "Get the fee structure and seat availability for your child's class." },
                { Icon: CalendarCheck, t: "Plan a campus visit", d: "See classrooms, fields and facilities in person." },
                { Icon: ClipboardList, t: "Clear next steps", d: "Know exactly which test, interaction and documents apply." },
              ].map(({ Icon, t, d }) => (
                <li key={t} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-white">{t}</span>
                    <span className="mt-0.5 block text-sm text-white/70">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
              <TrackedLink href={ENQUIRY_PATH} event="admission_cta_click" location="admissions" className="btn-primary px-7">
                Apply for Admission {session}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
              <TrackedLink href={telHref} event="phone_click" location="admissions" className="btn-ghost-light px-7">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Call {school.contact.phoneDisplay}
              </TrackedLink>
            </div>
          </div>

          <div className="reveal rounded-2xl bg-white p-6 text-ink sm:p-8">
            <h3 className="text-2xl">Minimum age for admission</h3>
            <p className="mt-2 text-sm text-muted">As published by the school.</p>
            <table className="mt-5 w-full text-left text-[0.95rem]">
              <caption className="sr-only">Minimum age by class</caption>
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
                  <th scope="col" className="py-2 font-semibold">
                    Class
                  </th>
                  <th scope="col" className="py-2 text-right font-semibold">
                    Minimum age
                  </th>
                </tr>
              </thead>
              <tbody>
                {ageCriteria.map((row) => (
                  <tr key={row.level} className="border-b border-line/70 last:border-0">
                    <th scope="row" className="py-2 font-medium text-navy-900">
                      {row.level}
                    </th>
                    <td className="py-2 text-right tabular-nums text-muted">{row.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 flex gap-2 rounded-lg bg-royal-50 p-3 text-xs leading-relaxed text-navy-800">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              The admission office will confirm the age reference date and the criteria for Pre-Nursery and LKG.
            </p>
          </div>
        </div>
      </section>

      {/* N. Admission process */}
      <section id="process" aria-labelledby="process-title" className="section">
        <div className="container-x">
          <SectionHeading
            id="process-title"
            eyebrow="Admission process"
            title="Five simple steps to joining TPIS"
            intro="Based on the admission information published by the school. The admission office will share dates and details for your child's class."
            align="center"
          />
          <ol className="mt-14 grid gap-5 md:grid-cols-5">
            {admissionSteps.map((s, i) => (
              <li key={s.title} className="reveal relative">
                {i < admissionSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-6 top-14 h-[calc(100%-2rem)] w-px bg-line md:left-[3.25rem] md:top-6 md:h-px md:w-[calc(100%-1.5rem)]"
                  />
                )}
                <div className="relative flex gap-4 md:flex-col">
                  <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-lg text-white ring-8 ring-ivory">
                    {i + 1}
                  </span>
                  <div className="pb-4 md:pb-0">
                    <h3 className="font-sans text-base font-semibold text-navy-900">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">
            Submitting an enquiry does not confirm admission. Admission is subject to the school&apos;s process, document
            verification and seat availability.
          </p>
        </div>
      </section>

      {/* O. Documents required */}
      <section id="documents" aria-labelledby="documents-title" className="section bg-sand/60">
        <div className="container-x">
          <SectionHeading
            id="documents-title"
            eyebrow="Documents required"
            title="Keep these documents ready"
            intro="As listed in the school's admission instructions. Open the list for your child's class."
          />
          <div className="mt-12 grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
            {[documents.earlyYears, documents.classOneOnwards].map((group) => (
              <details key={group.title} className="reveal card group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-6 sm:px-8">
                  <h3 className="text-2xl">
                    {group.title}
                    <span className="mt-1 block font-sans text-sm text-muted">{group.items.length} documents</span>
                  </h3>
                  <Plus
                    className="h-6 w-6 shrink-0 text-saffron-600 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <ul className="grid gap-2.5 px-6 pb-6 sm:px-8 sm:pb-8">
                  {group.items.map((d) => (
                    <li key={d} className="flex gap-3 text-[0.95rem] text-ink">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" />
                      {d}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="reveal mt-6 flex gap-2 text-sm leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" />
            {documents.note}
          </p>
        </div>
      </section>
    </>
  );
}
