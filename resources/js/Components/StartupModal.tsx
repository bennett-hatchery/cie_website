"use client";

import React, { useEffect } from "react";
import { X, Globe, Mail, ArrowUpRight, Award, User, Tag } from "lucide-react";
import { Linkedin, Twitter } from "@/Components/BrandIcons";

interface Startup {
  id: number;
  name: string;
  logo: string;
  description: string;
  founders: string;
  sector: string;
  stage: string;
  fundingStage: string;
  website: string | null;
  linkedin: string | null;
  twitter: string | null;
  email: string | null;
}

interface StartupModalProps {
  startup: Startup | null;
  onClose: () => void;
}

export default function StartupModal({ startup, onClose }: StartupModalProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (startup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [startup]);

  if (!startup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop with true blur */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 w-full max-w-3xl max-h-[90vh] flex flex-col transform transition-all duration-300">
        {/* Header brand indicator stripe */}
        <div className="h-1.5 bg-gradient-to-r from-[#C41230] via-[#003087] to-[#C41230] w-full shrink-0" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white transition-all z-10 cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Content Wrapper */}
        <div className="overflow-y-auto p-6 sm:p-8 sm:pt-7 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-6 space-y-5 sm:space-y-0">
            {/* Logo box */}
            <div className="flex-shrink-0 flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80 overflow-hidden p-2.5 shadow-inner">
              {startup.logo ? (
                <img
                  src={startup.logo}
                  alt={`${startup.name} logo`}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    const parent = (e.target as HTMLElement).parentElement;
                    if (parent) {
                      parent.innerHTML = `<svg xmlns="http://www.w3.org/2005/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#C41230" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="opacity-90"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>`;
                    }
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-zinc-100/60 dark:bg-zinc-800/60 rounded-xl text-[#C41230]">
                  <svg
                    xmlns="http://www.w3.org/2005/svg"
                    width="44"
                    height="44"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-90"
                  >
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </svg>
                </div>
              )}
            </div>

            {/* Title & Info */}
            <div className="flex-1 space-y-3">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white leading-tight">
                  {startup.name}
                </h2>
                <div className="flex flex-wrap gap-2 mt-2.5">
                  <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/60">
                    <Tag size={12} className="mr-1.5" />
                    {startup.sector}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
                    <Award size={12} className="mr-1.5 text-[#C41230]" />
                    {startup.stage}
                  </span>
                </div>
              </div>

              {/* Founders */}
              <div className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm">
                <User size={15} className="text-[#C41230] shrink-0" />
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">Founders:</span>
                <span>{startup.founders}</span>
              </div>

              {/* Funding Info Banner */}
              <div className="flex items-center gap-2 text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/60 px-3.5 py-2.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
                <span className="font-semibold text-[#003087] dark:text-blue-400">Funding Status:</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-100">{startup.fundingStage || "Incubated Startup"}</span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-6 border-zinc-200 dark:border-zinc-800" />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-sm uppercase tracking-wider font-bold text-zinc-400 dark:text-zinc-500">
              Venture Overview
            </h3>
            <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-light">
              {startup.description}
            </p>
          </div>

          {/* Divider */}
          <hr className="my-6 border-zinc-200 dark:border-zinc-800" />

          {/* Contacts & Links */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
            {/* Social Icons */}
            <div className="flex items-center space-x-3">
              {startup.linkedin && (
                <a
                  href={startup.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-[#003087] hover:text-[#003087] dark:hover:border-blue-400 dark:hover:text-blue-400 flex items-center justify-center transition-all text-zinc-500 hover:scale-105"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                </a>
              )}
              {startup.twitter && (
                <a
                  href={startup.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-zinc-900 hover:text-zinc-900 dark:hover:border-white dark:hover:text-white flex items-center justify-center transition-all text-zinc-500 hover:scale-105"
                  aria-label="Twitter / X Profile"
                >
                  <Twitter size={18} />
                </a>
              )}
              {startup.email && (
                <a
                  href={`mailto:${startup.email}`}
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-[#C41230] hover:text-[#C41230] flex items-center justify-center transition-all text-zinc-500 hover:scale-105"
                  aria-label="Contact Email"
                >
                  <Mail size={18} />
                </a>
              )}
            </div>

            {/* CTA Website Button */}
            {startup.website && (
              <a
                href={startup.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center bg-[#003087] hover:bg-[#002266] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
              >
                <Globe size={15} className="mr-2" />
                <span>Visit Venture Website</span>
                <ArrowUpRight size={14} className="ml-1.5 opacity-80" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
