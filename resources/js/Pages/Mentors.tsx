import React, { useState, useRef } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Filter, Mail, Award, Briefcase } from "lucide-react";
import { Linkedin } from "@/Components/BrandIcons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Mentor {
  id: number;
  name: string;
  role: string;
  organization: string;
  category: "Leadership" | "Incubation" | "Venture Capital & Angel" | "Technical & IP";
  bio: string;
  expertise: string[];
  image: string;
  email?: string;
  linkedin?: string;
}

const mentorsList: Mentor[] = [
  {
    id: 1,
    name: "Prof. Sidharth Shankar Tripathy",
    role: "Director & Chief Mentor",
    organization: "Centre for Innovation & Entrepreneurship",
    category: "Leadership",
    bio: "Serial entrepreneur, Harvard alumnus, and Co-founder of Indian School of Entrepreneurship. Leading CIE with a vision to build & scale high-impact student ventures.",
    expertise: ["Venture Building", "Strategy", "Fundraising", "Academic Innovation"],
    image: "/assets/Team/sidharth shankar.png",
    email: "sidharth.tripathy@bennett.edu.in",
    linkedin: "https://linkedin.com/in/sidharth-tripathy-b10bb61"
  },
  {
    id: 2,
    name: "Mr. Manish Mathur",
    role: "Head Incubation",
    organization: "Bennett Hatchery Foundation",
    category: "Incubation",
    bio: "Decades of executive and incubation experience guiding startups from proof-of-concept to market readiness and investor traction.",
    expertise: ["Incubation Management", "Business Models", "Go-To-Market", "Investor Readiness"],
    image: "/assets/Team/Manish Mathur.jpg",
    email: "manish.mathur@bennett.edu.in",
    linkedin: "https://linkedin.com/in/manish-mathur-2782b437"
  },
  {
    id: 3,
    name: "Ms. Archana Bharti",
    role: "Assistant Manager",
    organization: "Bennett Hatchery Foundation",
    category: "Incubation",
    bio: "Archana manages social entrepreneurship and CSR initiatives, focusing on institutional partnerships, funding opportunities, programme development and stakeholder engagement. Her work supports inclusive entrepreneurship, impact-driven ventures and sustainable community development through strategic collaborations.",
    expertise: ["Social Entrepreneurship", "CSR Initiatives", "Institutional Partnerships", "Stakeholder Engagement"],
    image: "/assets/Team/archana-bharti.jpg",
    email: "Archana.bharti@bennett.edu.in",
    linkedin: "https://www.linkedin.com/in/archanabharti/",
  },
  {
    id: 4,
    name: "Mr. Shubham Awasthi",
    role: "Assistant Manager",
    organization: "Bennett Hatchery Foundation",
    category: "Incubation",
    bio: "Organizer of flagship bootcamps and ecosystem outreach, supporting incubates through networking, workshops, and cohort management.",
    expertise: ["Cohort Management", "Ecosystem Outreach", "Bootcamps", "Student Mentorship"],
    image: "/assets/Team/SHUBHAM AWASTHI.jpg",
    email: "shubham.awasthi@bennett.edu.in",
    linkedin: "https://linkedin.com/in/shubham-awasthi-89434854"
  }
];

export default function MentorsPage({ mentors, siteContents }: { mentors?: Mentor[]; siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const effectiveMentors = (mentors && mentors.length > 0) ? mentors : mentorsList;

  const heroBadge = siteContents?.['mentors.banner.badge'] || "Advisory & Ecosystem";
  const heroTitle = siteContents?.['mentors.banner.title'] || "Mentors & Advisors";
  const heroSubtitle = siteContents?.['mentors.banner.subtitle'] || "Industry leaders, venture capitalists, technical architects, and experienced founders guiding Bennett Hatchery incubates to scale.";
  const heroImage = siteContents?.['mentors.banner.image'] || "/assets/Mentors/mentors-banner.jpg";

  useGSAP(
    () => {
      gsap.fromTo(
        ".mentor-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".mentor-grid",
            start: "top 85%",
            once: true,
          }
        }
      );
    },
    { scope: containerRef, dependencies: [searchQuery, selectedCategory, effectiveMentors] }
  );

  const categories = ["All", "Leadership", "Incubation"];

  const filteredMentors = effectiveMentors.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (Array.isArray(m.expertise) && m.expertise.some((e) => e.toLowerCase().includes(searchQuery.toLowerCase())));
    const matchesCat = selectedCategory === "All" || m.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors">
      <Navbar />

      <main className="flex-1">
        {/*  HERO  */}
        <section className="relative min-h-[50vh] flex flex-col justify-end overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: `url('${heroImage}')`,
              opacity: 0.35
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent z-10" />
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#C41230]" />

          <div className="relative z-20 w-full px-4 sm:px-12 lg:px-24 pb-12 sm:pb-16 pt-24 sm:pt-36">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-widest backdrop-blur-md mb-3 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C41230]" /> {heroBadge}
            </div>
            <h1 className="text-3xl sm:text-6xl md:text-7xl font-serif font-bold text-white leading-[1.1] tracking-tight max-w-5xl mb-3 sm:mb-4 break-words">
              {heroTitle}
            </h1>
            <p className="text-xs sm:text-lg text-white/80 leading-relaxed font-light max-w-2xl">
              {heroSubtitle}
            </p>
          </div>
        </section>

        {/*  SEARCH & FILTERS  */}
        <section className="py-10 px-6 sm:px-12 lg:px-24 w-full border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Search mentors by name, domain, skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-medium text-zinc-900 dark:text-white focus:outline-none focus:border-[#C41230]"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#003087] text-white shadow-sm"
                      : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/*  MENTOR GRID  */}
        <section className="py-8 sm:py-12 px-6 sm:px-12 lg:px-24 w-full">
          {filteredMentors.length > 0 ? (
            <div className="mentor-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredMentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="mentor-card group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Card Header & Avatar */}
                  <div>
                    <div className="relative h-64 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.name)}&size=512&background=e2e8f0&color=333`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md text-[#C41230] px-2.5 py-1 rounded-full border border-white/20">
                        {mentor.category}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white leading-tight mb-1">
                        {mentor.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#003087] dark:text-blue-400 mb-0.5">
                        {mentor.role}
                      </p>
                      <p className="text-[11px] font-medium text-zinc-400 mb-3">
                        {mentor.organization}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3 mb-4 font-light">
                        {mentor.bio}
                      </p>

                      {/* Expertise Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                        {Array.isArray(mentor.expertise) && mentor.expertise.map((exp, i) => (
                          <span key={i} className="text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md">
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Links */}
                  {(mentor.email || mentor.linkedin) && (
                    <div className="p-4 bg-zinc-50 dark:bg-zinc-950/60 border-t border-zinc-100 dark:border-zinc-800 flex gap-3">
                      {mentor.email && (
                        <a
                          href={`mailto:${mentor.email}`}
                          className="text-zinc-400 hover:text-[#C41230] transition-colors p-1"
                          title="Email"
                        >
                          <Mail size={16} />
                        </a>
                      )}
                      {mentor.linkedin && (
                        <a
                          href={mentor.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-400 hover:text-[#0077b5] transition-colors p-1"
                          title="LinkedIn"
                        >
                          <Linkedin size={16} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
              <p className="text-zinc-500 font-medium text-sm">No mentors found matching "{searchQuery}".</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
