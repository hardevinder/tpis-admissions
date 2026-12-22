"use client";

import { usePathname } from "next/navigation";
import { FileText, Phone } from "lucide-react";

import { features } from "@/config/school";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { ENQUIRY_PATH, telHref, whatsappHref } from "@/lib/links";

/** Sticky bottom bar for phones: Call · WhatsApp · Apply. */
export function MobileActionBar() {
  const pathname = usePathname();
  if (!features.mobileActionBar) return null;
  const onEnquiry = pathname === ENQUIRY_PATH;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-3 pt-2 shadow-[0_-8px_24px_-12px_rgb(10_31_68/0.25)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <nav aria-label="Quick admission actions" className="mx-auto flex max-w-md items-stretch gap-2">
        <TrackedLink
          href={telHref}
          event="phone_click"
          location="mobile_bar"
          className="flex min-h-12 flex-1 flex-col items-center justify-center rounded-xl text-[0.72rem] font-semibold text-navy-900 hover:bg-sand"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call
        </TrackedLink>
        {features.whatsappButton && (
          <TrackedLink
            href={whatsappHref}
            event="whatsapp_click"
            location="mobile_bar"
            className="flex min-h-12 flex-1 flex-col items-center justify-center rounded-xl text-[0.72rem] font-semibold text-leaf-700 hover:bg-leaf-100"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </TrackedLink>
        )}
        {!onEnquiry && (
          <TrackedLink
            href={ENQUIRY_PATH}
            event="admission_cta_click"
            location="mobile_bar"
            className="btn-primary min-h-12 flex-[1.6] px-3 text-sm"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Apply Now
          </TrackedLink>
        )}
      </nav>
    </div>
  );
}
