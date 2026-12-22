"use client";

import React, { useEffect } from "react";
import { X, Calendar, User, Tag, Share2, ArrowUpRight, BookOpen, Clock } from "lucide-react";

export interface NewsArticle {
  id: number;
  title: string;
  content: string;
  image: string | null;
  category: string;
  date: string;
  author: string | null;
}

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export default function NewsModal({ article, onClose }: NewsModalProps) {
  useEffect(() => {
    if (article) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [article]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!article) return null;

  const readingTime = Math.max(1, Math.ceil(article.content.split(/\s+/).length / 180));

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.content.slice(0, 120) + "...",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Article link copied to clipboard!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800 w-full max-w-2xl max-h-[92vh] flex flex-col z-10">
        
        {/* Accent Bar */}
        <div className="h-1.5 bg-gradient-to-r from-[#003087] via-[#C41230] to-[#003087] w-full shrink-0" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all z-20 shadow-md cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Hero Header Banner */}
        <div className="relative aspect-[21/9] sm:aspect-[16/7] w-full bg-slate-950 overflow-hidden shrink-0">
          <img
            src={article.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80"}
            alt={article.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-[#003087] text-white shadow-md">
              <Tag size={12} />
              {article.category}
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

        {/* Scrollable Story Content */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-6">
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <Calendar size={14} className="text-[#C41230]" />
              <span>{article.date}</span>
            </div>

            {article.author && (
              <>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <div className="flex items-center gap-1.5">
                  <User size={14} className="text-[#003087] dark:text-blue-400" />
                  <span>By {article.author}</span>
                </div>
              </>
            )}

            <span className="text-slate-300 dark:text-slate-700">•</span>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{readingTime} min read</span>
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900 dark:text-white leading-tight">
            {article.title}
          </h2>

          {/* Full Narrative Text */}
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed whitespace-pre-line text-justify sm:text-left">
              {article.content}
            </p>
          </div>

          {/* Editorial Trust Callout */}
          <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/40 text-blue-900 dark:text-blue-200 flex items-start gap-3 text-xs leading-relaxed">
            <BookOpen size={16} className="shrink-0 mt-0.5 text-[#003087] dark:text-blue-400" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Bennett CIE Media & Communications</p>
              <p className="text-slate-650 dark:text-slate-300 mt-0.5">
                Official press release and announcement from Bennett University Centre for Innovation & Entrepreneurship (CIE). For press inquiries or founder interviews, contact our incubation desk.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Published in {article.category}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-bold text-xs transition-colors"
          >
            Back to Ecosystem News
          </button>
        </div>

      </div>
    </div>
  );
}
