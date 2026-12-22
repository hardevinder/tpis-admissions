"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { track, type AnalyticsEvent } from "@/lib/analytics";

type Props = ComponentProps<"a"> & {
  href: string;
  event: AnalyticsEvent;
  location: string;
};

/**
 * Link that records a non-personal analytics event (only if analytics is
 * configured and the visitor consented). Internal links use next/link.
 */
export function TrackedLink({ href, event, location, onClick, children, ...rest }: Props) {
  const handleClick: Props["onClick"] = (e) => {
    track(event, { location });
    onClick?.(e);
  };

  const isExternal = /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        onClick={handleClick}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
