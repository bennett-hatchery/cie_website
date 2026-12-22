"use client";

import React, { useRef, useState, useMemo } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import NewsModal, { NewsArticle } from "@/Components/NewsModal";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  Calendar,
  User,
  Tag,
  Search,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Sparkles,
  X,
  Clock,
  Building2,
  Newspaper,
  CalendarDays
} from "lucide-react";

interface NewsPageProps {
  news: NewsArticle[];
  siteContents?: Record<string, string>;
}

export default function NewsPage({ news = [], siteContents = {} }: NewsPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const heroTitle = siteContents?.["news.banner.title"] || "Ecosystem News";
  const heroSubtitle =
    siteContents?.["news.banner.subtitle"] ||
    "Read the latest startup milestones, grant victories, corporate MoUs, and national press features from Bennett Hatchery.";
  const heroImage =
    siteContents?.["news.banner.image"] ||
    "/Banners/News/Global.png";

  // Dynamic Categories
  const rawCategories = useMemo(() => {
    return Array.from(new Set(news.map((item) => item.category).filter(Boolean)));
  }, [news]);

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category.toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.author && item.author.toLowerCase().includes(q)) ||
        item.date.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [news, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-reveal",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 }
      );
    },
    { scope: containerRef }
  );

  useGSAP(
    () => {
      gsap.fromTo(
        ".news-card-item",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" }
      );
    },
    { scope: containerRef, dependencies: [searchQuery, selectedCategory] }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head title="Ecosystem News | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO HEADER SECTION - MATCHES CAREERS & INTERNSHIPS     */}
        {/* ========================================================= */}
        <section className="relative min-h-[42vh] sm:min-h-[48vh] lg:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-8 sm:pb-14 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="Bennett Ecosystem News Banner"
            />
            {/* Natural Left-to-Right Dark Overlay matching Internships */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(9, 9, 11, 0.98) 0%, rgba(9, 9, 11, 0.95) 25%, rgba(9, 9, 11, 0.85) 45%, rgba(9, 9, 11, 0.65) 65%, rgba(9, 9, 11, 0.45) 85%, rgba(9, 9, 11, 0.35) 100%)",
              }}
            />
            <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
          </div>

          <div className="relative z-30 w-full max-w-full px-4 sm:px-12 lg:px-24 flex flex-col items-start text-left mt-16 sm:mt-28">
            {/* Horizontal Red Brand Bar */}
            <div className="w-12 sm:w-16 h-1 sm:h-1.5 bg-[#C41230] mb-3 sm:mb-5 hero-reveal" />

            {/* Title with Bennett Red Accent */}
            <h1 className="hero-reveal text-2xl sm:text-5xl lg:text-[4.2rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight max-w-5xl mb-3 sm:mb-5 break-words [overflow-wrap:anywhere]">
              Ecosystem News <br />
              <span className="text-[#C41230] dark:text-red-400">& Press Coverage.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-reveal text-xs sm:text-base lg:text-lg text-white/90 font-light max-w-3xl leading-relaxed">
              {heroSubtitle}
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. DYNAMIC FILTER, SEARCH & TRACK TABS                    */}
        {/* ========================================================= */}
        <section className="bg-zinc-50/70 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-800 transition-colors py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
              {/* Search Bar */}
              <div className="relative w-full md:w-80 lg:w-96">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, topics, founders..."
                  className="block w-full pl-10 pr-9 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#003087] dark:focus:ring-blue-500 font-medium transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* Reset Action */}
              {(selectedCategory !== "all" || searchQuery) && (
                <div className="flex items-center gap-3 self-stretch md:self-auto justify-end">
                  <button
                    onClick={resetFilters}
                    className="text-xs font-semibold text-[#C41230] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <X size={12} /> Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Quick Track Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3.5 pb-1 custom-scrollbar">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 shrink-0 mr-1">
                News Track:
              </span>
              {[
                { id: "all", label: `All Releases (${news.length})` },
                ...rawCategories.map((c) => ({
                  id: c.toLowerCase(),
                  label: `${c} (${news.filter((n) => n.category.toLowerCase() === c.toLowerCase()).length})`,
                })),
              ].map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${isActive
                        ? "bg-[#003087] text-white shadow-xs scale-[1.02]"
                        : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. NEWS CARDS (MATCHES INTERNSHIPS CARD SYSTEM)           */}
        {/* ========================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          {/* Header Info Line */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-8 border-b border-zinc-200 dark:border-zinc-800 gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white">
                Editorial Releases & Coverage Desk
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                Showing <span className="font-semibold text-zinc-900 dark:text-zinc-200">{filteredNews.length}</span> news articles available across Bennett University Hatchery
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
              <span>Official press and media announcements</span>
            </div>
          </div>

          {news.length === 0 ? (
            <div className="bg-zinc-50 dark:bg-zinc-900/60 rounded-3xl p-12 sm:p-16 text-center border border-zinc-200 dark:border-zinc-800 max-w-2xl mx-auto my-8">
              <Newspaper size={44} className="mx-auto text-zinc-400 dark:text-zinc-500 mb-4 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-zinc-900 dark:text-white">
                No News Articles Published Yet
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-md mx-auto leading-relaxed">
                Official press coverage, founder milestones, and venture announcements will appear here as stories are published by the CIE editorial desk.
              </p>
            </div>
          ) : filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {filteredNews.map((item) => (
                <div
                  key={item.id}
                  className="news-card-item group relative bg-white dark:bg-zinc-900 border-2 border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-7 sm:p-8 flex flex-col justify-between hover:border-[#003087] dark:hover:border-blue-600 hover:shadow-xl hover:shadow-blue-950/5 dark:hover:shadow-blue-950/20 transition-all duration-300"
                >
                  <div>
                    {/* Top Row: Category Pill + Date Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-blue-50 text-[#003087] dark:bg-blue-950/50 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40">
                        {item.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                        <CalendarDays size={12} className="shrink-0 text-[#C41230]" />
                        <span>Date: {item.date}</span>
                      </span>
                    </div>

                    {/* Article Image Banner */}
                    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-800">
                      <img
                        src={item.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80"}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80";
                        }}
                      />
                    </div>

                    {/* Headline */}
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-zinc-900 dark:text-white group-hover:text-[#003087] dark:group-hover:text-blue-400 transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>

                    {/* Author & Read Time Metadata Chips */}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      {item.author && (
                        <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 font-bold">
                          <User size={13} className="text-[#003087] dark:text-blue-400 shrink-0" />
                          <span>By {item.author}</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} className="text-zinc-400 shrink-0" />
                        <span>~{Math.max(1, Math.ceil(item.content.split(/\s+/).length / 180))} min read</span>
                      </span>
                    </div>

                    {/* Excerpt */}
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal line-clamp-3">
                      {item.content}
                    </p>
                  </div>

                  {/* Bottom Row: Read Action */}
                  <div className="pt-5 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 dark:text-zinc-500 block">
                        Media Classification
                      </span>
                      <span className="font-serif font-black text-lg sm:text-xl text-[#C41230] dark:text-red-400 block mt-0.5">
                        {item.category}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedArticle(item)}
                      className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-all shadow-sm group/btn shrink-0 cursor-pointer"
                    >
                      <span>Read Story</span>
                      <ChevronRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-50 dark:bg-zinc-900/60 rounded-3xl p-12 sm:p-16 text-center border border-zinc-200 dark:border-zinc-800 max-w-2xl mx-auto my-8">
              <Sparkles size={40} className="mx-auto text-zinc-400 mb-4 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-xl text-zinc-900 dark:text-white">
                No matching news articles found
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                Try searching for other keywords or clearing the category filter.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Modal View for Full Article Reading */}
      <NewsModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />

      <Footer />
    </div>
  );
}
