import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import "./BennovateRegistration.css";
import {
  CurrencyFocus,
  PASS_COMPARISON_ROWS,
  REGISTRATION_FORM_URL,
  STARTUP_EXPO_ENTITLEMENTS,
  STUDENT_ENTITLEMENTS,
  SUMMIT_DELEGATE_ENTITLEMENTS,
  TAJ_HERITAGE_ENTITLEMENTS,
  VIP_ENTITLEMENTS,
} from "@/data/bennovate/passes";

interface DualPriceProps {
  usd: string;
  inr: string;
  focus: CurrencyFocus;
  strikeUsd?: string;
  strikeInr?: string;
  primaryTextClass: string;
  mutedTextClass: string;
  labelTextClass: string;
  compact?: boolean;
}

function DualPriceReadout({
  usd,
  inr,
  focus,
  strikeUsd,
  strikeInr,
  primaryTextClass,
  mutedTextClass,
  labelTextClass,
  compact = false,
}: DualPriceProps) {
  const showUsdPrimary = focus === "usd" || focus === "both";
  const showInrPrimary = focus === "inr" || focus === "both";

  const figureSize = compact
    ? focus === "both"
      ? "text-[26px] sm:text-[32px]"
      : "text-[32px] sm:text-[38px]"
    : focus === "both"
      ? "text-[32px] sm:text-[40px]"
      : "text-[38px] sm:text-[48px]";

  return (
    <div className="reg-lining-nums flex flex-wrap items-end gap-x-8 gap-y-3">
      {showInrPrimary && (
        <div>
          <div className="flex items-baseline gap-2">
            <span
              className={`font-extrabold tracking-tight leading-none ${figureSize} ${primaryTextClass}`}
            >
              {inr}
            </span>
            {strikeInr && (
              <span className={`text-[14px] line-through ${mutedTextClass}`}>
                {strikeInr}
              </span>
            )}
          </div>
          <span className={`block mt-1.5 text-[13px] font-medium ${labelTextClass}`}>
            National Delegates (INR)
          </span>
        </div>
      )}

      {showUsdPrimary && (
        <div>
          <div className="flex items-baseline gap-2">
            <span
              className={`font-extrabold tracking-tight leading-none ${figureSize} ${primaryTextClass}`}
            >
              {usd}
            </span>
            {strikeUsd && (
              <span className={`text-[14px] line-through ${mutedTextClass}`}>
                {strikeUsd}
              </span>
            )}
          </div>
          <span className={`block mt-1.5 text-[13px] font-medium ${labelTextClass}`}>
            International Delegates (USD)
          </span>
        </div>
      )}

      {focus !== "both" && (
        <p className={`w-full text-[13px] ${mutedTextClass}`}>
          {focus === "inr"
            ? `International Delegates fee is ${usd} USD`
            : `National Delegates fee is ${inr} INR`}
        </p>
      )}
    </div>
  );
}

interface BennovateRegistrationSectionProps {
  showComparisonTable?: boolean;
  compactHeader?: boolean;
}

export default function BennovateRegistrationSection({
  showComparisonTable = true,
  compactHeader = false,
}: BennovateRegistrationSectionProps) {
  const [currencyFocus, setCurrencyFocus] = useState<CurrencyFocus>("both");
  const [comparisonOpen, setComparisonOpen] = useState(false);

  return (
    <section
      id="passes"
      className="pt-12 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 lg:pb-8 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] relative overflow-hidden border-t border-[#E2E6EE] dark:border-zinc-800"
    >
      {/* Hidden responsive SVG ClipPath definition for Pointed Mughal Taj Arch */}
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <clipPath
            id="bennovate-mughal-arch-clip"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0,1 L 0,0.40 C 0,0.22 0.14,0.12 0.34,0.06 C 0.44,0.03 0.48,0.01 0.5,0 C 0.52,0.01 0.56,0.03 0.66,0.06 C 0.86,0.12 1,0.22 1,0.40 L 1,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-[1520px] mx-auto space-y-9 sm:space-y-11">
        {/* Swiss Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end pb-4 border-b border-[#E2E6EE] dark:border-zinc-800">
          <div className="lg:col-span-6 space-y-1.5">
            <h2
              data-bv-reveal="masked-title"
              className="bv-h2 text-[#101828] dark:text-white"
            >
              {compactHeader ? "Delegate Passes & Fees" : "Registration & Delegate Fees"}
            </h2>
            <p className="text-[14.5px] font-medium text-[#475467] dark:text-zinc-300">
              Early Bird deadline: 5 January 2027 · Regular pricing applies 6 January 2027
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-5">
            <div className="border-l-2 border-[#A42135] pl-3.5">
              <span className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#A42135] dark:text-rose-400">
                Capacity
              </span>
              <span className="block text-[20px] sm:text-[22px] font-extrabold tracking-tight text-[#101828] dark:text-white leading-tight">
                400 Seats
              </span>
            </div>

            <div
              role="group"
              aria-label="Currency display preference"
              className="flex flex-wrap items-center gap-4 text-[13.5px]"
            >
              {(
                [
                  { id: "both", label: "Both" },
                  { id: "inr", label: "INR" },
                  { id: "usd", label: "USD" },
                ] as { id: CurrencyFocus; label: string }[]
              ).map((tab) => {
                const active = currencyFocus === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCurrencyFocus(tab.id)}
                    aria-pressed={active}
                    className={`min-h-[40px] pb-1 font-semibold transition-colors duration-200 cursor-pointer border-b-2 ${
                      active
                        ? "border-[#A42135] dark:border-[#6FC4E3] text-[#101828] dark:text-white"
                        : "border-transparent text-[#475467] dark:text-zinc-400 hover:text-[#101828] dark:hover:text-zinc-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Architectural Pass Cards (Benefits Intact, Minimal Copy) */}
        <div className="reg-ensemble space-y-5 lg:space-y-6">
          {/* ROW 1: UNIFIED SUMMIT DELEGATE PASS */}
          <article data-bv-reveal="card-lift" className="reg-pass-item reg-shape-leaf overflow-hidden bg-gradient-to-br from-[#A42135] via-[#8E1629] to-[#690D1C] text-white shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 h-40 sm:h-48 lg:h-auto lg:min-h-[240px] overflow-hidden reg-img-diagonal-panel bg-[#4A0813]">
              <img
                src="/assets/Bennovate/passes/early-bird-keynote.jpg"
                alt="Keynote speaker addressing delegates at a plenary summit auditorium"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[62%_center]"
              />
            </div>

            <div className="lg:col-span-9 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                <div className="xl:col-span-6 space-y-3">
                  <h3 className="text-[22px] sm:text-[26px] font-extrabold text-white tracking-[-0.02em] leading-tight">
                    Summit Delegate Pass
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 pt-2.5 border-t-2 border-[#FCE09B]">
                      <div className="text-[13.5px] font-bold text-[#FCE09B]">
                        Early Bird · till 5 Jan
                      </div>
                      <DualPriceReadout
                        usd="$150"
                        inr="₹3,499"
                        focus={currencyFocus}
                        primaryTextClass="text-white"
                        mutedTextClass="text-rose-200/80"
                        labelTextClass="text-[#FCE09B]"
                        compact
                      />
                    </div>
                    <div className="space-y-1.5 pt-2.5 border-t-2 border-white/25">
                      <div className="text-[13.5px] font-bold text-white/90">
                        Regular · from 6 Jan
                      </div>
                      <DualPriceReadout
                        usd="$200"
                        inr="₹4,999"
                        focus={currencyFocus}
                        primaryTextClass="text-white/90"
                        mutedTextClass="text-rose-200/70"
                        labelTextClass="text-rose-100/85"
                        compact
                      />
                    </div>
                  </div>
                </div>

                <ul className="xl:col-span-6 space-y-1.5 text-[14px] text-rose-50 font-normal leading-snug xl:pt-2">
                  {SUMMIT_DELEGATE_ENTITLEMENTS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#FCE09B] select-none shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
                <a
                  href={REGISTRATION_FORM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-white text-[#8B1528] font-bold text-[14px] hover:bg-rose-50 transition-colors duration-200 cursor-pointer"
                >
                  Register Early Bird
                </a>
                <span className="text-[13px] text-rose-100/90">
                  Save ₹1,500 / $50 by 5 January 2027
                </span>
              </div>
            </div>
          </article>

          {/* ROW 2: EXECUTIVE VIP & TAJ MAHAL INCLUSIVE EDITION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            <article data-bv-reveal="card-lift" className="lg:col-span-5 reg-pass-item reg-shape-crown overflow-hidden bg-gradient-to-b from-[#17386E] via-[#102954] to-[#08152C] text-white shadow-lg flex flex-col justify-between">
              <div className="h-36 sm:h-40 overflow-hidden reg-img-vault-arc shrink-0 bg-[#07142B]">
                <img
                  src="/assets/Bennovate/passes/vip-lounge-gala.jpg"
                  alt="Executives and founders conversing at the VIP welcome reception lounge"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="px-5 sm:px-6 pt-3 pb-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <h3 className="text-[22px] sm:text-[25px] font-extrabold text-white tracking-[-0.02em]">
                    VIP Delegates
                  </h3>

                  <DualPriceReadout
                    usd="$250"
                    inr="₹7,500"
                    focus={currencyFocus}
                    primaryTextClass="text-white"
                    mutedTextClass="text-blue-200/80"
                    labelTextClass="text-[#7AD3F0]"
                    compact
                  />

                  <ul className="space-y-1.5 text-[14px] text-blue-50 font-normal leading-snug pt-1">
                    {VIP_ENTITLEMENTS.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#7AD3F0] select-none shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href={REGISTRATION_FORM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-[#6FC4E3] text-[#08152C] font-bold text-[14px] hover:bg-white transition-colors duration-200 cursor-pointer"
                  >
                    Register as VIP
                  </a>
                </div>
              </div>
            </article>

            <article data-bv-reveal="card-lift" className="lg:col-span-7 reg-pass-item reg-shape-pavilion overflow-hidden bg-gradient-to-br from-[#0F2C33] via-[#13232B] to-[#1D1612] text-white shadow-lg grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-4 pt-4 px-4 md:py-5 md:pl-5 md:pr-2 flex items-end justify-center">
                <div className="w-full h-44 sm:h-52 md:h-full md:min-h-[260px] overflow-hidden reg-img-mughal-arch bg-[#1A292E]">
                  <img
                    src="/assets/Bennovate/passes/taj-mahal-sunrise.jpg"
                    alt="Taj Mahal at sunrise reflected in the central garden water channel in Agra"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <h3 className="text-[22px] sm:text-[25px] font-extrabold text-white tracking-[-0.02em] leading-tight">
                    VIP Delegates — Taj Mahal Edition
                  </h3>

                  <DualPriceReadout
                    usd="$450"
                    inr="₹10,000"
                    focus={currencyFocus}
                    primaryTextClass="text-[#FCE3AF]"
                    mutedTextClass="text-zinc-300/80"
                    labelTextClass="text-[#E6B666]"
                    compact
                  />

                  <ul className="space-y-1.5 text-[14px] text-zinc-100 font-normal leading-snug pt-1">
                    {TAJ_HERITAGE_ENTITLEMENTS.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#F2CA85] select-none shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={REGISTRATION_FORM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-[#F2CA85] text-[#1A1410] font-bold text-[14px] hover:bg-[#FFE0A6] transition-colors duration-200 cursor-pointer"
                  >
                    Register VIP + Taj
                  </a>
                  <Link
                    href="/events/Bennovate/attend#plan-your-visit"
                    className="text-[13.5px] font-semibold text-[#FCE3AF] underline underline-offset-4 hover:text-white"
                  >
                    Heritage Details
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* ROW 3: STUDENT ACCESS */}
          <article data-bv-reveal="card-lift" className="reg-pass-item reg-shape-wing overflow-hidden bg-gradient-to-r from-[#09769E] via-[#0A84AF] to-[#114B7B] text-white shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 h-36 sm:h-44 lg:h-full lg:min-h-[190px] overflow-hidden lg:rounded-r-full bg-[#074566]">
              <img
                src="/assets/Bennovate/summit-archives/bennovate-delegates-audience.jpeg"
                alt="University student founders and delegates at Bennett University campus"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>

            <div className="lg:col-span-6 px-5 sm:px-6 py-4 sm:py-5 flex flex-col justify-center gap-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[22px] sm:text-[24px] font-extrabold text-white tracking-[-0.02em]">
                  Student Pass
                </h3>
                <Link
                  href="/events/Bennovate/programme?agenda=expo"
                  className="text-[13px] font-semibold text-[#FCE09B] underline underline-offset-4 hover:text-white"
                >
                  Expo &amp; Competitions Only
                </Link>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-[13.5px] text-sky-50 font-normal leading-snug">
                {STUDENT_ENTITLEMENTS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#FCE09B] select-none shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 px-5 sm:px-6 lg:pl-4 lg:pr-8 pb-5 pt-2 lg:py-5 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-center gap-4">
              <div className="reg-lining-nums flex items-baseline gap-5">
                {(currencyFocus === "both" || currencyFocus === "inr") && (
                  <div>
                    <span className="text-[28px] sm:text-[32px] font-extrabold text-white leading-none block">
                      ₹299
                    </span>
                    <span className="text-[12px] font-medium text-sky-100 mt-1 block">
                      National
                    </span>
                  </div>
                )}
                {(currencyFocus === "both" || currencyFocus === "usd") && (
                  <div>
                    <span className="text-[28px] sm:text-[32px] font-extrabold text-white leading-none block">
                      $50
                    </span>
                    <span className="text-[12px] font-medium text-sky-100 mt-1 block">
                      International
                    </span>
                  </div>
                )}
              </div>

              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-white text-[#084A69] font-bold text-[14px] hover:bg-sky-50 transition-colors duration-200 cursor-pointer shrink-0"
              >
                Register Student
              </a>
            </div>
          </article>

          {/* ROW 4: STARTUP EXPO EXHIBITOR STALL */}
          <article data-bv-reveal="card-lift" className="reg-pass-item reg-shape-stall overflow-hidden bg-gradient-to-r from-[#12332F] via-[#0F433D] to-[#132A43] text-white shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 h-36 sm:h-44 lg:h-auto lg:min-h-[190px] overflow-hidden reg-img-diagonal-panel bg-[#0A1F1C]">
              <img
                src="/assets/Bennovate/passes/startup-expo-stall.jpg"
                alt="Startup founder demonstrating hardware prototypes at a Bennovate Expo stall to visiting mentors and dignitaries"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[center_22%]"
              />
            </div>

            <div className="lg:col-span-9 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-center">
                <div className="xl:col-span-5 flex flex-wrap xl:flex-col items-baseline xl:items-start justify-between gap-2">
                  <h3 className="text-[22px] sm:text-[24px] font-extrabold text-white tracking-[-0.02em]">
                    Startup Expo Exhibitor
                  </h3>
                  <div className="reg-lining-nums space-y-1">
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#FCE09B] block">
                      Startup Registration Fee
                    </span>
                    <span className="text-[32px] sm:text-[36px] font-extrabold text-white leading-none block">
                      ₹0
                    </span>
                  </div>
                </div>

                <ul className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[13.5px] text-emerald-50 font-normal leading-snug">
                  {STARTUP_EXPO_ENTITLEMENTS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#FCE09B] select-none shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
                <a
                  href={REGISTRATION_FORM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-[#FCE09B] text-[#0E2623] font-bold text-[14px] hover:bg-white transition-colors duration-200 cursor-pointer shrink-0"
                >
                  Register Startup Stall
                </a>
                <div className="flex flex-col sm:items-end gap-0.5 sm:text-right text-[13px] leading-snug">
                  <span className="font-medium text-emerald-100/95">
                    A participation fee of ₹1,499 is payable only upon selection.
                  </span>
                  <span className="text-emerald-100/90">
                    Optional shared stay ₹1,000 / person / day
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Side-by-Side Swiss Hairline Pass Comparison Matrix */}
        {showComparisonTable && (
          <div className="pt-3 border-t border-[#E2E6EE] dark:border-zinc-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 pb-1">
              <div>
                <h3 className="text-[20px] sm:text-[24px] font-bold tracking-tight text-[#101828] dark:text-white">
                  Compare Pass Privileges Across Categories
                </h3>
                <p className="text-[14.5px] text-[#475467] dark:text-zinc-400 mt-0.5">
                  Side-by-side summary of verified summit, exhibition, and hospitality inclusions.
                </p>
              </div>
              <button
                type="button"
                aria-expanded={comparisonOpen}
                onClick={() => setComparisonOpen((v) => !v)}
                className="min-h-[44px] px-5 py-2 rounded-full border border-[#142A50] dark:border-zinc-600 text-[14px] font-semibold text-[#142A50] dark:text-white hover:bg-[#142A50] hover:text-white dark:hover:bg-white dark:hover:text-[#091426] transition-colors cursor-pointer self-start sm:self-auto"
              >
                {comparisonOpen ? "Hide Comparison Table" : "Compare Privileges"}
              </button>
            </div>

            <div
              data-open={comparisonOpen}
              aria-hidden={!comparisonOpen}
              className="bv-collapse"
            >
              <div className="bv-collapse-inner">
                {/* Desktop Comparison Table */}
                <div className="hidden lg:block overflow-x-auto pt-4">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b-2 border-[#091426] dark:border-zinc-700 text-[14px] font-bold text-[#101828] dark:text-white">
                        <th className="py-4 pr-6 w-[28%]">Privilege / Access</th>
                        <th className="py-4 px-4">Student</th>
                        <th className="py-4 px-4">Summit Delegate</th>
                        <th className="py-4 px-4">VIP Delegate</th>
                        <th className="py-4 px-4">VIP + Taj Mahal</th>
                        <th className="py-4 pl-4">Startup Expo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E6EE] dark:divide-zinc-800 text-[14.5px]">
                      {PASS_COMPARISON_ROWS.map((row) => (
                        <tr key={row.privilege}>
                          <td className="py-4 pr-6 font-semibold text-[#101828] dark:text-white">
                            {row.privilege}
                          </td>
                          <td className="py-4 px-4 text-[#475467] dark:text-zinc-300">
                            {row.student}
                          </td>
                          <td className="py-4 px-4 text-[#475467] dark:text-zinc-300">
                            {row.delegate}
                          </td>
                          <td className="py-4 px-4 font-medium text-[#142A50] dark:text-[#6FC4E3]">
                            {row.vip}
                          </td>
                          <td className="py-4 px-4 font-medium text-[#A42135] dark:text-rose-300">
                            {row.vipTaj}
                          </td>
                          <td className="py-4 pl-4 text-[#475467] dark:text-zinc-300">
                            {row.exhibitor}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & Tablet Stacked Comparison List */}
                <div className="lg:hidden divide-y divide-[#E2E6EE] dark:divide-zinc-800 pt-2">
                  {PASS_COMPARISON_ROWS.map((row) => (
                    <div key={row.privilege} className="py-4 space-y-2.5">
                      <h4 className="text-[16px] font-bold text-[#101828] dark:text-white">
                        {row.privilege}
                      </h4>
                      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px]">
                        <div>
                          <dt className="font-semibold text-[#475467] dark:text-zinc-400">Student</dt>
                          <dd className="text-[#101828] dark:text-zinc-200">{row.student}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#475467] dark:text-zinc-400">Delegate</dt>
                          <dd className="text-[#101828] dark:text-zinc-200">{row.delegate}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#475467] dark:text-zinc-400">VIP</dt>
                          <dd className="text-[#142A50] dark:text-[#6FC4E3] font-medium">{row.vip}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#475467] dark:text-zinc-400">VIP + Taj</dt>
                          <dd className="text-[#A42135] dark:text-rose-300 font-medium">{row.vipTaj}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="font-semibold text-[#475467] dark:text-zinc-400">Startup Expo Stall</dt>
                          <dd className="text-[#101828] dark:text-zinc-200">{row.exhibitor}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
