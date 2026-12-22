import React, { useState, useEffect, useMemo } from "react";
import { Link, usePage } from "@inertiajs/react";
import { X, ArrowRight } from "lucide-react";
import {
  ExternalOpportunity,
  JobOpening,
  buildPopupFeedItems,
  getActiveAndSortedJobs,
  getActiveAndSortedOpportunities,
} from "@/lib/opportunityUtils";

const AUTO_CLOSE_DELAY_MS = 30000;

export default function ExternalOpportunitiesPopup() {
  const { url, props } = usePage();
  const [isOpen, setIsOpen] = useState(false);

  const extOppsProp = (props as any)?.extOpps as ExternalOpportunity[] | undefined;
  const jobOpeningsProp = (props as any)?.jobOpenings as JobOpening[] | undefined;

  const activeExternalOpps = useMemo(() => {
    return getActiveAndSortedOpportunities(extOppsProp);
  }, [extOppsProp]);

  const activeJobs = useMemo(() => {
    return getActiveAndSortedJobs(jobOpeningsProp);
  }, [jobOpeningsProp]);

  const allActiveItems = useMemo(() => {
    return buildPopupFeedItems(activeExternalOpps, activeJobs);
  }, [activeExternalOpps, activeJobs]);

  useEffect(() => {
    const pathname = url.split("?")[0].split("#")[0];
    const isHomePage = pathname === "/" || pathname === "";

    if (!isHomePage) {
      setIsOpen(false);
      return;
    }

    if (allActiveItems.length === 0) {
      setIsOpen(false);
      return;
    }

    const isDismissed =
      typeof window !== "undefined" &&
      sessionStorage.getItem("bhf_external_opps_popup_dismissed") === "true";

    if (!isDismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      setIsOpen(false);
    }
  }, [url, allActiveItems.length]);

  useEffect(() => {
    if (!isOpen) return;

    const autoCloseTimer = setTimeout(() => {
      setIsOpen(false);
    }, AUTO_CLOSE_DELAY_MS);

    return () => clearTimeout(autoCloseTimer);
  }, [isOpen]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("bhf_external_opps_popup_dismissed", "true");
    }
  };

  if (!isOpen || allActiveItems.length === 0) {
    return null;
  }

  return (
    <aside
      aria-label="Active Opportunities Notification"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 max-w-[calc(100vw-2rem)] sm:max-w-[390px] w-full transition-all duration-300 animate-in fade-in slide-in-from-bottom-5 pointer-events-auto"
    >
      <div className="relative flex flex-col max-h-[calc(100vh-7.5rem)] sm:max-h-[calc(100vh-9.5rem)] rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl shadow-zinc-950/15 dark:shadow-black/60 overflow-hidden">
        {/* Top Institutional Accent Line */}
        <div className="h-1 shrink-0 bg-gradient-to-r from-[#003087] via-[#C41230] to-[#003087]" />

        {/* Minimalist Header Bar */}
        <div className="shrink-0 flex items-center justify-between px-4 pt-3 pb-2.5 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="w-1 h-3.5 bg-[#C41230] rounded-full shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Official Notice • CIE
            </span>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss notification"
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Card Body */}
        <div className="flex flex-col min-h-0 flex-1 p-3.5 sm:p-4">
          <div className="shrink-0 mb-2.5">
            <h4 className="text-sm font-serif font-bold text-zinc-900 dark:text-white">
              Active Opportunities &amp; Internships
            </h4>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
              Live startup programmes, paid internships, and global immersion calls.
            </p>
          </div>

          <div className="space-y-2 flex-1 min-h-0 max-h-[50vh] overflow-y-auto pr-0.5 custom-scrollbar">
            {allActiveItems.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                className="group block p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/70 dark:hover:bg-zinc-800 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {item.logo && (
                      <span className="inline-flex items-center justify-center bg-white rounded px-1 py-0.5 border border-zinc-200 shrink-0">
                        <img
                          src={item.logo}
                          alt={item.title}
                          className="h-3.5 w-auto object-contain"
                        />
                      </span>
                    )}
                    <span className="text-[9px] font-extrabold uppercase tracking-wide text-[#003087] dark:text-blue-400 truncate">
                      {item.badge}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-[#C41230] dark:text-red-400 shrink-0">
                    {item.metaRight}
                  </span>
                </div>

                <p className="text-xs font-semibold text-zinc-850 dark:text-zinc-100 group-hover:text-[#003087] dark:group-hover:text-blue-400 transition-colors leading-tight line-clamp-2">
                  {item.title}
                </p>

                {item.description && (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1 leading-snug">
                    {item.description}
                  </p>
                )}
              </Link>
            ))}
          </div>

          {/* Bottom Action Link */}
          <div className="shrink-0 pt-2.5 mt-2.5 border-t border-zinc-100 dark:border-zinc-800">
            <Link
              href="/opportunities"
              className="group flex items-center justify-between text-xs font-bold text-[#003087] dark:text-blue-400 hover:text-[#C41230] dark:hover:text-red-400 transition-colors"
            >
              <span>View All Active Opportunities</span>
              <ArrowRight
                size={13}
                className="transform group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
