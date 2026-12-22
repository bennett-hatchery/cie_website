import React, { useEffect, useState } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  Globe,
  Lock,
  MapPin,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  FundingOpportunity,
  JobOpening,
  getJobLogo,
  getJobPositions,
  isOpportunityActive,
  sanitizeExternalUrl,
} from "@/lib/opportunityUtils";

type DetailPayload =
  | { kind: "job"; item: JobOpening }
  | { kind: "funding"; item: FundingOpportunity }
  | null;

interface OpportunityDetailModalProps {
  detail: DetailPayload;
  onClose: () => void;
}

export default function OpportunityDetailModal({
  detail,
  onClose,
}: OpportunityDetailModalProps) {
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [detail]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && detail) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [detail, onClose]);

  useEffect(() => {
    if (detail) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [detail]);

  if (!detail) return null;

  const isJob = detail.kind === "job";
  const deadline = detail.item.deadline;
  const isExpired = isJob && detail.item.deadline_at
    ? Date.parse(detail.item.deadline_at) <= Date.now()
    : !isOpportunityActive(deadline);
  const logoSrc = isJob ? getJobLogo(detail.item) : null;
  const positions = isJob ? getJobPositions(detail.item) : [];
  const applyHref = sanitizeExternalUrl(isJob ? detail.item.apply_link : detail.item.link);
  const websiteHref = isJob ? sanitizeExternalUrl(detail.item.website_url) : null;
  const openingsCount = isJob ? detail.item.openings_count : null;
  const badgeText = isJob
    ? detail.item.badge ||
      (detail.item.type === "internal" ? "Hatchery Startup" : "Partner Internship")
    : detail.item.category;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/95 gap-2">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="inline-flex px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wide bg-blue-50 text-[#003087] dark:bg-blue-950/50 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40">
              {badgeText}
            </span>
            {deadline && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold border ${
                  isExpired
                    ? "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                    : "bg-red-50 text-[#C41230] dark:bg-red-950/40 dark:text-red-300 border-red-100 dark:border-red-900/30"
                }`}
              >
                <Calendar size={12} className="shrink-0" />
                <span>{isExpired ? `Closed (${deadline})` : deadline}</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 custom-scrollbar">
          {isJob && (detail.item.company || logoSrc) && (
            <div className="flex items-center gap-3">
              {logoSrc && !logoError ? (
                <div className="h-11 px-3 py-1.5 rounded-xl bg-white border border-zinc-200 shadow-2xs flex items-center justify-center shrink-0">
                  <img
                    src={logoSrc}
                    alt={detail.item.company || detail.item.title}
                    onError={() => setLogoError(true)}
                    className="h-7 w-auto object-contain"
                  />
                </div>
              ) : (
                <div className="h-11 w-11 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shrink-0">
                  <Building2 size={18} className="text-[#003087] dark:text-blue-400" />
                </div>
              )}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {detail.item.company && (
                    <p className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                      <Building2 size={14} className="text-[#003087] dark:text-blue-400" />
                      <span>{detail.item.company}</span>
                    </p>
                  )}
                  {detail.item.sector && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/70 dark:border-zinc-700/70">
                      {detail.item.sector}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {detail.item.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {detail.item.location}
                    </span>
                  )}
                  {detail.item.duration && (
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} /> {detail.item.duration}
                    </span>
                  )}
                  {websiteHref && (
                    <a
                      href={websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#003087] dark:text-blue-400 hover:underline"
                    >
                      <Globe size={12} /> Website
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          <h2 className="font-serif font-black text-xl sm:text-2xl text-zinc-950 dark:text-white leading-tight">
            {isJob ? detail.item.title : detail.item.name}
          </h2>

          {/* Metric Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-red-50/70 via-blue-50/50 to-zinc-50 dark:from-red-950/30 dark:via-blue-950/20 dark:to-zinc-900 border border-red-100 dark:border-red-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block">
                {isJob ? "Compensation & Stipend" : "Capital Grant Tranche"}
              </span>
              <span className="font-serif font-black text-lg sm:text-xl text-[#C41230] dark:text-red-400 block mt-0.5">
                {isJob
                  ? detail.item.stipend || "Paid Opportunity"
                  : detail.item.amount}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              {typeof openingsCount === "number" && openingsCount > 0 && (
                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block">
                    Openings
                  </span>
                  <span className="font-sans font-bold text-sm text-zinc-900 dark:text-zinc-100 inline-flex items-center gap-1 mt-0.5">
                    <Users size={13} className="text-[#003087] dark:text-blue-400" />
                    {openingsCount} {openingsCount === 1 ? "Seat" : "Seats"}
                  </span>
                </div>
              )}
              {deadline && (
                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block">
                    Application Status
                  </span>
                  <span className="font-sans font-bold text-sm text-zinc-900 dark:text-zinc-100 block mt-0.5">
                    {deadline}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Available Positions */}
          {positions.length > 0 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2 flex items-center gap-1.5">
                <Briefcase size={13} className="text-[#003087] dark:text-blue-400" />
                <span>Available Positions</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {positions.map((pos) => (
                  <span
                    key={pos}
                    className="px-3 py-1 rounded-lg text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-[#003087] dark:text-blue-300 border border-blue-100 dark:border-blue-900/30"
                  >
                    {pos}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          {detail.item.description && (
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">
                Overview
              </h4>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-light whitespace-pre-line">
                {detail.item.description}
              </p>
            </div>
          )}

          {/* Eligibility for Internal Grants */}
          {!isJob && detail.item.eligibility && (
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850/80 border border-zinc-200/80 dark:border-zinc-800">
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1 flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-[#003087] dark:text-blue-400" />
                <span>Eligibility Criteria</span>
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {detail.item.eligibility}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/95 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            Close
          </button>

          {isExpired ? (
            <span className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 cursor-not-allowed">
              <Lock size={12} />
              <span>Applications Closed</span>
            </span>
          ) : applyHref ? (
            <a
              href={applyHref}
              target={applyHref.startsWith("http") ? "_blank" : undefined}
              rel={applyHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-all shadow-md"
            >
              <span>{isJob ? "Apply Now" : "Apply For Grant"}</span>
              <ExternalLink size={13} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
