import React, { useEffect, useState } from "react";
import {
  Award,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { ExternalOpportunity, isOpportunityActive } from "@/lib/opportunityUtils";

interface ExternalOpportunityModalProps {
  opportunity: ExternalOpportunity | null;
  onClose: () => void;
}

export const BROCHURE_PDF_URL = "/opportunities/brit-india-ventures-brochure.pdf";

export function isBritIndiaOpp(opp: Pick<ExternalOpportunity, "name">): boolean {
  return opp.name.toLowerCase().includes("brit india");
}

export function getFlyerUrl(opp: Pick<ExternalOpportunity, "name">): string | null {
  const n = opp.name.toLowerCase();
  if (n.includes("kaushal") || n.includes("inmobi")) return "/opportunities/ai-kaushal-hackathon-2026.jpg";
  if (n.includes("samadhan") || n.includes("up ai")) return "/opportunities/up-ai-samadhan-2026.jpg";
  if (n.includes("sharda")) return "/opportunities/sharda-demo-day-2026.jpg";
  if (n.includes("ficci")) return "/opportunities/ficci-pitch-2026.jpg";
  return null;
}

export default function ExternalOpportunityModal({
  opportunity,
  onClose,
}: ExternalOpportunityModalProps) {
  const [activeFlyer, setActiveFlyer] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeFlyer) {
          setActiveFlyer(null);
        } else if (opportunity) {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeFlyer, opportunity, onClose]);

  useEffect(() => {
    if (opportunity || activeFlyer) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [opportunity, activeFlyer]);

  if (!opportunity) return null;

  const isExpired = !isOpportunityActive(opportunity.deadline);
  const lowerName = opportunity.name.toLowerCase();
  const isFicci = lowerName.includes("ficci");
  const isNsa = lowerName.includes("nsa") || lowerName.includes("national startup awards");
  const isGenesis = lowerName.includes("genesis") && !lowerName.includes("sharda");
  const isSharda = lowerName.includes("sharda");
  const isKaushal = lowerName.includes("kaushal") || lowerName.includes("inmobi");
  const isUpAi = !isKaushal && (lowerName.includes("samadhan") || lowerName.includes("up ai"));
  const isBrit = isBritIndiaOpp(opportunity);
  const flyerUrl = getFlyerUrl(opportunity);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
      >
        <div
          className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/95 sticky top-0 z-20 gap-2">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="inline-flex px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wide bg-blue-50 text-[#003087] dark:bg-blue-950/50 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40">
                {opportunity.category}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border ${
                  isExpired
                    ? "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                    : "bg-red-50 text-[#C41230] dark:bg-red-950/40 dark:text-red-300 border-red-100 dark:border-red-900/30"
                }`}
              >
                <Calendar size={12} className="shrink-0" />
                <span>
                  {isExpired ? `Closed (${opportunity.deadline})` : `Deadline: ${opportunity.deadline}`}
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="overflow-y-auto p-4 sm:p-7 space-y-5 custom-scrollbar">
            <h2 className="font-serif font-black text-lg sm:text-2xl lg:text-3xl text-zinc-950 dark:text-white leading-tight">
              {opportunity.name}
            </h2>

            {/* Key Value & Cutoff Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-red-50/70 via-blue-50/50 to-zinc-50 dark:from-red-950/30 dark:via-blue-950/20 dark:to-zinc-900 border border-red-100 dark:border-red-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  {isBrit ? "Programme Fee & Immersion" : "Prize Pool / Capital Grant"}
                </span>
                <span className="font-serif font-black text-lg sm:text-xl text-[#C41230] dark:text-red-400 block mt-0.5">
                  {opportunity.amount || "Cash Prizes & Incubation"}
                </span>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  Application Cutoff
                </span>
                <span className="font-sans font-bold text-sm text-zinc-900 dark:text-zinc-100 block mt-0.5">
                  {opportunity.deadline}
                </span>
              </div>
            </div>

            {/* BRIT India Ventures Official PDF Brochure Action */}
            {isBrit && (
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#003087] text-white flex items-center justify-center shrink-0">
                    <FileText size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                      BRIT India Ventures Official Programme Brochure (PDF)
                    </h4>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      4-page cohort handbook covering itinerary, visits, learnings, outcomes, and key UK travel dates.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={BROCHURE_PDF_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors"
                  >
                    <Eye size={13} />
                    <span>View PDF</span>
                  </a>
                  <a
                    href={BROCHURE_PDF_URL}
                    download="BRIT-India-Ventures-Brochure.pdf"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            )}

            {/* Flyer Preview Banner if available */}
            {flyerUrl && (
              <div
                onClick={() => setActiveFlyer(flyerUrl)}
                className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 group/flyer cursor-pointer shadow-sm hover:border-[#003087]/50 transition-colors"
                role="button"
                tabIndex={0}
                aria-label="Click to enlarge official flyer"
              >
                <img
                  src={flyerUrl}
                  alt={opportunity.name}
                  className="w-full h-44 sm:h-56 object-cover object-top transition-transform duration-500 group-hover/flyer:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex items-end p-4">
                  <div className="flex items-center justify-between w-full gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white text-zinc-900 shadow-md">
                      <Eye size={13} className="text-[#003087]" />
                      Click to Enlarge Official Flyer
                    </span>
                    <span className="text-xs font-bold text-white bg-black/60 px-3 py-1 rounded-md backdrop-blur-sm border border-white/10 truncate">
                      {isKaushal
                        ? "Dept of IT & Electronics, UP & InMobi"
                        : isUpAi
                        ? "UP AI Mission & Paytm"
                        : isSharda
                        ? "Sharda Launchpad & MeitY GENESIS"
                        : "FICCI 100 Years"}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Overview */}
            {opportunity.description && (
              <div className="space-y-1.5">
                <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-400 dark:text-zinc-500">
                  Opportunity Overview
                </h4>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-light">
                  {opportunity.description}
                </p>
              </div>
            )}

            {/* Eligibility */}
            {opportunity.eligibility && (
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850/80 border border-zinc-200/80 dark:border-zinc-800">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1 flex items-center gap-1.5">
                  <Target size={13} className="text-[#003087] dark:text-blue-400" />
                  Eligibility Requirement
                </p>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {opportunity.eligibility}
                </p>
              </div>
            )}

            {/* BRIT India Ventures Full Breakdown */}
            {isBrit && (
              <div className="space-y-5">
                {/* Finances & Cohort Structure */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    Investment Transparency · Finances &amp; Programme Fee (MBCIE &amp; BCU)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">Programme Fee</span>
                      <span className="text-base sm:text-lg font-serif font-black text-[#C41230] dark:text-red-400 block mt-0.5">£2,950</span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">Per participant (14-day UK immersion)</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">Registration Fee</span>
                      <span className="text-base sm:text-lg font-serif font-black text-zinc-900 dark:text-white block mt-0.5">₹1,999 INR</span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">Non-refundable at form filling</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">Cohort Cap</span>
                      <span className="text-base sm:text-lg font-serif font-black text-[#003087] dark:text-blue-400 block mt-0.5">12 Founders</span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">Strictly curated peer cohort</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">Credential</span>
                      <span className="text-sm sm:text-base font-serif font-black text-zinc-900 dark:text-white block mt-0.5">BCU Certificate</span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">Birmingham City University</span>
                    </div>
                  </div>
                </div>

                {/* What MBCIE Will Provide */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    What MBCIE &amp; BCU Provide
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      {
                        title: "Rigorous Selection of Entrepreneurs",
                        desc: "Curating a high-performing peer cohort of strictly 12 founders across high-growth sectors.",
                      },
                      {
                        title: "Official UK Visa Invitation Letters",
                        desc: "Direct institutional backing from Birmingham City University and MBCIE to streamline visa applications.",
                      },
                      {
                        title: "Comprehensive Trip & Itinerary Briefing",
                        desc: "In-depth pre-departure sessions covering British business etiquette, transit, schedule, and meetings.",
                      },
                      {
                        title: "Executive Welcome Kit",
                        desc: "Premium cohort delegate kit including a customized tailored blazer for official business meetings & capstone day.",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-800 flex items-start gap-2.5"
                      >
                        <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-xs font-bold text-zinc-900 dark:text-white">
                            {item.title}
                          </strong>
                          <span className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-snug block mt-0.5">
                            {item.desc}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Salient Features & Immersion Visits */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    UK Immersion Visits &amp; Investor Highlights (London &amp; Birmingham)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "STEAMhouse (BCU)",
                      "Cadbury World",
                      "NHS Foundation Trust R&I",
                      "Edgbaston Cricket Ground",
                      "Robinson PLC Sustainability",
                      "Cooksongold Trade Counter",
                      "Academia Park London",
                      "IP Law Firm & UK IPO",
                      "London & Buckingham Palace",
                      "UK Angels & VC Formal Dinner",
                      "Pitch to UK & Diaspora Investors",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-blue-50/80 dark:bg-blue-950/40 text-[#003087] dark:text-blue-300 border border-blue-100 dark:border-blue-900/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Dates & Contact Strip */}
                <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-zinc-800/40 border border-blue-100/60 dark:border-zinc-800 space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#003087] dark:text-blue-400">
                    Cohort 1 Timeline (London &amp; Birmingham)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">Apply By</span>
                      <span className="block text-xs font-bold text-[#C41230]">20 Dec 2026</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">Visa &amp; Prep</span>
                      <span className="block text-xs font-bold text-zinc-800 dark:text-zinc-200">20 Dec – 20 Jan</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">BCU Briefing</span>
                      <span className="block text-xs font-bold text-zinc-800 dark:text-zinc-200">27 Jan 2027</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">UK Immersion</span>
                      <span className="block text-xs font-bold text-[#003087] dark:text-blue-400">29 Jan – 13 Feb</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-blue-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                    <span>
                      <strong>Programme Contact:</strong> Bhupesh Sharma (MBCIE, Ludhiana)
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a href="tel:+918360460867" className="inline-flex items-center gap-1 font-semibold text-[#003087] dark:text-blue-400 hover:underline">
                        <Phone size={12} /> +91 83604 60867
                      </a>
                      <a href="mailto:incubation@mbcie.org" className="inline-flex items-center gap-1 font-semibold text-[#003087] dark:text-blue-400 hover:underline">
                        <Mail size={12} /> incubation@mbcie.org
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Existing Programme Tracks */}
            {isFicci && (
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    Priority Focus Sectors
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["AI", "Deeptech", "Healthtech", "Defence", "Drones & Robotics", "Agritech", "Multisector Innovations"].map((sector) => (
                      <span key={sector} className="px-3 py-1 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200/60 dark:border-zinc-700/60">
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-zinc-800/40 border border-blue-100/50 dark:border-zinc-750">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#003087] dark:text-blue-400 mb-2">Programme Timeline</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">Applications</span>
                      <span className="block text-xs font-bold text-[#C41230]">Until 31 Oct</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">Evaluation</span>
                      <span className="block text-xs font-bold text-zinc-800 dark:text-zinc-200">1 – 12 Nov</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">Selection</span>
                      <span className="block text-xs font-bold text-zinc-800 dark:text-zinc-200">13 Nov</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
                      <span className="block text-[10px] text-zinc-400">Pitch Stage</span>
                      <span className="block text-xs font-bold text-[#003087] dark:text-blue-400">FICCI AGM</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {isNsa && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                  Award Scope &amp; Special Categories
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["20 Sectoral Categories", "3 Special Categories", "Women-Led Startups", "Student Innovators", "Aspiring Entrepreneurs"].map((item) => (
                    <span key={item} className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/40 text-[#003087] dark:text-blue-300 border border-blue-100 dark:border-blue-900/30">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {isGenesis && (
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    Eligible High-Growth &amp; DeepTech Sectors
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["DeepTech", "Electronics & Digital", "QuantumTech", "DefenceTech", "CyberTech", "Robotics", "EVs & CleanTech", "SpaceTech", "HealthTech", "Advanced Manufacturing", "FinTech", "AgriTech", "Mobility"].map((item) => (
                      <span key={item} className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/40 text-[#003087] dark:text-blue-300 border border-blue-100 dark:border-blue-900/30">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-zinc-800/40 border border-blue-100/50 dark:border-zinc-750">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#003087] dark:text-blue-400 mb-2">City-Wise Application Deadlines</p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                    {[
                      ["Lucknow", "Nov 2026"],
                      ["Nagpur", "Dec 2026"],
                      ["Indore", "Jan 2027"],
                      ["Patna", "Jan 2027"],
                      ["Vizag", "Feb 2027"],
                    ].map(([city, dt]) => (
                      <div key={city} className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
                        <span className="block text-[10px] text-zinc-400">{city}</span>
                        <span className="block text-xs font-bold text-zinc-800 dark:text-zinc-200">{dt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isSharda && (
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">Sector-Focused Pitch Tracks</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Drones & UAV", "HealthTech & Biotech", "ClimateTech & Green Energy", "DeepTech & AI", "FMCG & D2C"].map((item) => (
                      <span key={item} className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">Confirmed Participating Investors</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["FAAD Capital", "Indian Angel Network", "Transition VC", "O2 Angels", "Tetris Ventures", "Seafund", "GVFL", "Alpha Value"].map((inv) => (
                      <span key={inv} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/50 dark:border-zinc-750">
                        {inv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isUpAi && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200/60 dark:border-orange-800/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400 block">Problem 01 · Tourism</span>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white block mt-0.5">AI Tourism Companion</span>
                </div>
                <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 block">Problem 02 · Health</span>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white block mt-0.5">Child Health Screening (4Ds)</span>
                </div>
                <div className="p-3 rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-200/60 dark:border-red-800/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 dark:text-red-400 block">Problem 03 · Policing</span>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white block mt-0.5">Police Investigation Copilot</span>
                </div>
              </div>
            )}

            {isKaushal && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 flex items-start gap-2.5">
                  <Trophy size={16} className="text-[#C41230] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-zinc-900 dark:text-white font-semibold">₹1 Lakh each for Top 5 Teams</strong>
                    <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">Total ₹5,00,000 cash prize fund awarded across solutions</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 flex items-start gap-2.5">
                  <ShieldCheck size={16} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-zinc-900 dark:text-white font-semibold">Deployment by UP Government</strong>
                    <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">Live AI deployment across 5 UP Govt. Departments</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 flex items-start gap-2.5">
                  <Sparkles size={16} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-zinc-900 dark:text-white font-semibold">Pre-Hackathon Mentoring</strong>
                    <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">Dedicated expert technical guidance for shortlisted teams</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 flex items-start gap-2.5">
                  <Award size={16} className="text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-zinc-900 dark:text-white font-semibold">Pitch to InMobi Leadership</strong>
                    <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">Direct presentation to executive leaders at IIIT Lucknow</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/95 flex flex-wrap items-center justify-between gap-3 sticky bottom-0 z-20">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Close Details
            </button>

            <div className="flex items-center gap-2">
              {isBrit && (
                <a
                  href={BROCHURE_PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-zinc-200/80 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors"
                >
                  <FileText size={13} />
                  <span>Brochure PDF</span>
                </a>
              )}

              {isExpired ? (
                <span className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 cursor-not-allowed">
                  <Lock size={12} />
                  <span>Applications Closed</span>
                </span>
              ) : (
                <a
                  href={opportunity.link}
                  target={opportunity.link.startsWith("http") ? "_blank" : "_self"}
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-all shadow-md"
                >
                  <span>{isBrit ? "Apply for Cohort 1" : "Apply on Official Portal"}</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Flyer Lightbox */}
      {activeFlyer && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveFlyer(null)}
        >
          <div
            className="relative bg-zinc-900 border border-zinc-800 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800 bg-zinc-900/90">
              <div className="flex items-center gap-2 text-white">
                <Trophy size={16} className="text-[#C41230]" />
                <span className="font-bold text-xs sm:text-sm truncate">{opportunity.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeFlyer}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  title="Download Flyer"
                >
                  <Download size={18} />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveFlyer(null)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                  aria-label="Close flyer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="overflow-auto flex-1 p-3 bg-zinc-950 flex items-center justify-center">
              <img
                src={activeFlyer}
                alt={opportunity.name}
                className="max-h-[76vh] w-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
