import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import {
  ArrowRight,
  Building2,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Lock,
} from "lucide-react";
import { sanitizeExternalUrl } from "@/lib/opportunityUtils";

export interface OpportunityAttachment {
  label: string;
  kind: "pdf" | "flyer";
  href?: string;
  onClick?: () => void;
}

export interface OpportunityCardProps {
  badge: string;
  badgeVariant?: "blue" | "red" | "emerald";
  deadline?: string | null;
  isExpired?: boolean;
  logoSrc?: string | null;
  companyName?: string | null;
  subMeta?: string | null;
  title: string;
  description?: string | null;
  tags?: string[];
  attachment?: OpportunityAttachment | null;
  metricLabel: string;
  metricValue: string;
  applyHref?: string | null;
  applyLabel?: string;
  onDetails?: () => void;
  className?: string;
  size?: "default" | "lg";
}

const BADGE_CLASSES = {
  blue: "bg-blue-50 text-[#003087] dark:bg-blue-950/50 dark:text-blue-300 border-blue-100 dark:border-blue-900/40",
  red: "bg-red-50 text-[#C41230] dark:bg-red-950/40 dark:text-red-300 border-red-100 dark:border-red-900/30",
  emerald:
    "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-900/40",
};

export default function OpportunityCard({
  badge,
  badgeVariant = "blue",
  deadline,
  isExpired = false,
  logoSrc,
  companyName,
  subMeta,
  title,
  description,
  tags = [],
  attachment,
  metricLabel,
  metricValue,
  applyHref,
  applyLabel = "Apply",
  onDetails,
  className = "",
  size = "default",
}: OpportunityCardProps) {
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [logoSrc]);

  const isLg = size === "lg";
  const safeApplyHref = sanitizeExternalUrl(applyHref);
  const isInternalRoute = Boolean(safeApplyHref && safeApplyHref.startsWith("/"));

  return (
    <article
      className={`group relative bg-white dark:bg-zinc-900 border rounded-2xl ${
        isLg ? "p-5 sm:p-6 lg:p-7" : "p-4 sm:p-5"
      } flex flex-col justify-between transition-all duration-300 ${
        isExpired
          ? "border-zinc-200/80 dark:border-zinc-800/80 opacity-90 hover:opacity-100 hover:border-zinc-300 dark:hover:border-zinc-700"
          : "border-zinc-200/90 dark:border-zinc-800 hover:border-[#003087] dark:hover:border-blue-500 hover:shadow-lg hover:shadow-blue-950/5 dark:hover:shadow-blue-950/20"
      } ${className}`.trim()}
    >
      <div>
        {/* Row 1: Category/Type Pill + Deadline/Status */}
        <div className={`flex items-center justify-between gap-2 ${isLg ? "mb-4" : "mb-3"}`}>
          <span
            className={`inline-flex rounded-full font-extrabold uppercase tracking-wide border truncate max-w-[58%] ${
              isLg ? "px-3 py-1 text-[11px]" : "px-2.5 py-0.5 text-[10px]"
            } ${
              isExpired
                ? "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                : BADGE_CLASSES[badgeVariant]
            }`}
          >
            {badge}
          </span>

          {deadline && (
            <span
              className={`inline-flex items-center gap-1 font-bold shrink-0 ${
                isLg ? "text-xs" : "text-[10px] sm:text-[11px]"
              } ${
                isExpired
                  ? "text-zinc-500 dark:text-zinc-400"
                  : "text-[#C41230] dark:text-red-400"
              }`}
            >
              <Calendar size={isLg ? 13 : 11} className="shrink-0" />
              <span className="truncate max-w-[160px]">
                {isExpired ? `Ended ${deadline}` : deadline}
              </span>
            </span>
          )}
        </div>

        {/* Optional Brand Identity Row (Logo + Company Name) */}
        {(logoSrc || companyName || subMeta) && (
          <div className={`flex items-center justify-between gap-2.5 ${isLg ? "mb-3.5" : "mb-2.5"}`}>
            <div className="flex items-center gap-2.5 min-w-0">
              {logoSrc && !logoError ? (
                <div
                  className={`${
                    isLg ? "h-10 px-2.5 py-1.5" : "h-8 px-2 py-1"
                  } rounded-lg bg-white border border-zinc-200/90 shadow-2xs flex items-center justify-center shrink-0`}
                >
                  <img
                    src={logoSrc}
                    alt={companyName || title}
                    loading="lazy"
                    onError={() => setLogoError(true)}
                    className={`${
                      isLg ? "h-6 max-w-[104px]" : "h-5 max-w-[84px]"
                    } w-auto object-contain`}
                  />
                </div>
              ) : companyName ? (
                <div
                  className={`${
                    isLg ? "h-10 w-10" : "h-8 w-8"
                  } rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-700 flex items-center justify-center shrink-0`}
                >
                  <Building2 size={isLg ? 17 : 14} className="text-[#003087] dark:text-blue-400" />
                </div>
              ) : null}
              {companyName && (
                <span
                  className={`${
                    isLg ? "text-sm" : "text-xs"
                  } font-bold text-zinc-800 dark:text-zinc-200 truncate`}
                >
                  {companyName}
                </span>
              )}
            </div>
            {subMeta && (
              <span
                className={`${
                  isLg ? "text-xs" : "text-[10px]"
                } font-medium text-zinc-500 dark:text-zinc-400 truncate shrink-0`}
              >
                {subMeta}
              </span>
            )}
          </div>
        )}

        {/* Title */}
        <h3
          className={`font-serif font-bold leading-snug line-clamp-2 transition-colors ${
            isLg ? "text-lg sm:text-xl mb-2" : "text-[15px] sm:text-base mb-1.5"
          } ${
            isExpired
              ? "text-zinc-700 dark:text-zinc-200"
              : "text-zinc-900 dark:text-white group-hover:text-[#003087] dark:group-hover:text-blue-400"
          }`}
        >
          {title}
        </h3>

        {/* Description Preview */}
        {description && (
          <p
            className={`text-zinc-600 dark:text-zinc-400 font-light leading-relaxed ${
              isLg ? "text-xs sm:text-sm line-clamp-3 mb-4" : "text-xs line-clamp-2 mb-3"
            }`}
          >
            {description}
          </p>
        )}

        {/* Feature / Role Tags & Attachment Pill */}
        {(tags.length > 0 || attachment) && (
          <div className={`flex flex-wrap items-center gap-1.5 ${isLg ? "mb-4" : "mb-3"}`}>
            {tags.map((tag) => (
              <span
                key={tag}
                className={`inline-flex items-center rounded-md font-semibold bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-zinc-700/70 ${
                  isLg ? "px-2.5 py-1 text-[11px]" : "px-2 py-0.5 text-[10px]"
                }`}
              >
                {tag}
              </span>
            ))}

            {attachment && attachment.href && (
              <a
                href={attachment.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 px-2 py-0.5 rounded-md border border-emerald-200/70 dark:border-emerald-800/40 transition-colors"
              >
                {attachment.kind === "pdf" ? <FileText size={10} /> : <Eye size={10} />}
                <span>{attachment.label}</span>
              </a>
            )}

            {attachment && !attachment.href && attachment.onClick && (
              <button
                type="button"
                onClick={attachment.onClick}
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 px-2 py-0.5 rounded-md border border-emerald-200/70 dark:border-emerald-800/40 transition-colors cursor-pointer"
              >
                {attachment.kind === "pdf" ? <FileText size={10} /> : <Eye size={10} />}
                <span>{attachment.label}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Bottom Metric + Action Footer */}
      <div>
        <div
          className={`${
            isLg ? "mb-4 pt-3.5" : "mb-3 pt-2.5"
          } border-t border-zinc-100 dark:border-zinc-800/80`}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 dark:text-zinc-500 block">
            {metricLabel}
          </span>
          <span
            className={`font-serif font-black block truncate mt-0.5 ${
              isLg ? "text-sm sm:text-base" : "text-xs sm:text-sm"
            } ${
              isExpired
                ? "text-zinc-600 dark:text-zinc-300"
                : "text-[#C41230] dark:text-red-400"
            }`}
          >
            {metricValue}
          </span>
        </div>

        <div
          className={`${
            isLg ? "pt-3.5 gap-2.5" : "pt-2.5 gap-2"
          } border-t border-zinc-100 dark:border-zinc-800 flex items-center`}
        >
          {onDetails && (
            <button
              type="button"
              onClick={onDetails}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl font-bold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer ${
                isLg ? "py-2.5 px-4 text-xs sm:text-sm" : "py-2 px-3 text-xs"
              }`}
            >
              <span>Read More</span>
              <ArrowRight size={isLg ? 14 : 12} className="text-[#003087] dark:text-blue-400" />
            </button>
          )}

          {isExpired ? (
            <span
              className={`inline-flex items-center justify-center gap-1 rounded-xl font-semibold bg-zinc-100 dark:bg-zinc-800/70 text-zinc-400 dark:text-zinc-500 border border-zinc-200/70 dark:border-zinc-700/60 shrink-0 cursor-not-allowed ${
                isLg ? "py-2.5 px-4 text-xs sm:text-sm" : "py-2 px-3 text-xs"
              }`}
            >
              <Lock size={isLg ? 13 : 11} />
              <span>Closed</span>
            </span>
          ) : safeApplyHref ? (
            isInternalRoute ? (
              <Link
                href={safeApplyHref}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors shrink-0 ${
                  isLg ? "py-2.5 px-4 text-xs sm:text-sm" : "py-2 px-3.5 text-xs"
                }`}
              >
                <span>{applyLabel}</span>
                <ArrowRight size={isLg ? 14 : 12} />
              </Link>
            ) : (
              <a
                href={safeApplyHref}
                target={safeApplyHref.startsWith("http") ? "_blank" : undefined}
                rel={safeApplyHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors shrink-0 ${
                  isLg ? "py-2.5 px-4 text-xs sm:text-sm" : "py-2 px-3.5 text-xs"
                }`}
              >
                <span>{applyLabel}</span>
                <ExternalLink size={isLg ? 14 : 12} />
              </a>
            )
          ) : null}
        </div>
      </div>
    </article>
  );
}
