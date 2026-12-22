import React, { useState, useRef, useEffect } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Mail, Maximize, X } from "lucide-react";
import PartnerImageFrame from "@/Components/PartnerImageFrame";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Bennett University brand colors
const BENNETT_RED = "#C41230";
const BENNETT_NAVY = "#003087";

const workItems = [
  { title: "School of Inclusive Entrepreneurship", subtitle: "SoIE", description: "Empowering aspiring entrepreneurs through inclusive education, innovation, and entrepreneurial skill development, ensuring opportunities for learners from diverse backgrounds.", linkText: "Explore SoIE", linkUrl: "/sie" },
  { title: "Bennett Hatchery Foundation", subtitle: "Where Startups Take Flight", description: "Developing Entrepreneurial Leaders for a Changing World. A startup incubator supporting innovators with incubation, mentorship, funding access, industry connections, and resources to transform ideas into scalable ventures.", linkText: "Discover BHF", linkUrl: "/bhf/about" },
  { title: "Centre for Corporate Innovation", subtitle: "CCI", description: "Bridging academia and industry by fostering innovation, corporate partnerships, executive learning, and collaborative solutions for business growth and transformation.", linkText: "Learn about CCI", linkUrl: "/cci" },
  { title: "Centre for Social Entrepreneurship & CSR", subtitle: "CSE & CSR", description: "Promoting sustainable and impact-driven entrepreneurship by supporting ventures that address social, environmental, and community challenges.", linkText: "Explore CSE & CSR", linkUrl: "/cse" },
  { title: "Bennett High School Entrepreneurship", subtitle: "BHSEC Collaborative", description: "Inspiring entrepreneurial thinking among school students through experiential learning, mentorship, innovation challenges, and startup-focused programs.", linkText: "View BHSEC", linkUrl: "/bse" },
  { title: "Academy of Entrepreneurial Teaching & Transformative Learning", subtitle: "AETTL", description: "Enabling educators to integrate entrepreneurship into teaching through faculty development, innovative pedagogies, and transformative learning practices that nurture future-ready talent.", linkText: "Learn about AETTL", linkUrl: "/aettl" },
];

const impactTabs = [
  {
    title: "Academy of Entrepreneurial Teaching & Transformative Learning",
    images: ["/assets/Impact/AITTL1.jpg", "/assets/Impact/AITTL 2.jpg"],
    shortDesc: "Enabling educators to integrate entrepreneurship into teaching through innovative pedagogies.",
    fullDesc: (
      <>
        <p>Enabling educators to integrate entrepreneurship into teaching through faculty development, innovative pedagogies, and transformative learning practices that nurture future-ready talent.</p>
      </>
    )
  },
  {
    title: "CEOs of the Future",
    images: ["/assets/Impact/CEOs of the Future - 1.png", "/assets/Impact/CEO 2.jpg", "/assets/Impact/CEO 3.JPG"],
    shortDesc: "A flagship program for Class 11 and 12 students that nurtures innovation, entrepreneurship, and leadership.",
    fullDesc: (
      <>
        <p className="mb-4">CEOs of the Future is a flagship program for Class 11 and 12 students that nurtures innovation, entrepreneurship, and leadership.</p>
        <p>Through hands-on learning, mentorship, and real-world problem-solving, students develop the confidence and skills to become future innovators and business leaders.</p>
      </>
    )
  },
  {
    title: "Immersion Programs",
    images: ["/assets/Impact/Immersion Program.jpg"],
    shortDesc: "Experience entrepreneurship beyond the classroom through curated immersion programmes across leading innovation ecosystems.",
    fullDesc: (
      <>
        <p className="mb-4">Experience entrepreneurship beyond the classroom through carefully curated immersion programmes across leading innovation ecosystems in India and abroad. Participants engage with startups, incubators, corporates, research institutions, investors, and entrepreneurs to gain first-hand exposure to innovation, technology, and business creation.</p>
        <p className="mb-6">These experiential learning journeys combine industry visits, workshops, networking opportunities, and cultural exposure to broaden perspectives, build global competencies, and inspire entrepreneurial thinking.</p>
        <h4 className="font-bold text-[#C41230] mb-3">Key Highlights</h4>
        <ul className="list-disc pl-5 space-y-1 text-zinc-700 dark:text-zinc-300">
          <li>National & international innovation ecosystem visits</li>
          <li>Startup, incubator and corporate interactions</li>
          <li>Industry and academic collaborations</li>
          <li>Global entrepreneurship exposure</li>
          <li>Experiential and cross-cultural learning</li>
        </ul>
      </>
    )
  },
  {
    title: "Thought Leadership",
    images: ["/assets/Impact/Thought Leadership.jpg"],
    shortDesc: "Advancing entrepreneurial thinking through research, publications, policy dialogues, conferences, and expert forums.",
    fullDesc: (
      <>
        <p className="mb-4">The Centre for Innovation & Entrepreneurship serves as a platform for advancing entrepreneurial thinking through research, publications, policy dialogues, conferences, and expert forums. We bring together leaders from academia, industry, government, and the startup ecosystem to shape conversations around innovation, entrepreneurship, and the future of work.</p>
        <p className="mb-6">Through white papers, research studies, leadership talks, roundtables, podcasts, and knowledge events, we aim to influence policy, inspire practice, and contribute to building a vibrant innovation ecosystem.</p>
        <h4 className="font-bold text-[#C41230] mb-3">Key Highlights</h4>
        <ul className="list-disc pl-5 space-y-1 text-zinc-700 dark:text-zinc-300">
          <li>Research publications and white papers</li>
          <li>Leadership talks and keynote sessions</li>
          <li>Conferences, roundtables and policy dialogues</li>
          <li>Industry and academic collaborations</li>
          <li>Knowledge sharing and ecosystem development</li>
        </ul>
      </>
    )
  },
];

const newsItems = [
  { date: "Oct 10, 2026", title: "CIE Bennett Cohort 2026 Seeding Opportunity", description: "Applications open for milestone seed grants up to ₹10 Lakhs. Teams receive sandbox lab credits and co-working access.", linkUrl: "/opportunities", image: "/assets/news and events/Ideathon.JPG" },
  { date: "Sep 24, 2026", title: "MoU Signed with Major Angel Investor Network", description: "A new co-investment pipeline for rapid commercialisation contracts and procurement POCs for advanced incubated cohorts.", linkUrl: "/news", image: "/assets/news and events/Internship Fair.JPG" },
  { date: "Aug 18, 2026", title: "CIE Hatchery Pitch Day 2026 Results", description: "Ten hardware and SaaS startups presented to deeptech VCs, securing milestone verification and follow-on interest.", linkUrl: "/events", image: "/assets/news and events/Startup Showcase.JPG" },
];

const sponsors = [
  { name: "Amazon AWS", image: "/assets/Our Partners/Amazon-AWS.jpg" },
  { name: "Bhaskar", image: "/assets/Our Partners/Bhaskar logo.png" },
  { name: "Fluid Venture", image: "/assets/Our Partners/Fluid-Venture.jpg" },
  { name: "IIC", image: "/assets/Our Partners/IIC logo.png" },
  { name: "ISBA", image: "/assets/Our Partners/ISBA.jpg" },
  { name: "MQDC", image: "/assets/Our Partners/MQDC.jpg" },
  { name: "Mathworks", image: "/assets/Our Partners/Mathworks.png" },
  { name: "Mr. Professional", image: "/assets/Our Partners/Mr.-Professional.jpg" },
  { name: "Notion", image: "/assets/Our Partners/Notion.jpg" },
  { name: "PayU Money", image: "/assets/Our Partners/PayU-Money.jpg" },
  { name: "Paytm", image: "/assets/Our Partners/Paytm-.jpg" },
  { name: "RTAF", image: "/assets/Our Partners/RTAF.jpg" },
  { name: "Satyaki Legal", image: "/assets/Our Partners/Satyaki-Legal.jpg" },
  { name: "Soonicorn Ventures", image: "/assets/Our Partners/Soonicorn-ventures.jpg" },
  { name: "StartinUP", image: "/assets/Our Partners/StartinUP-Logo.jpg" },
  { name: "Startup India", image: "/assets/Our Partners/Startup-India.jpg" },
  { name: "UP Government", image: "/assets/Our Partners/UP Governmnet.png" },
  { name: "Nasscom", image: "/assets/Our Partners/nasscom.jpg" },
  { name: "Netedge", image: "/assets/Our Partners/netedge-logo.jpg" },
  { name: "WASME", image: "/assets/Our Partners/wasme.jpg" }
];

const portfolioStartups = [
  // Current Startups
  "/assets/Startup Portfolio/Current Startups/ADRITH TRAWELL logo3.png",
  "/assets/Startup Portfolio/Current Startups/CWC.webp",
  "/assets/Startup Portfolio/Current Startups/Ezlearn-2.png",
  "/assets/Startup Portfolio/Current Startups/Ezlearn.png",
  "/assets/Startup Portfolio/Current Startups/GBV ARK 1 PRIVATE LIMITED.jpg",
  "/assets/Startup Portfolio/Current Startups/HALFBILLION.jpg",
  "/assets/Startup Portfolio/Current Startups/My Job AI.jpeg",
  "/assets/Startup Portfolio/Current Startups/Old Halk.jpg",
  "/assets/Startup Portfolio/Current Startups/SAHITA CABSWALE INNOVATIONS.png",
  "/assets/Startup Portfolio/Current Startups/Syinq.png",
  "/assets/Startup Portfolio/Current Startups/Syntra Tech.jpg",
  "/assets/Startup Portfolio/Current Startups/TERRASOLS-SOLUTIONS-PRIVATE-LIMITED.jpg",
  "/assets/Startup Portfolio/Current Startups/VISECURE SYSTEMS PRIVATE LIMITED.png",
  "/assets/Startup Portfolio/Current Startups/Visual Cognition.jpg",
  "/assets/Startup Portfolio/Current Startups/Vrdionx.jpeg",
  "/assets/Startup Portfolio/Current Startups/ZENHER TECHNOLOGIES PRIVATE LIMITED.png",
  "/assets/Startup Portfolio/Current Startups/mimasa-logo.png",
  "/assets/Startup Portfolio/Current Startups/quasi_intelligence_logo.jpg",
  // Graduated Startups
  "/assets/Startup Portfolio/Graduated Startups/Akshay.jpg",
  "/assets/Startup Portfolio/Graduated Startups/Dogowala.jpeg",
  "/assets/Startup Portfolio/Graduated Startups/Ekomart.jpg",
  "/assets/Startup Portfolio/Graduated Startups/Horsesmouth.jpg",
  "/assets/Startup Portfolio/Graduated Startups/Physics MindBoggler.png",
  "/assets/Startup Portfolio/Graduated Startups/Sarvh.png",
  "/assets/Startup Portfolio/Graduated Startups/Savart.jpg",
  "/assets/Startup Portfolio/Graduated Startups/Vaayusense.jfif",
  "/assets/Startup Portfolio/Graduated Startups/insta-Dapp.jpg",
  "/assets/Startup Portfolio/Graduated Startups/qadira-image__hash-5d885c.png"
];

function TeamCard({ name, position, description, image, email, linkedin, className, style }: { name: string; position: string; description: string; image?: string; email?: string; linkedin?: string; className?: string; style?: React.CSSProperties }) {
  const avatarUrl = image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=512&background=e2e8f0&color=333`;
  const [isTapped, setIsTapped] = useState(false);

  return (
    <div
      style={style}
      onClick={() => setIsTapped((prev) => !prev)}
      className={`group relative w-full aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer border-2 border-[#C41230] shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-white dark:bg-zinc-950 ${className || ""}`}
    >
      {/* Background Image */}
      <img loading="lazy" src={avatarUrl} alt={name} className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 ${isTapped ? "scale-105" : ""}`} onError={(e) => { e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=512&background=e2e8f0&color=333`; }} />

      {/* Permanent Gradient Overlay for text readability (Dark to transparent) */}
      <div className={`absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-zinc-950/90 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-0 ${isTapped ? "opacity-0" : ""}`} />

      {/* Hover/Tap Overlay for Description (Glassmorphic) */}
      <div className={`absolute inset-0 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md z-20 transition-all duration-500 flex flex-col p-4 md:p-6 text-left ${isTapped ? "opacity-100 pointer-events-auto" : "opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"}`}>
        <div className={`transition-transform duration-500 delay-75 flex flex-col h-full ${isTapped ? "translate-y-0" : "translate-y-4 group-hover:translate-y-0"}`}>
          <div className="mb-3 border-b border-zinc-200 dark:border-zinc-800 pb-3 shrink-0">
            <h3 className="text-zinc-900 dark:text-white font-bold text-sm md:text-base leading-tight mb-0.5">{name}</h3>
            <p className="font-semibold text-[10px] md:text-[11px] uppercase tracking-wider" style={{ color: BENNETT_RED }}>{position}</p>
          </div>
          <p className="text-zinc-600 dark:text-zinc-400 text-[11px] sm:text-xs md:text-sm leading-relaxed text-left flex-1 overflow-y-auto pr-2">{description}</p>
          {(email || linkedin) && (
            <div className="mt-auto pt-3 flex gap-3 border-t border-zinc-200 dark:border-zinc-800 shrink-0" onClick={(e) => e.stopPropagation()}>
              {email && (
                <a href={`mailto:${email}`} className="text-[#C41230] hover:opacity-80 transition-opacity" title="Email" target="_blank" rel="noopener noreferrer">
                  <Mail size={20} />
                </a>
              )}
              {linkedin && (
                <a href={linkedin.startsWith('http') ? linkedin : `https://${linkedin}`} className="text-[#0077b5] hover:opacity-80 transition-opacity" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Default State Content (Name & Position) */}
      <div className={`absolute inset-x-0 bottom-0 z-10 p-4 md:p-5 flex flex-col items-start transition-all duration-500 ${isTapped ? "opacity-0 translate-y-4" : "group-hover:opacity-0 group-hover:translate-y-4"}`}>
        <h3 className="text-white font-semibold text-sm md:text-base leading-tight mb-1 drop-shadow-md">{name}</h3>
        <p className="text-white/90 font-medium text-[10px] md:text-[11px] tracking-widest uppercase drop-shadow-md">{position}</p>
      </div>
    </div>
  );
}

export default function LandingPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeWork, setActiveWork] = useState(0);
  const [activeImpact, setActiveImpact] = useState(0);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const heroSlides = [
    {
      video: "/Hero Video.mp4",
      poster: "/hero-video-poster.webp",
      tagline: "Centre for Innovation & Entrepreneurship",
      titleLine1: "Where Innovation",
      titleLine2: "Becomes",
      titleLine2Highlight: "Impact",
      subTagline: "Building Innovators. Creating Entrepreneurs. Transforming Society.",
      description: "An integrated ecosystem bringing together entrepreneurial education, startup incubation, corporate innovation, social entrepreneurship, and High School innovation to create the next generation of changemakers.",
      buttonText: null,
      buttonUrl: null
    },
    {
      video: "/Spacetech hero.mp4",
      poster: "/spacetech-hero-poster.webp",
      tagline: "Bennett Hatchery / Cohort 2026",
      titleLine1: "Build What's",
      titleLine2: "Next In",
      titleLine2Highlight: "Space",
      subTagline: "SpaceTech Venture Cohort",
      description: "From idea to technology validation. From prototype to venture. Join our venture-building platform for innovators shaping the future of India's space economy.",
      buttonText: "Explore",
      buttonUrl: "/programs/spacetech"
    }
  ];

  const [activeImpactImage, setActiveImpactImage] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<any>(null);

  useEffect(() => {
    setActiveImpactImage(0);
  }, [activeImpact]);

  useEffect(() => {
    if (isModalOpen) return;

    // Tab switching timer
    const tabTimer = setInterval(() => {
      setActiveImpact((prev) => (prev + 1) % impactTabs.length);
    }, 7000);

    // Slideshow timer
    const imagesCount = impactTabs[activeImpact].images.length;
    let imageTimer: NodeJS.Timeout | null = null;
    if (imagesCount > 1) {
      imageTimer = setInterval(() => {
        setActiveImpactImage((prev) => (prev + 1) % imagesCount);
      }, 2500);
    }

    return () => {
      clearInterval(tabTimer);
      if (imageTimer) clearInterval(imageTimer);
    };
  }, [isModalOpen, activeImpact]);

  const openModal = (tabIndex: number) => {
    setModalContent(impactTabs[tabIndex]);
    setIsModalOpen(true);
  };

  useGSAP(() => {
    // Hero Entrance (Animate smoothly on slide changes after initial load to optimize LCP)
    if (currentHeroSlide > 0) {
      if (document.querySelector(".hero-title")) {
        gsap.fromTo(".hero-title", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
      }
      if (document.querySelector(".hero-sub")) {
        gsap.fromTo(".hero-sub", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", delay: 0.1 });
      }
      if (document.querySelector(".hero-btn")) {
        gsap.fromTo(".hero-btn", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", delay: 0.15 });
      }
    }
  }, { scope: containerRef, dependencies: [currentHeroSlide] });

  useGSAP(() => {
    // Generic scroll fades
    gsap.utils.toArray<HTMLElement>(".w-fade").forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, duration: 0.85, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, { scope: containerRef, dependencies: [] });

  return (
    <div ref={containerRef} className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 overflow-x-hidden transition-colors">
      <Head>
        <title>Centre for Innovation & Entrepreneurship | Bennett University Hatchery</title>
        <meta name="description" content="Empowering aspiring entrepreneurs through inclusive education, innovation, and entrepreneurial skill development. Join Bennett Hatchery to transform ideas into scalable ventures." />
        <meta name="keywords" content="Bennett University, Hatchery, Entrepreneurship, Innovation, Startups, Incubator, Education" />
        <meta property="og:title" content="Centre for Innovation & Entrepreneurship | Bennett University Hatchery" />
        <meta property="og:description" content="Empowering aspiring entrepreneurs through inclusive education, innovation, and entrepreneurial skill development." />
        <meta property="og:type" content="website" />
        <link rel="preload" as="image" href="/hero-video-poster.webp" type="image/webp" fetchPriority="high" />
      </Head>
      <Navbar />
      <main>

      {/* 
          1. HERO — Modern split layout with bento cards
       */}
      <section className="relative w-full min-h-[100vh] overflow-hidden bg-[#05070f]">

        {/* Video Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <video
            key={heroSlides[currentHeroSlide].video}
            autoPlay muted playsInline
            preload="metadata"
            poster={heroSlides[currentHeroSlide].poster}
            onEnded={() => setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length)}
            src={heroSlides[currentHeroSlide].video}
            className="filter brightness-[0.7] contrast-[1.1]"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              minWidth: '100%',
              minHeight: '100%',
              width: 'auto',
              height: 'auto',
              maxWidth: 'none'
            }}
          />
        </div>

        {/* Hero Overlays (same as SpaceTech hero) */}
        <div className="absolute inset-0 bg-slate-900/40 z-[1] mix-blend-multiply pointer-events-none" />
        
        {/* Base Textures */}
        <div className="absolute inset-0 bg-[url('/assets/carbon-fibre.png')] opacity-[0.2] pointer-events-none z-[1]" />
        
        {/* Ambient Deep Space Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-[1]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#C41230]/5 rounded-full blur-[120px] pointer-events-none z-[1]"></div>


        {/*  CONTENT GRID  */}
        <div className="relative z-10 w-full min-h-[100vh] flex flex-col justify-end px-4 sm:px-6 lg:px-8 xl:px-12 pb-6 sm:pb-[4vh] lg:pb-[4vh] pt-[max(110px,14vh)] sm:pt-[max(180px,15vh)]">

          {/* Main two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-6 items-end flex-grow">

            {/* LEFT — text block */}
            <div key={`hero-content-${currentHeroSlide}`} className="lg:col-span-12 xl:col-span-12 space-y-2.5 sm:space-y-3 lg:space-y-4">

              {/* Organization Header */}
              <div className="flex items-center gap-2.5 sm:gap-4 mb-2 sm:mb-4">
                <div className="w-6 sm:w-12 h-[2px] bg-[#C41230] shrink-0"></div>
                <span className="text-white text-xs sm:text-lg md:text-xl lg:text-2xl font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] drop-shadow-sm line-clamp-1">
                  {heroSlides[currentHeroSlide].tagline}
                </span>
              </div>

              {/* Headline */}
              <h1 className="hero-title flex flex-col leading-[1.0] lg:leading-[0.95] tracking-tight sm:tracking-tighter pt-1">
                <span className="block font-sans font-black uppercase text-white text-[clamp(1.85rem,5.5vw,5rem)]">
                  {heroSlides[currentHeroSlide].titleLine1}
                </span>
                <span className="block font-sans font-extrabold uppercase text-white/90 text-[clamp(1.7rem,5vw,4.5rem)] mt-0.5 sm:mt-1">
                  {heroSlides[currentHeroSlide].titleLine2} <span className="font-serif italic font-black text-[#C41230] normal-case tracking-tight">{heroSlides[currentHeroSlide].titleLine2Highlight}</span>
                </span>
              </h1>

              {/* Sub Tagline */}
              <p className="font-semibold text-white/95 text-sm sm:text-lg md:text-xl tracking-wide border-l-[3px] sm:border-l-4 border-[#C41230] pl-3 sm:pl-4 py-0.5 sm:py-1 mt-2 sm:mt-3">
                {heroSlides[currentHeroSlide].subTagline}
              </p>

              {/* Description */}
              <p className="hero-sub text-white/80 text-[clamp(0.8rem,1.3vw,0.95rem)] font-light max-w-xl leading-relaxed pt-1">
                {heroSlides[currentHeroSlide].description}
              </p>

              {/* CTA Button (optional based on slide) */}
              {heroSlides[currentHeroSlide].buttonText && heroSlides[currentHeroSlide].buttonUrl && (
                <div className="hero-btn pt-4 sm:pt-6">
                  <Link
                    href={heroSlides[currentHeroSlide].buttonUrl || "#"}
                    className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-[#C41230] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-red-700 transition-colors shadow-[0_0_20px_rgba(196,18,48,0.3)] hover:shadow-[0_0_30px_rgba(196,18,48,0.6)] w-full sm:w-auto"
                  >
                    {heroSlides[currentHeroSlide].buttonText}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )}

            </div>


          </div>

          {/* Bottom bar — scroll + separator line */}
          <div className="mt-10 flex items-center justify-end">
            <div className="flex items-center gap-2 text-white/70 text-[10px] font-mono tracking-widest">
              <span>SCROLL</span>
              <div className="w-px h-6 bg-white/40" />
            </div>
          </div>
        </div>
      </section>


      {/* 
          3. VISION, MISSION & CORE BELIEFS
       */}
      <section id="mission" className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-8 sm:py-10">
        <div className="w-full px-4 sm:px-12 lg:px-24">

          {/* Vision & Mission */}
          <div className="mb-8 sm:mb-10 w-fade border-l-2 pl-4 sm:pl-8 pr-2 sm:pr-4" style={{ borderColor: BENNETT_RED }}>
            <div className="flex items-center gap-4 sm:gap-6 mb-4 sm:mb-6">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-white">Vision & Mission</h2>
              <div className="h-px flex-grow bg-zinc-200 dark:bg-zinc-800" />
            </div>
            <p className="font-serif font-medium text-xl sm:text-3xl lg:text-4xl text-zinc-900 dark:text-white leading-[1.3] text-left md:text-justify">
              “To build & sustain an entrepreneurship & innovation ecosystem that educates, enables, and scales innovators by combining entrepreneurial learning, venture incubation, social impact, and corporate innovation”
            </p>
          </div>

          {/* Core Beliefs */}
          <div className="w-fade border-l-2 pl-4 sm:pl-8 pr-2 sm:pr-4" style={{ borderColor: BENNETT_NAVY }}>
            <div className="flex items-center gap-4 sm:gap-6 mb-4 sm:mb-6">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-white">Core Beliefs</h2>
              <div className="h-px flex-grow bg-zinc-200 dark:bg-zinc-800" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { text: "Entrepreneurial leadership skills to execute and lead start-ups.", img: "/assets/Core Beliefs/1730192396554.jpg" },
                { text: "Imbibing entrepreneurial mind-set and set of personal and professional skills that foster the pursuit of innovation in business, personal and social contexts.", img: "/assets/Core Beliefs/1743678232794.jpg" },
                { text: "CIE follows global learnings and best practices in entrepreneurship; teaching-learning are contextualized to suit Indian needs and value system.", img: "/assets/Core Beliefs/DSC05727.JPG" },
                { text: "CIE integrates entrepreneurship in curriculum, which can be absorbed and applied in their everyday projects.", img: "/assets/Core Beliefs/IMG_2449.JPG" },
                { text: "CIE focuses on entrepreneurship education by bridging the gap between theory and practice through a wide offering of experiential courses, labs, competitions, simulations and live startups.", img: "/assets/Core Beliefs/Ideathon.JPG" },
                { text: "These learning experiences integrate various business disciplines, including marketing, finance, talent, operations, and strategy.", img: "/assets/Core Beliefs/UPITS 2.jpg" }
              ].map((belief, idx) => (
                <div key={idx} className="group relative bg-zinc-50 dark:bg-zinc-900/30 border border-[#C41230]/30 dark:border-[#C41230]/40 rounded-2xl overflow-hidden flex flex-col h-full min-h-[180px] hover:border-[#C41230] transition-all duration-500 ease-out shadow-sm hover:shadow-2xl hover:-translate-y-1">
                  {/* Background Image Reveal */}
                  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                    <img loading="lazy" src={belief.img} className="w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-105 group-hover:scale-100" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>

                  {/* Watermark Number */}
                  <span className="absolute -bottom-4 -right-3 text-[6rem] leading-none font-serif font-black text-zinc-300/60 dark:text-zinc-700/80 group-hover:text-white/10 transition-colors duration-500 ease-out z-0 pointer-events-none select-none tracking-tighter">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  {/* Content */}
                  <div className="relative z-10 p-6 lg:p-7 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-[2px] w-8 bg-[#C41230] group-hover:bg-white group-hover:w-12 transition-all duration-500 ease-out" />
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300 text-[15px] leading-relaxed group-hover:text-white/95 transition-colors duration-500 ease-out font-medium relative z-10 mt-auto">
                      {belief.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 
          3. CIE INITIATIVES — sticky left, accordion right
       */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-8 sm:py-12">
        <div className="w-full px-4 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24 items-start">

            {/* Left Column */}
            <div className="lg:col-span-4 space-y-3 sm:space-y-5 lg:sticky lg:top-24">
              <p className="w-fade text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-400 dark:text-zinc-500">Our Ecosystem</p>
              <h2 className="w-fade text-3xl sm:text-5xl font-serif font-semibold text-zinc-900 dark:text-white leading-tight tracking-tight">
                CIE Initiatives
              </h2>
              <p className="w-fade text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 sm:mt-4 max-w-sm leading-relaxed">
                The Centre for Innovation & Entrepreneurship (CIE) encompasses a comprehensive ecosystem of schools, incubators, and specialized centres designed to foster innovation at every stage.
              </p>
              {/* Red accent line */}
              <div className="w-fade h-1 rounded-full w-12 sm:w-16 mt-3 sm:mt-4" style={{ backgroundColor: BENNETT_RED }} />

              {/* Image with Click to Enlarge */}
              <div 
                onClick={() => setSelectedImage("/assets/Cie-initiatives/1786560117123.jpg")}
                className="w-fade mt-6 sm:mt-8 pt-2 sm:pt-6 w-full max-w-sm rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-md cursor-pointer group/card"
              >
                <div className="aspect-video relative bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden">
                  <img 
                    loading="lazy"
                    src="/assets/Cie-initiatives/1786560117123.jpg" 
                    alt="Ecosystem" 
                    className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/card:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                      <Maximize size={12} />
                      Click to enlarge
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion right */}
            <div className="prog-list lg:col-span-8 border-t border-zinc-200 dark:border-zinc-800 lg:min-h-[490px]">
              {workItems.map((item, idx) => {
                const isActive = idx === activeWork;
                return (
                  <div
                    key={idx}
                    onMouseEnter={() => setActiveWork(idx)}
                    onClick={() => setActiveWork(idx)}
                    className={`prog-row relative border-b border-zinc-200 dark:border-zinc-800 transition-all duration-500 ease-in-out overflow-hidden cursor-pointer ${isActive ? "text-white" : "text-zinc-900 dark:text-zinc-200"}`}
                    style={{ backgroundColor: isActive ? BENNETT_NAVY : "transparent" }}
                  >
                    {/* Left accent line on active */}
                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: BENNETT_RED }} />}

                    <div className="px-4 sm:px-6 py-3.5 sm:py-4 flex items-start justify-between gap-3 sm:gap-6">
                      <div className="flex gap-3 sm:gap-5 items-start">
                        <span className={`font-mono text-xs pt-1 sm:pt-1.5 flex-shrink-0 ${isActive ? "text-white/70" : "text-zinc-500 dark:text-zinc-400"}`}>
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="font-serif font-semibold text-lg sm:text-2xl tracking-tight leading-tight">
                            {item.title}
                          </h3>
                          <div className={`grid transition-all duration-500 ease-in-out ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"}`}>
                            <div className="overflow-hidden">
                              <div className="pt-3 sm:pt-4">
                                <p className="text-[10px] sm:text-[11px] uppercase tracking-widest font-semibold text-white/70 mb-1.5 sm:mb-2">{item.subtitle}</p>
                                <p className="text-xs sm:text-sm leading-relaxed text-white/80 font-light mb-3">{item.description}</p>
                                <Link href={item.linkUrl} className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white underline underline-offset-4 hover:no-underline">
                                  {item.linkText} <ArrowRight size={13} />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex-shrink-0 flex items-center justify-center border transition-all duration-300 ${isActive ? "border-white/30 text-white" : "border-zinc-200 dark:border-zinc-800 text-zinc-400"}`}>
                        <ArrowRight size={12} className={`transition-transform duration-300 ${isActive ? "rotate-90" : ""}`} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 
          3B. GLOBAL COLLABORATIONS BRANDING BAND
       */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-10 sm:py-16">
        <div className="w-full px-4 sm:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">

            {/* Left text block */}
            <div className="space-y-2.5 sm:space-y-3 text-center md:text-left max-w-xl">
              <span className="w-fade text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase text-[#C41230]">Global Alliances</span>
              <h3 className="w-fade font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white leading-tight">
                Collaborated with Global Leaders
              </h3>
              <p className="w-fade text-xs sm:text-base text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                Partnering with world-renowned institutions to deliver world-class entrepreneurial pedagogy, executive certification, and global startup immersion.
              </p>
            </div>

            {/* Right logos block - Prominent logos with individual spotlight underneath each */}
            <div className="w-fade flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-6 sm:gap-10 md:gap-12 py-2 sm:py-4 shrink-0 max-w-full">
              
              {/* GCEC Logo with Dedicated Spotlight */}
              <a
                href="https://globalentrepreneurshipconsortium.org/page/LeadershipCircle"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GCEC Leadership Circle"
                className="relative group flex items-center justify-center p-3 sm:p-4 shrink-0 transition-transform duration-300 hover:scale-105 w-full max-w-[280px] sm:w-auto sm:max-w-none rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C41230]"
              >
                {/* Individual Spotlight Glow for GCEC */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[120%] h-24 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#C41230]/30 via-[#C41230]/10 to-transparent blur-xl pointer-events-none rounded-[100%]" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-transparent via-[#C41230] to-transparent shadow-[0_0_12px_#C41230] pointer-events-none" />

                <img
                  loading="lazy"
                  src="/assets/Official Logos/GCEC_Logo.png"
                  alt="GCEC Global Consortium of Entrepreneurship Centers"
                  className="relative z-10 h-8 sm:h-11 md:h-12 w-auto max-w-[260px] sm:max-w-[320px] md:max-w-[350px] object-contain shrink-0 dark:bg-white/90 dark:p-2 dark:rounded-xl drop-shadow-sm"
                />
              </a>

              {/* Divider Line */}
              <div className="hidden sm:block w-px h-16 sm:h-20 bg-gradient-to-b from-transparent via-zinc-300 dark:via-zinc-700 to-transparent shrink-0"></div>

              {/* Babson Collaborative Member Logo with Dedicated Spotlight */}
              <a
                href="https://www.babson.edu/professional/entrepreneurship-education/university-opportunities/the-babson-collaborative/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Babson Collaborative"
                className="relative group flex items-center justify-center p-3 sm:p-4 shrink-0 transition-transform duration-300 hover:scale-105 w-full max-w-[280px] sm:w-auto sm:max-w-none rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006644]"
              >
                {/* Individual Spotlight Glow for Babson */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[120%] h-24 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#006644]/35 via-[#597C31]/20 to-transparent blur-xl pointer-events-none rounded-[100%]" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-transparent via-[#006644] to-transparent shadow-[0_0_12px_#006644] pointer-events-none" />

                <img
                  loading="lazy"
                  src="/assets/Official Logos/Babson_Collaborative_Cropped.png"
                  alt="Babson Collaborative Member Institution"
                  className="relative z-10 h-14 sm:h-14 md:h-16 w-auto max-w-[260px] sm:max-w-[280px] md:max-w-[320px] object-contain shrink-0 dark:bg-white/90 dark:p-1.5 dark:rounded-xl drop-shadow-sm"
                />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 
          4. IMPACT STATS — full-width red band header
       */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 flex flex-col lg:min-h-[calc(100vh-6rem)]">
        {/* Red header band */}
        <div className="w-full py-8 sm:py-12 px-4 sm:px-12 lg:px-24 shrink-0" style={{ backgroundColor: BENNETT_RED }}>
          <div className="space-y-3 sm:space-y-4 max-w-7xl">
            <h2 className="w-fade text-3xl sm:text-5xl font-serif font-semibold text-white leading-tight tracking-tight">
              CIE Programs
            </h2>
            <div className="w-fade h-1 rounded-full w-12 sm:w-16 bg-white" />
            <p className="w-fade text-sm sm:text-lg text-white font-medium sm:font-semibold leading-relaxed max-w-6xl pt-1">
              From school students to educators and aspiring entrepreneurs, our programs foster innovation, leadership, and entrepreneurial excellence through experiential learning, mentorship, and global engagement.
            </p>
          </div>
        </div>

        {/* Tab + photo grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-zinc-950 flex-grow min-h-0">
          {/* Left — tabs + stats */}
          <div className="lg:col-span-5 py-4 sm:py-6 px-4 sm:px-12 lg:pl-24 lg:pr-12 w-fade border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 flex flex-col justify-between h-full">
            <div className="flex flex-col justify-between h-full space-y-1 sm:space-y-2 py-1 sm:py-2">
              {impactTabs.map((tab, idx) => {
                const isA = idx === activeImpact;
                return (
                  <div key={idx} className="border-b border-zinc-100 dark:border-zinc-900 last:border-0 flex-1 flex flex-col justify-center">
                    <button
                      onClick={() => setActiveImpact(idx)}
                      className="w-full text-left py-3 sm:py-5 flex items-center relative group transition-colors pl-3 sm:pl-0"
                    >
                      <div className="absolute left-0 sm:-left-6 w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300" style={{ backgroundColor: isA ? BENNETT_RED : "transparent", outline: `1.5px solid ${isA ? BENNETT_RED : "transparent"}`, transform: isA ? "scale(1)" : "scale(0.6)", opacity: isA ? 1 : 0.3 }} />
                      <span className={`font-serif text-base sm:text-xl md:text-2xl transition-all duration-200 ${isA ? "font-semibold text-zinc-900 dark:text-white" : "text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300"}`}>
                        {tab.title}
                      </span>
                    </button>

                    <div className={`grid transition-all duration-500 ease-in-out ${isA ? "grid-rows-[1fr] opacity-100 pb-3 sm:pb-5 pl-3 sm:pl-0" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div>
                          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3 sm:mb-4">
                            {tab.shortDesc}
                          </p>
                          <button
                            onClick={() => openModal(idx)}
                            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-white border-b-2 border-[#C41230] pb-1 hover:text-[#C41230] transition-colors"
                          >
                            Read More
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right — full-height photo */}
          <div className="lg:col-span-7 relative overflow-hidden min-h-[250px] sm:min-h-[350px] lg:min-h-0 aspect-[16/9] lg:aspect-auto">
            {impactTabs[activeImpact].images.map((imgSrc, i) => (
              <img
                loading="lazy"
                key={i}
                src={imgSrc}
                alt={`${impactTabs[activeImpact].title} ${i + 1}`}
                className={`w-full h-full object-cover transition-opacity duration-1000 ease-in-out absolute inset-0 ${i === activeImpactImage ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </section>


      {/* 
          5. SPONSORS — full-width, navy bg
       */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-12 overflow-hidden" style={{ backgroundColor: BENNETT_NAVY }}>
        <div className="w-full px-4 sm:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-14 gap-4 sm:gap-6">
            <h2 className="w-fade text-xl sm:text-3xl font-serif font-medium text-white leading-snug max-w-xl">
              Working with businesses and philanthropists committed to our community's success.
            </h2>
            <a href="#contact" className="w-fade group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/70 hover:text-white border-b border-white/30 hover:border-white pb-1 transition-all self-start md:self-auto">
              Partner with us <ArrowUpRight size={14} className="group-hover:rotate-12 transition-transform" />
            </a>
          </div>

          {/* Infinite Marquee Ticker */}
          <div className="w-fade marquee-wrapper">
            <div className="marquee-track flex gap-8">
              {[...sponsors, ...sponsors].map((s, idx) => (
                <PartnerImageFrame
                  key={idx}
                  src={s.image}
                  alt={s.name}
                  className="bg-white"
                />
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* 
          2B. THE CIE TEAM (Bento Layout on Desktop, Untouched on Mobile)
       */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 flex flex-col justify-center py-8 sm:py-10 lg:py-16">
        
        {/* Mobile View - Refined for mobile touch & responsive scaling */}
        <div className="block lg:hidden w-full px-4 sm:px-12 flex flex-col items-center text-center">
          <h2 className="w-fade font-serif font-semibold text-2xl sm:text-4xl text-zinc-900 dark:text-white mb-6 sm:mb-8">
            Team
          </h2>

          <div className="w-fade flex flex-col gap-6 md:gap-8 w-full mt-1">
            {/* Tier 1: Chief Mentor */}
            <div className="flex flex-col items-center">
              <h4 className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-2.5 sm:mb-3">Chief Mentor</h4>
              <div className="w-full max-w-[280px] sm:max-w-none sm:w-[320px]">
                <TeamCard
                  name="Prof. Sidharth Shankar Tripathy"
                  position="Director"
                  description="A visionary leader spearheading the Centre for Innovation & Entrepreneurship with a strong focus on empowering student innovators and fostering a thriving startup ecosystem at Bennett University."
                  image="/assets/Team/sidharth shankar.png"
                  email="sidharth.tripathy@bennett.edu.in"
                  linkedin="linkedin.com/in/sidharth-tripathy-b10bb61"
                />
              </div>
            </div>

            {/* Tier 2: Core Team */}
            <div className="flex flex-col items-center">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-3">Core Team (CIE)</h4>
              <div className="flex flex-wrap justify-center sm:grid sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-5xl mx-auto">
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Mr. Manish Mathur"
                    position="Head Incubation"
                    description="Leading incubation initiatives, Mr. Mathur brings extensive industry experience to guide startups from ideation to market readiness, ensuring sustainable growth and funding."
                    image="/assets/Team/Manish Mathur.jpg"
                    email="manish.mathur@bennett.edu.in"
                    linkedin="linkedin.com/in/manish-mathur-2782b437"
                  />
                </div>
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Ms. Archana Bharti"
                    position="Assistant Manager"
                    description="Managing social entrepreneurship and CSR initiatives, Ms. Bharti focuses on institutional partnerships, funding, and impact-driven ventures supporting inclusive entrepreneurship."
                    image="/assets/Team/archana-bharti.jpg"
                    email="Archana.bharti@bennett.edu.in"
                    linkedin="https://www.linkedin.com/in/archanabharti/"
                  />
                </div>
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Mr. Shubham Awasthi"
                    position="Assistant Manager"
                    description="Assisting in entrepreneurial programs and community outreach, Mr. Awasthi plays a vital role in organizing bootcamps, workshops, and supporting the overarching goals of CIE."
                    image="/assets/Team/SHUBHAM AWASTHI.jpg"
                    email="shubham.awasthi@bennett.edu.in"
                    linkedin="linkedin.com/in/shubham-awasthi-89434854"
                  />
                </div>
              </div>
            </div>

            {/* Tier 3: Interns */}
            <div className="flex flex-col items-center mt-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#003087] dark:text-blue-400 mb-3">Interns & Fellows</h4>
              <div className="flex flex-wrap justify-center sm:grid sm:grid-cols-5 gap-3 sm:gap-4 w-full max-w-5xl mx-auto">
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Unnati Kapil"
                    position="Legal Intern"
                    description="Assisting with legal frameworks, compliance advisories, incubation documentation, and founder intellectual property policies."
                    image="/assets/Team/Unnati Kapil.jpeg"
                    linkedin="https://www.linkedin.com/in/unnati-kapil-49704b326"
                    className="!border-[#003087] dark:!border-blue-500"
                  />
                </div>
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Ayush Tandon"
                    position="Software Engineering Intern"
                    description="Engineering and optimizing scalable digital platforms for CIE Bennett Hatchery, spanning modern frontend interfaces, backend systems, APIs, database architecture, and deployment workflows, with a focus on performance, usability, and reliable user experiences."
                    image="/assets/Team/Ayush Tandon.jpeg"
                    linkedin="https://www.linkedin.com/in/theayushtandon"
                    className="!border-[#003087] dark:!border-blue-500"
                  />
                </div>
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Saurabh Singh"
                    position="Software Engineering Intern"
                    description="Architecting responsive frontend interfaces, robust backend services, APIs, databases, and deployment pipelines powering CIE digital portals."
                    image="/assets/Team/Saurabh Singh - SDE.jpeg"
                    linkedin="https://www.linkedin.com/in/saurabh-singh-bu"
                    className="!border-[#003087] dark:!border-blue-500"
                  />
                </div>
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Anushri Mehrotra"
                    position="Communication and Design Intern"
                    description="Driving creative brand communication, visual storytelling, digital media assets, and event designs across incubator initiatives."
                    image="/assets/Team/Anushri Mehrotra.jpeg"
                    className="!border-[#003087] dark:!border-blue-500"
                  />
                </div>
                <div className="w-[calc(50%-0.375rem)] sm:w-auto">
                  <TeamCard
                    name="Aditi Prakash"
                    position="Marketing Intern"
                    description="Spearheading student outreach, marketing campaigns, content engagement, and ecosystem visibility for Hatchery programs."
                    image="/assets/Team/Aditi Prakash.png"
                    linkedin="https://www.linkedin.com/in/aditi-prakash-0053ba415"
                    className="!border-[#003087] dark:!border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <Link
                href="/bhf/mentors"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C41230] text-[#C41230] hover:bg-[#C41230] hover:text-white font-medium text-xs tracking-wider uppercase transition-all duration-300 shadow-sm group"
              >
                <span>Explore Mentors</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Bento View */}
        <div className="hidden lg:block w-full px-4 sm:px-6 lg:px-8 xl:px-12 w-fade">
          <div className="p-4 sm:p-6 lg:p-8 rounded-3xl border-2 border-[#003087] bg-white dark:bg-zinc-950/60 shadow-md w-full">
            {/* Top Row: Chief Mentor & Core Team */}
            <div className="grid grid-cols-12 gap-4 lg:gap-6 xl:gap-8 items-stretch w-full min-w-0">

              {/* LEFT SIDE: Director Sir (Chief Mentor) with Vertical Divider Border */}
              <div className="col-span-4 flex flex-col min-w-0 border-r-2 border-zinc-400/80 dark:border-zinc-600 pr-4 lg:pr-6 xl:pr-8">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-[2px] w-6 bg-[#C41230]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C41230]">
                    Chief Mentor
                  </span>
                </div>
                <TeamCard
                  name="Prof. Sidharth Shankar Tripathy"
                  position="Director"
                  description="A visionary leader spearheading the Centre for Innovation & Entrepreneurship with a strong focus on empowering student innovators and fostering a thriving startup ecosystem at Bennett University."
                  image="/assets/Team/sidharth shankar.png"
                  email="sidharth.tripathy@bennett.edu.in"
                  linkedin="linkedin.com/in/sidharth-tripathy-b10bb61"
                  className="h-full min-h-[420px] aspect-auto border-2 border-[#C41230]"
                />
              </div>

              {/* RIGHT SIDE: Team Line/Header on Top + 3 Core Team Cards Below */}
              <div className="col-span-8 flex flex-col justify-between min-w-0 pl-2 lg:pl-4">
                
                {/* Header / Team Line on Top */}
                <div className="mb-4">
                  <div className="border-b-2 border-zinc-400/80 dark:border-zinc-600 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <h2 className="font-serif font-bold text-4xl xl:text-5xl text-zinc-900 dark:text-white tracking-tight">
                        Team
                      </h2>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">
                        Core Incubation & Program Leadership — Bennett Hatchery Foundation
                      </p>
                    </div>
                    <Link
                      href="/bhf/mentors"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C41230] text-[#C41230] hover:bg-[#C41230] hover:text-white font-medium text-xs tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md self-start sm:self-auto group"
                    >
                      <span>Explore Mentors</span>
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* 3 Core Team Cards Side-by-Side (Smaller Cards with Bennett Red Border) */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 xl:gap-5 w-full min-w-0 mt-auto">
                  <TeamCard
                    name="Mr. Manish Mathur"
                    position="Head Incubation"
                    description="Leading incubation initiatives, Mr. Mathur brings extensive industry experience to guide startups from ideation to market readiness, ensuring sustainable growth and funding."
                    image="/assets/Team/Manish Mathur.jpg"
                    email="manish.mathur@bennett.edu.in"
                    linkedin="linkedin.com/in/manish-mathur-2782b437"
                    className="aspect-[4.5/5] border-2 border-[#C41230]"
                  />
                  <TeamCard
                    name="Ms. Archana Bharti"
                    position="Assistant Manager"
                    description="Managing social entrepreneurship and CSR initiatives, Ms. Bharti focuses on institutional partnerships, funding, and impact-driven ventures supporting inclusive entrepreneurship."
                    image="/assets/Team/archana-bharti.jpg"
                    email="Archana.bharti@bennett.edu.in"
                    linkedin="https://www.linkedin.com/in/archanabharti/"
                    className="aspect-[4.5/5] border-2 border-[#C41230]"
                  />
                  <TeamCard
                    name="Mr. Shubham Awasthi"
                    position="Assistant Manager"
                    description="Assisting in entrepreneurial programs and community outreach, Mr. Awasthi plays a vital role in organizing bootcamps, workshops, and supporting the overarching goals of CIE."
                    image="/assets/Team/SHUBHAM AWASTHI.jpg"
                    email="shubham.awasthi@bennett.edu.in"
                    linkedin="linkedin.com/in/shubham-awasthi-89434854"
                    className="aspect-[4.5/5] border-2 border-[#C41230]"
                  />
                </div>

              </div>

            </div>

            {/* Bottom Row: Interns Section */}
            <div className="mt-8 pt-6 border-t-2 border-zinc-400/80 dark:border-zinc-600 w-full">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-[2px] w-6 bg-[#003087] dark:bg-blue-400" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#003087] dark:text-blue-400">
                    Interns & Student Fellows
                  </span>
                </div>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                  Engineering, Legal, Design & Outreach
                </span>
              </div>

              <div className="grid grid-cols-5 gap-3 sm:gap-4 xl:gap-5 w-full min-w-0">
                <TeamCard
                  name="Unnati Kapil"
                  position="Legal Intern"
                  description="Assisting with legal frameworks, compliance advisories, incubation documentation, and founder intellectual property policies."
                  image="/assets/Team/Unnati Kapil.jpeg"
                  linkedin="https://www.linkedin.com/in/unnati-kapil-49704b326"
                  className="aspect-[4/5] !border-[#003087] dark:!border-blue-500"
                />
                <TeamCard
                  name="Ayush Tandon"
                  position="Software Engineering Intern"
                  description="Engineering and optimizing scalable digital platforms for CIE Bennett Hatchery, spanning modern frontend interfaces, backend systems, APIs, database architecture, and deployment workflows, with a focus on performance, usability, and reliable user experiences."
                  image="/assets/Team/Ayush Tandon.jpeg"
                  linkedin="https://www.linkedin.com/in/theayushtandon"
                  className="aspect-[4/5] !border-[#003087] dark:!border-blue-500"
                />
                <TeamCard
                  name="Saurabh Singh"
                  position="Software Engineering Intern"
                  description="Architecting responsive frontend interfaces, robust backend services, APIs, databases, and deployment pipelines powering CIE digital portals."
                  image="/assets/Team/Saurabh Singh - SDE.jpeg"
                  linkedin="https://www.linkedin.com/in/saurabh-singh-bu"
                  className="aspect-[4/5] !border-[#003087] dark:!border-blue-500"
                />
                <TeamCard
                  name="Anushri Mehrotra"
                  position="Communication and Design Intern"
                  description="Driving creative brand communication, visual storytelling, digital media assets, and event designs across incubator initiatives."
                  image="/assets/Team/Anushri Mehrotra.jpeg"
                  className="aspect-[4/5] !border-[#003087] dark:!border-blue-500"
                />
                <TeamCard
                  name="Aditi Prakash"
                  position="Marketing Intern"
                  description="Spearheading student outreach, marketing campaigns, content engagement, and ecosystem visibility for Hatchery programs."
                  image="/assets/Team/Aditi Prakash.png"
                  linkedin="https://www.linkedin.com/in/aditi-prakash-0053ba415"
                  className="aspect-[4/5] !border-[#003087] dark:!border-blue-500"
                />
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* 
          5. PORTFOLIO STARTUPS
       */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-12 overflow-hidden" style={{ backgroundColor: BENNETT_NAVY }}>
        <div className="w-full px-4 sm:px-12 lg:px-24 mb-6 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
          <div>
            <p className="w-fade text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-white/70 mb-2 sm:mb-4">Our Alumni</p>
            <h2 className="w-fade font-serif font-semibold text-2xl sm:text-4xl md:text-5xl text-white leading-[1.3]">
              Portfolio Startups
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="w-fade hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#C41230] bg-[#C41230] text-white hover:bg-transparent hover:text-white font-medium text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg self-start sm:self-auto group shrink-0"
          >
            <span>Explore All Startups</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Infinite Marquee Ticker */}
        <div className="w-fade marquee-wrapper">
          <div className="marquee-track flex gap-4 sm:gap-8">
            {[...portfolioStartups, ...portfolioStartups].map((src, i) => (
              <div
                key={i}
                className="w-48 sm:w-64 h-28 sm:h-40 flex-shrink-0 bg-white border-2 border-[#C41230] rounded-2xl flex items-center justify-center p-4 sm:p-6 transition-all duration-300 hover:shadow-[0_0_15px_rgba(196,18,48,0.3)]"
              >
                <img
                  src={encodeURI(src)}
                  alt={`Portfolio Startup ${i}`}
                  className="max-w-full max-h-full object-contain scale-105 sm:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://avatar.vercel.sh/startup${i}.png?text=Startup`;
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA for Mobile & Tablet */}
        <div className="w-full px-4 flex sm:hidden justify-center mt-6">
          <Link
            href="/portfolio"
            className="w-fade inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-[#C41230] bg-[#C41230] text-white font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md"
          >
            <span>Explore Full Portfolio</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* 
          6. NEWS — editorial rows, full-width
       */}
      <section className="py-8 sm:py-12 bg-white dark:bg-zinc-950">
        <div className="w-full px-4 sm:px-12 lg:px-24">
          <div className="flex items-center justify-between mb-6 sm:mb-10 gap-3">
            <h2 className="w-fade text-2xl sm:text-4xl md:text-5xl font-serif font-semibold text-[#003087] dark:text-white">Featured news and events</h2>
            <Link href="/news" className="w-fade text-xs sm:text-sm font-semibold text-[#003087] hover:text-[#C41230] dark:text-white dark:hover:text-zinc-300 transition-colors border-b-2 border-[#003087] dark:border-white pb-0.5 shrink-0">
              View more
            </Link>
          </div>

          <div className="w-fade flex md:grid md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none pb-4 md:pb-0 -mx-4 px-4 sm:-mx-5 sm:px-5 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {newsItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.linkUrl}
                className="flex-shrink-0 w-[82vw] sm:w-[50vw] md:w-auto snap-center group flex flex-col bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-4 sm:p-5 border border-zinc-100 dark:border-zinc-800 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="relative w-full h-[170px] sm:h-[200px] mb-4 sm:mb-5 overflow-hidden rounded-xl">
                  <img loading="lazy" src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="font-serif font-bold text-base sm:text-xl text-[#003087] dark:text-white leading-snug mb-4 sm:mb-6 flex-1 group-hover:text-[#C41230] transition-colors">
                  {item.title}
                </h3>

                <div className="flex items-center gap-2.5 sm:gap-3 mt-auto pt-3 sm:pt-4 border-t border-transparent">
                  <span className="bg-[#003087] text-white text-[10px] sm:text-[11px] font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">News</span>
                  <span className="text-zinc-600 dark:text-zinc-400 text-[11px] sm:text-[13px]">{item.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 
          IMPACT MODAL OVERLAY
       */}
      <div className={`fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 transition-all duration-300 ${isModalOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

        <div className={`relative bg-white dark:bg-zinc-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-5 sm:p-10 transition-transform duration-500 ease-out ${isModalOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}`}>
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
            </svg>
          </button>

          {modalContent && (
            <div>
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-zinc-100 dark:border-zinc-800 pr-8">
                <img loading="lazy" src={modalContent.images[0]} alt={modalContent.title} className="w-14 h-14 sm:w-20 sm:h-20 object-cover rounded-xl shadow-sm shrink-0" />
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-[#C41230] mb-0.5 sm:mb-1">CIE Program</p>
                  <h3 className="text-xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white leading-tight">{modalContent.title}</h3>
                </div>
              </div>
              <div className="prose prose-zinc dark:prose-invert max-w-none text-xs sm:text-base font-light leading-relaxed">
                {modalContent.fullDesc}
              </div>
            </div>
          )}
        </div>
      </div>
      </main>

      <Footer />

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative max-w-5xl max-h-[90vh] w-full bg-slate-900 border-2 border-slate-700 rounded-xl overflow-hidden shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#C41230] transition-colors cursor-pointer"
              aria-label="Close image modal"
            >
              <X size={20} />
            </button>
            <img 
              loading="lazy"
              src={selectedImage} 
              alt="Enlarged view" 
              className="w-full h-full max-h-[85vh] object-contain rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
}
