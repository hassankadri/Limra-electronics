"use client";

import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function MobileBookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-neutral/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2 px-4 py-3">
        {siteConfig.phone ? (
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/20 px-5 text-sm font-semibold text-primary"
            aria-label={`Call ${siteConfig.name} at ${siteConfig.phone}`}
          >
            Call us
          </a>
        ) : null}
        <a
          href="#book"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 text-base font-semibold text-white"
          aria-label="Book a repair — go to the booking preview form"
        >
          Book a repair
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
