"use client";

import React, { useEffect } from "react";
import { X, Calendar, Clock, MapPin, ExternalLink, Share2, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

export interface EventItem {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string | null;
  location: string | null;
  banner: string;
  regLink: string | null;
  isCompleted: boolean;
}

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export default function EventModal({ event, onClose }: EventModalProps) {
  useEffect(() => {
    if (event) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [event]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!event) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Event link copied to clipboard!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 animate-in fade-in duration-200">
      {/* Backdrop with dark blur */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800 w-full max-w-2xl max-h-[92vh] flex flex-col z-10">
        
        {/* Top Accent Stripe */}
        <div className="h-1.5 bg-gradient-to-r from-[#C41230] via-[#003087] to-[#C41230] w-full shrink-0" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all z-20 shadow-md cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Banner with Status Badge */}
        <div className="relative aspect-[21/9] sm:aspect-[16/7] w-full bg-slate-950 overflow-hidden shrink-0">
          <img
            src={event.banner}
            alt={event.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
          
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm ${
                event.isCompleted
                  ? "bg-slate-800/90 text-slate-300 border border-slate-700/60"
                  : "bg-[#C41230] text-white shadow-[#C41230]/30 shadow-md"
              }`}
            >
              {event.isCompleted ? (
                <>
                  <CheckCircle2 size={12} />
                  Concluded
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Upcoming Event
                </>
              )}
            </span>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 hover:bg-slate-850 text-white border border-slate-700/60 transition-colors cursor-pointer"
            >
              <Share2 size={12} />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-6">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C41230] dark:text-red-400 block mb-1.5">
              Bennett University Hatchery • On-Campus & Ecosystem Event
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900 dark:text-white leading-tight">
              {event.title}
            </h2>
          </div>

          {/* Quick Schedule Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/70 dark:border-slate-800">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#003087] dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-200/50 dark:border-blue-900/40">
                <Calendar size={18} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Date</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate block">
                  {event.date}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-950/60 text-[#C41230] dark:text-red-400 flex items-center justify-center shrink-0 border border-red-200/50 dark:border-red-900/40">
                <Clock size={18} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Time</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate block">
                  {event.time || "To be announced"}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200/50 dark:border-emerald-900/40">
                <MapPin size={18} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Venue</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate block" title={event.location || ""}>
                  {event.location || "Bennett University Campus"}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              About The Event
            </h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {/* Event Context Notice */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 flex items-start gap-3 text-xs leading-relaxed">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Participation & Entry Notice</p>
              <p className="text-amber-700/90 dark:text-amber-300/80 mt-0.5">
                Students, faculty innovators, and registered startup founders receive priority registration. Please ensure your student ID or startup deck is handy during entry.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>

          {event.regLink && !event.isCompleted ? (
            <a
              href={event.regLink}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C41230] to-[#003087] hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <span>Register for this Event</span>
              <ExternalLink size={14} />
            </a>
          ) : (
            <button
              disabled
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 font-bold text-xs sm:text-sm cursor-not-allowed"
            >
              {event.isCompleted ? "This Event Has Concluded" : "Registration Closed"}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
