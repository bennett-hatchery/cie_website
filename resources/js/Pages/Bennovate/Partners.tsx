import React, { useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, Mail } from "lucide-react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";
import { BENNOVATE_PARTNER_GROUPS } from "@/data/bennovate/partners";
import { SECRETARIAT_CONTACT } from "@/data/bennovate/leadership";

const PARTNERSHIP_TYPES = [
  "Corporate / Title Sponsorship",
  "Startup Expo & Pavilion Partner",
  "Venture & Investor Partner",
  "Ecosystem & Knowledge Partner",
  "Academic / University Alliance",
  "Media & Outreach Partner",
];

export default function Partners() {
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(PARTNERSHIP_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildBriefText = () =>
    [
      "Bennovate 5.0 Partnership Inquiry",
      "--------------------------------",
      `Name: ${fullName.trim()}`,
      `Organization: ${company.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Partnership Area: ${category}`,
      "",
      "Message:",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Bennovate 5.0 Partnership Inquiry — ${company.trim() || fullName.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    setSubmitted(true);
    window.location.href = `mailto:${SECRETARIAT_CONTACT.emails[1]}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <BennovateLayout
      title="Partners & Corporate Partnerships — Bennovate 5.0"
      description="Reach out for corporate sponsorships and institutional alliances, and view Bennett University CIE's verified academic, government, and ecosystem partners."
      canonicalPath="/events/Bennovate/partners"
    >
      <div ref={motionRef}>
        {/* Header */}
        <section className="pt-24 sm:pt-28 pb-10 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div data-bv-hero="stagger" className="lg:col-span-8 space-y-3">
              <h1 data-bv-hero="title" className="bv-display text-[#101828] dark:text-white">
                Partners &amp; Partnerships
              </h1>
              <p data-bv-hero-item="" className="bv-lead text-[#475467] dark:text-zinc-300 max-w-2xl">
                Collaborate with Bennett University, The Times Group, and global ecosystem leaders for Bennovate 5.0 (25–27 February 2027).
              </p>
            </div>
            <div data-bv-hero="stagger" className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
              <a
                data-bv-hero-item=""
                href="#partnership"
                className="min-h-[42px] px-4 py-2 rounded-full bg-[#A42135] text-white text-[14px] font-semibold inline-flex items-center"
              >
                Partnership Form
              </a>
              <a
                data-bv-hero-item=""
                href="#partners"
                className="min-h-[42px] px-4 py-2 rounded-full border border-[#D0D5DD] dark:border-zinc-700 hover:border-[#A42135] text-[14px] font-semibold text-[#101828] dark:text-white inline-flex items-center"
              >
                Current Partners
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 1: PARTNERSHIP INQUIRY FORM */}
        <section
          id="partnership"
          className="scroll-mt-24 py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#091426] text-white border-b border-white/10"
        >
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 data-bv-reveal="masked-title" className="bv-h2 text-white">Partnership</h2>
              <p className="bv-body text-slate-300">
                Companies, venture networks, ministries, and universities interested in sponsoring, hosting pavilions, or building joint initiatives at Bennovate 5.0 can reach the Secretariat using this form.
              </p>

              {/* Sponsorship Brochure Preview & Direct View */}
              <div className="bg-[#0E1C36] border border-white/15 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
                <a
                  href="/assets/Bennovate/Bennovate-5.0-Sponsorship-Brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Click to view Bennovate 5.0 Sponsorship Brochure (opens PDF in a new tab)"
                  className="group relative w-[124px] sm:w-[132px] shrink-0 aspect-[794/1123] overflow-hidden border border-white/20 bg-[#142A50] block"
                >
                  <img
                    src="/assets/Bennovate/bennovate-5-0-sponsorship-brochure-cover.jpg"
                    alt="Cover of the Bennovate 5.0 Sponsorship Brochure"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </a>

                <div className="space-y-3 min-w-0 flex-1">
                  <div className="space-y-1">
                    <h3 className="text-[18px] font-bold text-white leading-snug">
                      Sponsorship Brochure
                    </h3>
                    <p className="bv-meta text-[12.5px] text-slate-400">
                      19 pages · PDF · 16.6 MB
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="/assets/Bennovate/Bennovate-5.0-Sponsorship-Brochure.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-white text-[#091426] hover:bg-[#FCE09B] text-[14px] font-semibold transition-colors"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Click to View Brochure</span>
                    </a>
                    <a
                      href="/assets/Bennovate/Bennovate-5.0-Sponsorship-Brochure.pdf"
                      download="Bennovate-5.0-Sponsorship-Brochure.pdf"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-300 hover:text-white underline underline-offset-4 py-1"
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 space-y-2 text-[15px] text-slate-200">
                <p className="font-bold text-white">{SECRETARIAT_CONTACT.name}</p>
                <div className="space-y-0.5 text-slate-300 text-[14px] leading-snug">
                  {SECRETARIAT_CONTACT.titles.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <a
                  href={`mailto:${SECRETARIAT_CONTACT.emails[1]}`}
                  className="block text-[#6FC4E3] underline underline-offset-4 pt-1"
                >
                  {SECRETARIAT_CONTACT.emails[1]}
                </a>
                <p className="bv-meta text-slate-300">{SECRETARIAT_CONTACT.phone}</p>
              </div>
            </div>

            <div data-bv-reveal="card-lift" className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="bg-[#0E1C36] border border-white/15 p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="space-y-1.5 block">
                    <span className="text-[13.5px] font-semibold text-slate-200">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#091426] border border-white/20 text-white placeholder:text-slate-400 focus:border-[#6FC4E3] focus:outline-none text-[15px]"
                    />
                  </label>

                  <label className="space-y-1.5 block">
                    <span className="text-[13.5px] font-semibold text-slate-200">
                      Company / Organization *
                    </span>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization name"
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#091426] border border-white/20 text-white placeholder:text-slate-400 focus:border-[#6FC4E3] focus:outline-none text-[15px]"
                    />
                  </label>

                  <label className="space-y-1.5 block">
                    <span className="text-[13.5px] font-semibold text-slate-200">
                      Work Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#091426] border border-white/20 text-white placeholder:text-slate-400 focus:border-[#6FC4E3] focus:outline-none text-[15px]"
                    />
                  </label>

                  <label className="space-y-1.5 block">
                    <span className="text-[13.5px] font-semibold text-slate-200">
                      Phone (Optional)
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#091426] border border-white/20 text-white placeholder:text-slate-400 focus:border-[#6FC4E3] focus:outline-none text-[15px]"
                    />
                  </label>
                </div>

                <label className="space-y-1.5 block">
                  <span className="text-[13.5px] font-semibold text-slate-200">
                    Partnership Area
                  </span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#091426] border border-white/20 text-white focus:border-[#6FC4E3] focus:outline-none text-[15px]"
                  >
                    {PARTNERSHIP_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-[#091426]">
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[13.5px] font-semibold text-slate-200">
                    How would you like to collaborate? *
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your objectives, preferred sponsorship or pavilion format, and timeline."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#091426] border border-white/20 text-white placeholder:text-slate-400 focus:border-[#6FC4E3] focus:outline-none text-[15px]"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[15px] font-semibold transition-colors cursor-pointer"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>

                  {submitted && (
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-white text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check size={15} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={15} aria-hidden="true" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <p className="text-[13px] text-slate-400">
                  {submitted
                    ? `Email draft prepared for ${SECRETARIAT_CONTACT.emails[1]}. If your mail app did not open, copy the brief and send it directly.`
                    : `Submitting opens your email client pre-addressed to ${SECRETARIAT_CONTACT.emails[1]}.`}
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* SECTION 2: PARTNERS (Exact Partner Data Repeated from Home Page) */}
        <section
          id="partners"
          className="scroll-mt-24 py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624]"
        >
          <div className="max-w-[1520px] mx-auto space-y-8">
            <div className="space-y-2 max-w-2xl">
              <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
                Partners
              </h2>
              <p className="bv-body text-[#475467] dark:text-zinc-300">
                Grounded in Bennett University and the Centre for Innovation &amp; Entrepreneurship&apos;s verified academic, government, and ecosystem network.
              </p>
            </div>

            <div
              data-bv-reveal="stagger-group"
              className="space-y-6 border-t border-[#E2E6EE] dark:border-zinc-800 pt-6"
            >
              {BENNOVATE_PARTNER_GROUPS.map((group) => (
                <div
                  key={group.category}
                  data-bv-stagger-item=""
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 border-b last:border-b-0 border-[#E2E6EE] dark:border-zinc-800 items-center"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <h3 className="text-[17.5px] font-bold text-[#101828] dark:text-white">
                      {group.category}
                    </h3>
                    <p className="text-[14px] text-[#475467] dark:text-zinc-400">
                      {group.note}
                    </p>
                  </div>
                  <div
                    className={`lg:col-span-8 grid ${
                      group.items.length === 2
                        ? "grid-cols-1 sm:grid-cols-2"
                        : "grid-cols-2 sm:grid-cols-3"
                    } gap-4 items-start`}
                  >
                    {group.items.map((partner) => {
                      const isWidePair = group.items.length === 2;
                      return (
                        <div
                          key={partner.name}
                          className="flex flex-col items-center gap-2 w-full"
                        >
                          <div
                            className={`w-full bg-white border border-[#E2E6EE] rounded-lg flex items-center justify-center ${
                              isWidePair
                                ? "h-[108px] px-5 sm:px-7 py-4"
                                : "h-[92px] px-6 py-4"
                            }`}
                          >
                            <img
                              src={partner.logo}
                              alt={partner.name}
                              className={
                                isWidePair
                                  ? "max-h-[68px] max-w-full w-auto h-auto object-contain"
                                  : "max-h-[54px] max-w-[160px] w-full h-full object-contain"
                              }
                              loading="lazy"
                            />
                          </div>
                          <div className="text-[13px] font-medium text-center text-[#475467] dark:text-zinc-300 leading-snug">
                            {partner.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </BennovateLayout>
  );
}
