import React, { useEffect, useRef, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { INTEREST_FORM_URL } from "@/data/bennovate/manifesto";

interface BennovateNavbarProps {
  heroOverlay?: boolean;
}

interface NavGroup {
  id: string;
  label: string;
  href: string;
  matchPrefixes: string[];
  children?: { label: string; href: string }[];
}

const NAV_ITEMS: NavGroup[] = [
  {
    id: "summit",
    label: "The Summit",
    href: "/events/Bennovate/about",
    matchPrefixes: ["/events/Bennovate/about"],
    children: [
      { label: "Vision & Thesis", href: "/events/Bennovate/about" },
      { label: "Why India & Outcomes", href: "/events/Bennovate/about#outcomes" },
    ],
  },
  {
    id: "agenda",
    label: "Agenda",
    href: "/events/Bennovate/programme",
    matchPrefixes: ["/events/Bennovate/programme", "/events/Bennovate/agenda"],
    children: [
      { label: "Full Agenda", href: "/events/Bennovate/programme" },
      { label: "Delegate", href: "/events/Bennovate/programme?agenda=delegate" },
      { label: "Expo and Competition", href: "/events/Bennovate/programme?agenda=expo" },
    ],
  },
  {
    id: "people",
    label: "People",
    href: "/events/Bennovate/leadership",
    matchPrefixes: ["/events/Bennovate/leadership"],
  },
  {
    id: "partners",
    label: "Partners",
    href: "/events/Bennovate/partners",
    matchPrefixes: ["/events/Bennovate/partners"],
    children: [
      { label: "Partnership", href: "/events/Bennovate/partners#partnership" },
      { label: "Partners", href: "/events/Bennovate/partners#partners" },
    ],
  },
  {
    id: "attend",
    label: "Attend",
    href: "/events/Bennovate/attend",
    matchPrefixes: ["/events/Bennovate/attend", "/events/Bennovate/participate"],
    children: [
      { label: "Passes & Fees", href: "/events/Bennovate/attend#passes" },
      { label: "Startup Expo", href: "/events/Bennovate/attend#expo" },
      { label: "Competitions & Pitch Cup", href: "/events/Bennovate/attend#competitions" },
      { label: "Plan Your Visit & FAQs", href: "/events/Bennovate/attend#plan-your-visit" },
    ],
  },
  {
    id: "past-editions",
    label: "Past Editions",
    href: "/events/Bennovate/legacy",
    matchPrefixes: ["/events/Bennovate/legacy"],
  },
];

export default function BennovateNavbar({
  heroOverlay = false,
}: BennovateNavbarProps) {
  const { url } = usePage();
  const pathname = url.split("?")[0];

  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  const navWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const dark = stored ? stored === "dark" : false;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navWrapRef.current && !navWrapRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Lock background scroll while mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    const lenis = (window as { __lenis?: { stop?: () => void; start?: () => void } }).__lenis;
    lenis?.stop?.();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start?.();
    };
  }, [mobileOpen]);

  const overDarkHero = heroOverlay && !isScrolled && !mobileOpen && !openDropdown;

  return (
    <div
      ref={navWrapRef}
      className="fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300"
    >
      <nav
        aria-label="Bennovate 5.0 Navigation"
        className={`w-full transition-colors duration-300 ${
          overDarkHero
            ? "bg-[#02050B]/80 backdrop-blur-md text-white border-b border-white/10"
            : "bg-white/95 dark:bg-[#070B12]/95 backdrop-blur-md text-[#101828] dark:text-white border-b border-[#E2E6EE] dark:border-zinc-800 shadow-[0_4px_24px_-12px_rgba(9,20,38,0.12)]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Back to CIE + Bennovate Summit Mark */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link
              href="/"
              className={`inline-flex items-center px-2.5 py-1.5 text-[12px] sm:text-[13px] font-semibold tracking-tight rounded-md border transition-colors shrink-0 ${
                overDarkHero
                  ? "border-white/20 text-zinc-200 hover:bg-white/10 hover:text-white"
                  : "border-[#D0D5DD] dark:border-zinc-700 text-[#475467] dark:text-zinc-300 hover:border-[#142A50] hover:text-[#142A50] dark:hover:text-white"
              }`}
            >
              Back to CIE
            </Link>

            <span
              className={`hidden sm:inline-block h-5 w-px ${
                overDarkHero ? "bg-white/20" : "bg-[#D0D5DD] dark:bg-zinc-700"
              }`}
              aria-hidden="true"
            />

            <Link
              href="/events/Bennovate"
              className="flex items-baseline gap-2 shrink-0 group"
            >
              <span className="text-[16px] sm:text-[18px] font-extrabold tracking-[-0.03em] uppercase">
                BENNOVATE{" "}
                <span className="text-[#A42135] dark:text-rose-400">5.0</span>
              </span>
              <span
                className={`hidden xl:inline text-[12px] font-medium ${
                  overDarkHero ? "text-zinc-300" : "text-[#475467] dark:text-zinc-400"
                }`}
              >
                25–27 Feb 2027
              </span>
            </Link>
          </div>

          {/* Center: 6 Primary Microsite Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchPrefixes.some((p) =>
                pathname.toLowerCase().startsWith(p.toLowerCase())
              );
              const isOpen = openDropdown === item.id;

              if (!item.children) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`px-3.5 py-2 text-[14px] font-semibold tracking-[-0.01em] rounded-md transition-colors whitespace-nowrap ${
                      isActive
                        ? overDarkHero
                          ? "bg-white/15 text-white"
                          : "bg-[#091426] text-white dark:bg-white dark:text-[#091426]"
                        : overDarkHero
                          ? "text-zinc-200 hover:text-white hover:bg-white/10"
                          : "text-[#101828] dark:text-zinc-200 hover:bg-[#F5F6F8] dark:hover:bg-zinc-800/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-semibold tracking-[-0.01em] rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      isActive || isOpen
                        ? overDarkHero
                          ? "bg-white/15 text-white"
                          : "bg-[#091426] text-white dark:bg-white dark:text-[#091426]"
                        : overDarkHero
                          ? "text-zinc-200 hover:text-white hover:bg-white/10"
                          : "text-[#101828] dark:text-zinc-200 hover:bg-[#F5F6F8] dark:hover:bg-zinc-800/70"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    data-open={isOpen}
                    aria-hidden={!isOpen}
                    className="bv-dropdown-menu absolute left-0 top-full mt-2 w-[250px] bg-white dark:bg-[#0E1624] border border-[#E2E6EE] dark:border-zinc-800 shadow-2xl rounded-lg p-1.5 z-50 text-[#101828] dark:text-white"
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3.5 py-2.5 rounded-md text-[14px] font-semibold text-[#101828] dark:text-white hover:bg-[#F5F6F8] dark:hover:bg-zinc-800/70 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Theme Toggle + Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
                overDarkHero
                  ? "border-white/20 text-zinc-200 hover:bg-white/10 hover:text-white"
                  : "border-[#E2E6EE] dark:border-zinc-700 text-[#475467] dark:text-zinc-300 hover:bg-[#F5F6F8] dark:hover:bg-zinc-800"
              }`}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[14px] font-semibold tracking-tight transition-colors whitespace-nowrap"
            >
              Register Now
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
                overDarkHero
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-[#E2E6EE] dark:border-zinc-700 text-[#101828] dark:text-white hover:bg-[#F5F6F8] dark:hover:bg-zinc-800"
              }`}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Height Accessible Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        data-open={mobileOpen}
        className="bv-mobile-drawer lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 z-40 bg-white dark:bg-[#070B12] text-[#101828] dark:text-white overflow-y-auto px-5 py-6 flex flex-col justify-between gap-8 border-t border-[#E2E6EE] dark:border-zinc-800"
      >
          <div className="divide-y divide-[#E2E6EE] dark:divide-zinc-800">
            <Link
              href="/events/Bennovate"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between py-4 text-[20px] font-bold tracking-tight"
            >
              <span>Summit Home</span>
            </Link>

            {NAV_ITEMS.map((item) => {
              const expanded = mobileExpanded === item.id;
              if (!item.children) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 text-[20px] font-bold tracking-tight"
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              }
              return (
                <div key={item.id} className="py-2">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className="w-full min-h-[48px] flex items-center justify-between py-2 text-[20px] font-bold tracking-tight text-left cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    data-open={expanded}
                    aria-hidden={!expanded}
                    className="bv-collapse"
                  >
                    <div className="bv-collapse-inner">
                      <div className="pl-3 pb-3 space-y-2 border-l border-[#E2E6EE] dark:border-zinc-800 ml-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            tabIndex={mobileOpen && expanded ? 0 : -1}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-[16px] font-medium text-[#475467] dark:text-zinc-300 hover:text-[#A42135]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-4 pt-4 border-t border-[#E2E6EE] dark:border-zinc-800">
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[16px] font-semibold"
            >
              Register Now
            </a>
            <div className="flex items-center justify-between text-[13px] text-[#475467] dark:text-zinc-400">
              <span>25–27 February 2027, Delhi NCR</span>
              <Link
                href="/"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="font-semibold underline"
              >
                Back to CIE
              </Link>
            </div>
          </div>
      </div>
    </div>
  );
}
