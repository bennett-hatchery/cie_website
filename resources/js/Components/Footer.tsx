"use client";

import React from "react";
import { Link } from "@inertiajs/react";
import { Mail, Phone, MapPin, ExternalLink, Shield } from "lucide-react";
import { Linkedin, Instagram } from "@/Components/BrandIcons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative bg-slate-950 text-slate-350 pt-16 pb-8 border-t border-slate-900/60 overflow-hidden">
      {/* Top Multi-tone Gradient Border */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C41230] via-50% via-[#003087] to-transparent opacity-90" />
      {/* Top Ambient Dual Glow */}
      <div className="absolute top-0 left-1/3 -translate-x-1/2 w-1/2 h-20 bg-[radial-gradient(ellipse_at_top,rgba(196,18,48,0.18),transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 right-1/3 translate-x-1/2 w-1/2 h-20 bg-[radial-gradient(ellipse_at_top,rgba(0,48,135,0.25),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">

          {/* Brand Column */}
          <div className="space-y-4 lg:pr-8 lg:border-r lg:border-gradient-to-b relative group">
            <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-800/80 to-transparent" />
            <span className="font-extrabold text-2xl tracking-tight block">
              <span className="text-[#C41230]">CIE </span>
              <span className="text-white">Bennett</span>
              <span className="text-blue-400 font-light text-base ml-1.5 border-l border-slate-800 pl-2 inline">Hatchery</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed">
              Serving as the central catalyst for innovation, entrepreneurship, and startup incubation at Bennett University. Empowering the next generation of global builders.
            </p>
            <div className="flex space-x-3 pt-2">
              <a
                href="https://www.linkedin.com/company/bennett-hatchery-bu"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-slate-900/90 border border-slate-800 hover:border-[#C41230] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-[0_0_12px_rgba(196,18,48,0.4)]"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://www.instagram.com/hatchery_bennett"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-slate-900/90 border border-slate-800 hover:border-[#C41230] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-[0_0_12px_rgba(196,18,48,0.4)]"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:px-4 relative">
            <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-800/80 to-transparent" />
            <div className="flex items-center gap-2 mb-6">
              <div className="h-4 w-[3px] rounded-full bg-gradient-to-b from-[#C41230] to-[#003087]" />
              <h3 className="text-white font-bold text-sm tracking-wider uppercase">
                About & Ecosystem
              </h3>
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  CIE Home
                </Link>
              </li>
              <li>
                <Link href="/bhf/about" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  BHF Incubation
                </Link>
              </li>
              <li>
                <Link href="/bhf/governance" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  Governance & Leadership
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  Startup Portfolio
                </Link>
              </li>
              <li>
                <Link href="/bhf/hum-club" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  HUM Club
                </Link>
              </li>
              <li>
                <Link href="/bhf/external-mentors" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  External Mentors
                </Link>
              </li>
              <li>
                <Link href="/bhf/service-providers" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  Service Providers & Perks
                </Link>
              </li>
              <li>
                <Link href="/bhf/partners" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mr-2.5 group-hover:scale-150 transition-transform"></span>
                  Government & VC Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:px-4 relative">
            <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-800/80 to-transparent" />
            <div className="flex items-center gap-2 mb-6">
              <div className="h-4 w-[3px] rounded-full bg-gradient-to-b from-[#C41230] to-[#003087]" />
              <h3 className="text-white font-bold text-sm tracking-wider uppercase">
                Programs & Opportunities
              </h3>
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/programs/pre-incubation" className="text-slate-400 hover:text-white transition-colors flex items-center">
                  Pre-Incubation (EBC)
                </Link>
              </li>
              <li>
                <Link href="/programs/incubation" className="text-slate-400 hover:text-white transition-colors flex items-center">
                  Incubation Track
                </Link>
              </li>
              <li>
                <Link href="/opportunities/internal" className="text-slate-400 hover:text-white transition-colors flex items-center">
                  Internal Grants & Seed Capital
                </Link>
              </li>
              <li>
                <Link href="/opportunities/external" className="text-slate-400 hover:text-white transition-colors flex items-center">
                  External Opportunities & Hackathons
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-slate-400 hover:text-white transition-colors">
                  BU Events & Bootcamps
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-slate-400 hover:text-white transition-colors">
                  News & Summits
                </Link>
              </li>
              <li>
                <Link href="/bhf/resource-centre" className="text-slate-400 hover:text-white transition-colors">
                  Resources Centre
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:pl-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-4 w-[3px] rounded-full bg-gradient-to-b from-[#C41230] to-[#003087]" />
              <h3 className="text-white font-bold text-sm tracking-wider uppercase">
                Contact CIE
              </h3>
            </div>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#C41230] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Centre for Innovation & Entrepreneurship,<br />
                  C-Block, Bennett University,<br />
                  Plot Nos 8-11, TechZone II,<br />
                  Greater Noida, Uttar Pradesh 201310
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-[#C41230] flex-shrink-0" />
                <a href="mailto:bennetthatchery@bennett.edu.in" className="hover:text-white transition-colors">
                  bennetthatchery@bennett.edu.in
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-[#C41230] flex-shrink-0" />
                <span className="hover:text-white transition-colors">
                  +91-120-7199300 (Ext. 245)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Credits */}
        <div className="relative py-2">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C41230]/40 via-50% via-[#003087]/40 to-transparent" />
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 pt-3">
          <p>© {currentYear} Centre for Innovation & Entrepreneurship (CIE), Bennett University. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0 flex flex-wrap items-center justify-center md:justify-end gap-1.5 text-slate-400">
            <span>Made by</span>
            <a
              href="https://www.linkedin.com/in/saurabh-singh-bu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-400 hover:text-white font-semibold cursor-pointer transition-colors duration-200 hover:underline"
            >
              Saurabh Singh
            </a>
            <span>&</span>
            <a
              href="https://www.linkedin.com/in/theayushtandon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-400 hover:text-white font-semibold cursor-pointer transition-colors duration-200 hover:underline"
            >
              Ayush Tandon
            </a>
            <span className="text-slate-400">(Bennett University Students)</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
