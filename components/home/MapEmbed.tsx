"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

import { features, school, type SchoolBranch } from "@/config/school";
import { directionsHref, mapsEmbedSrc } from "@/lib/links";

/** Google Maps loads only after the visitor asks for it (no third-party requests by default). */
export function MapEmbed({ branch }: { branch: SchoolBranch }) {
  const [load, setLoad] = useState(!features.clickToLoadMap);

  return (
    <div className="relative aspect-[4/3] min-h-[23rem] w-full overflow-hidden rounded-2xl bg-royal-50 ring-1 ring-line lg:aspect-auto lg:h-full lg:min-h-[320px]">
      {load ? (
        <iframe
          title={`Map showing ${school.name}, ${branch.name}`}
          src={mapsEmbedSrc(branch.address)}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center [background-image:linear-gradient(rgb(43_70_163/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(43_70_163/0.06)_1px,transparent_1px)] [background-size:32px_32px]">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-saffron-600 text-white shadow-lift">
            <MapPin className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="max-w-xs text-sm text-muted">
            <span className="block font-semibold text-navy-900">{branch.name}</span>
            {branch.address}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => setLoad(true)} className="btn-navy min-h-11 px-5 py-2 text-sm">
              Show map<span className="sr-only"> of {branch.name}</span>
            </button>
            <a href={directionsHref(branch.address)} target="_blank" rel="noopener noreferrer" className="btn-outline min-h-11 px-5 py-2 text-sm">
              Get directions<span className="sr-only"> to {branch.name} (opens in a new tab)</span>
            </a>
          </div>
          <p className="text-xs text-muted">Showing the map loads content from Google.</p>
        </div>
      )}
    </div>
  );
}
