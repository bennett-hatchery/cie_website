import React, { useRef, useState, useEffect } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
import { 
  ShieldCheck, 
  Award, 
  Users, 
  Building2, 
  Mail, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  BookOpen,
  Scale,
  Briefcase,
  FileCheck2,
  Landmark,
  ArrowUpRight,
  Quote
} from "lucide-react";

interface LeadershipMember {
  name: string;
  role: string;
  image: string;
  email: string;
  tagline: string;
  bio: string[];
}

const leadershipMembers: LeadershipMember[] = [
  {
    name: "Mr. Vineet Jain",
    role: "Chancellor, Bennett University & MD, Times Group",
    image: "/assets/Leadership/vineet-jain.png",
    email: "Chancellor@bennett.edu.in",
    tagline: "Visionary Media Conglomerate Leader & Editorial Strategist",
    bio: [
      "Mr. Vineet Jain is the Managing Director of India’s largest media group, Bennett, Coleman & Co. Ltd, also known as the Times Group. Mr. Jain has transformed the Times Group from the No. 1 publishing house into India’s largest, diversified, most respected and multi-faceted media conglomerate. As Bennett, Coleman’s strategist, marketing visionary and editorial architect, he has spearheaded the Group’s highly successful forays into the internet, radio, broadcast television and outdoor media. He is also responsible for revamping the Group’s stable of daily newspapers into youthful, contemporary and cutting-edge brands with market leadership in most parts of India.",
      "Apart from taking the Group’s flagship English daily, The Times of India and its business daily The Economic Times to No. 1 position across markets in the country, Mr. Jain has widened the scope and reach of print into the metro news and lifestyle space with brands such as Mumbai Mirror, Bombay Times, Delhi Times etc., apart from forays into regional languages across the country.",
      "He has also transformed the flagship events of the company — Filmfare Awards, Femina Miss India, and The Economic Times Awards for Corporate Excellence — into larger-than-life ground and television properties that are the toast of India’s crème de la crème. The newest offering is TOIFA or the Times of India Film Awards, which was first held in Vancouver, Canada, in 2013.",
      "His biggest contribution is to drive the Times Group aggressively into new media — internet, radio and television. In a short span of three years, Radio Mirchi and Times Now are No 1 brand in their respective domains. With the launch of ET Now in 2009 — the Times Group’s business channel, Movies Now – the English Movie channel, ZOOM – the Bollywood News channel, and the recent Romedy Now — the broadcast operations of the group have attained critical mass.",
      "Mr. Jain is also a director on the board of the Press Trust of India Ltd. and many of the Times Group companies. Mr. Jain is the recipient of the prestigious Rajiv Gandhi Award for Corporate Excellence and Indian Telly Award for his contribution to Indian TV Broadcasting Industry in 2009.",
      "He was also adjudged IMPACT Person of the Year 2013 for his industry-shaping initiatives that have redefined media consumption in the digital age, setting a benchmark with young and vibrant media products. He is also recipient of Entrepreneur of the Year Award 2013 from Bombay Management Association in recognition of The Times Group’s successful diversification from print to other forms of media – television, internet & radio. He also won Media Person of the Year award from International Advertising Association (IAA) in 2015. Mr. Jain is strongly committed to delivering value through customer delight in all group companies. Mr. Jain also enjoys travelling and sports like skiing and tennis."
    ]
  },
  {
    name: "Ms. Revati Jain",
    role: "Pro Chancellor, Bennett University",
    image: "/assets/Leadership/revati-jain.png",
    email: "pro-chancellor@bennett.edu.in",
    tagline: "Higher Education Director & Philanthropic Leader",
    bio: [
      "Ms. Revati Jain is a Director of Bennett Institute of Higher Education (BIHE) which is the sponsoring body of Bennett University. In her capacity as an Executive council member of the University, she provides guidance to the operating team of the University on key strategic initiatives besides helping the University adopt global best practices in the Higher Education space.",
      "She is also an Executive Director on the Board of Bennett, Coleman & Co Limited (BCCL) since 2017 and a member of the CSR Committee of the Board. BCCL is by far, India’s largest media conglomerate which publishes India’s largest circulating English dailies, besides various regional newspaper publications.",
      "The Company and its subsidiaries also operate some of India’s most well known and iconic brands like Radio Mirchi, Gaana, Times Now, ET Now, ET Money, Femina and Filmfare across business segments like radio, television, digital, internet and magazines.",
      "In addition to being involved in the higher education foray of the Group, she was previously associated with “The Times Foundation” as a Governing Council member, where she actively redefined its overall purpose and operations in close coordination with the late Chairperson, Ms. Indu Jain. She is now actively associated with the “The Times of India Relief Fund”, “Times Research Foundation” and the “Times Eye Research Foundation” as a Governing Council member besides being on the Board of the All-India Heart Foundation which operates the National Heart Institute in Delhi.",
      "Revati Jain, who graduated from Jesus & Mary College, New Delhi in 1986, is a multi-faceted personality, straddling diverse roles of an Entrepreneur, Spiritualist, Social Citizen, fitness enthusiast, Mother and Women’s Empowerment advocate with equal aplomb. She was the Chairperson of ASSOCHAM’s Women’s Foundation in 2016-17."
    ]
  },
  {
    name: "Dr. Raj Singh",
    role: "Vice Chancellor, Bennett University",
    image: "/assets/Leadership/raj-singh.png",
    email: "raj.singh@bennett.edu.in",
    tagline: "Academic Administrator, Policy Strategist & IAF Veteran",
    bio: [
      "Dr. Raj Singh brings over 15 years of distinguished academic leadership experience, having served as Vice Chancellor at multiple reputed universities across India. His career is marked by an unwavering commitment to academic excellence, institutional advancement, and student-centered innovation.",
      "Dr. Singh began his career in the Indian Air Force, where he served for over a decade (1981–1994), before transitioning to the field of higher education. Dr. Singh holds a master’s degree in economics, a CFA (Chartered Financial Analyst) designation, and a PhD in Strategic Finance. His professional journey has been shaped by diverse engagements as a teacher, researcher, consultant, trainer, and academic administrator.",
      "He has served as Vice Chancellor at institutions such as JAIN (Deemed-to-be University), GD Goenka University, and Amity University in Jaipur and Gwalior. Prior to these roles, he was the Pro-Vice Chancellor at Amity University Noida and the founding Head of ICFAI Business School (IBS), New Delhi.",
      "He has served on academic advisory boards of institutions such as IIT Delhi and Delhi School of Economics, and chaired expert committees of statutory bodies such as NAAC and NBA. He has trained over 6,000 educators across school and higher education sectors, and has contributed to policy and quality initiatives through his roles with the Quality Council of India, ASSOCHAM, and the Ministry of Sports and Youth Affairs.",
      "Renowned as an educationist and policy contributor, Dr. Singh has played a pivotal role in shaping academic governance frameworks and implementing National Education Policy (NEP)-aligned educational models. His contributions to faculty development, research integration, and industry-academia partnerships have earned wide recognition across the education sector.",
      "In his current role, he is steering Bennett University toward delivering high-quality, future-ready education while nurturing a culture of academic rigor, innovation, and ethical leadership. Dr. Singh brings to this role a legacy of academic leadership, strategic vision, and institution building, shaped by over decades of diverse experience across higher education and the Indian Air Force."
    ]
  },
  {
    name: "Mr. Senthil Kumar",
    role: "Chief Operating Officer, Bennett University",
    image: "/assets/Leadership/senthil-kumar.png",
    email: "senthil.kumar@bennett.edu.in",
    tagline: "Institutional Growth Specialist & Global Operations Leader",
    bio: [
      "Mr. Senthil Kumar is a highly experienced professional with over 24 years of expertise in strategic negotiations, sales, business planning, and development. His specialization includes business development, institutional building, marketing management, partnerships, networking, education management, international alliances, project management, and CRM.",
      "Currently the Chief Operating Officer (COO) at Bennett University, Mr. Senthil was previously the Chief Growth Officer at VMRF Deemed University in Tamil Nadu, where he managed strategic alliances, international branding, communications, admissions, outreach, and industry-academia collaborations.",
      "He also served as Senior Director at Global University System (GUS), focusing on business development and growth, strategic planning, and international sales for UPES and Pearl Academy, maintaining key relationships with institutional partners.",
      "Mr. Senthil has worked with several prestigious institutions, including SRM University Group, OP Jindal Global University, and firms like Rainmaker and Career Launcher. Academically, he holds a Master of Computer Applications from Bharathidasan University and is pursuing a PhD in management from Gandhinagar National Law University (2020-24)."
    ]
  },
  {
    name: "Prof. Sidharth Shankar Tripathy",
    role: "Director – Centre for Innovation & Entrepreneurship (CIE)\nCEO – Bennett Hatchery Foundation\nProfessor of Practice, School of Liberal Arts (SOLA)",
    image: "/assets/Leadership/sidharth-tripathy.png",
    email: "sidharth.tripathy@bennett.edu.in",
    tagline: "Serial Entrepreneur, Harvard Alumnus & Venture Ecosystem Architect",
    bio: [
      "Prof. Tripathy brings with him over three decades of extensive experience spanning institution building, entrepreneurship, business leadership, and higher education. His career reflects a unique blend of academic engagement, entrepreneurial execution, and large-scale ecosystem development across universities, startups, and multinational organizations.",
      "Prior to joining Bennett University, Prof. Tripathy served as Director – Entrepreneurship & Innovation, Head – Centre for Entrepreneurial Learning, and Professor of Practice at SRM University, Andhra Pradesh, where he played a key role in designing and executing a comprehensive entrepreneurial university ecosystem. His work involved integrating entrepreneurship across curricular and co-curricular frameworks, establishing globally benchmarked entrepreneurship programs, and leading initiatives that significantly enhanced student venture creation and innovation outcomes.",
      "A serial entrepreneur for over 21 years, Prof. Tripathy has founded five global ventures, including Brandgain, Asia’s first Sales and Marketing Process Outsourcing firm, and Skillizen, the world’s first Critical Life Skills curriculum and assessment company, currently operational in over 70 countries. He is also the Founder and Chief Knowledge Officer of Life Skills University, an institution focused on certification, research, and development of 21st-century life and employability skills.",
      "Prof. Tripathy holds a Master of Liberal Arts in General Management from Harvard University, a Post Graduate Program in Management from S.P. Jain Institute of Management & Research, Mumbai, and a Bachelor of Engineering in Electronics from Bangalore University. He is currently pursuing a Doctorate in Educational Leadership & Innovation from Purdue University, USA.",
      "Earlier in his professional journey, Prof. Tripathy held senior leadership roles across globally reputed organizations including Federal Express (FedEx), Godrej-GE Appliances, Jasubhai Digital Media, and several international consulting and technology firms, where he led functions spanning sales, marketing, business strategy, and enterprise development across India and international markets.",
      "At Bennett University, Prof. Sidharth Shankar Tripathy leads the Centre for Innovation & Entrepreneurship, driving the University’s innovation, startup, and commercialization ecosystem. He also serves as a Professor of Practice in the School of Liberal Arts, where he mentors students and promotes interdisciplinary learning."
    ]
  }
];

const governanceCommittees = [
  {
    icon: Landmark,
    category: "Strategic Governance",
    title: "Executive Incubation Board",
    desc: "Governs institutional grant allocations, startup equity frameworks, DPIIT compliance, and strategic expansion of university incubation infrastructure.",
    members: ["Vice Chancellor", "CEO - Bennett Hatchery", "Chief Operating Officer", "Deans of Engineering, Management & Law"],
    accent: "from-blue-600 to-indigo-700"
  },
  {
    icon: Briefcase,
    category: "Investment & Capital",
    title: "Venture Investment & Seed Committee",
    desc: "Evaluates early-stage student & faculty ventures for milestone-based seed funding, prototype development grants, and external venture capital syndication.",
    members: ["Director - CIE", "Venture Partner - Fluid Ventures", "Lead Angel - Soonicorn", "Industry Sector Experts"],
    accent: "from-red-600 to-rose-700"
  },
  {
    icon: FileCheck2,
    category: "Intellectual Property",
    title: "IP & Commercialization Committee",
    desc: "Oversees patent drafting, trademark filings, technology transfer agreements, and institutional copyright protection for incubate technologies.",
    members: ["Dean of Research", "Head of Satyaki Legal IP Cell", "Director - CIE", "Patent Attorneys"],
    accent: "from-amber-500 to-orange-600"
  },
  {
    icon: Scale,
    category: "Policy & Compliance",
    title: "Ethics & Ecosystem Council",
    desc: "Ensures compliance with national startup policies, fair founder equity distributions, anti-plagiarism standards, and inclusive innovation opportunities.",
    members: ["Registrar", "Pro-Chancellor Nominee", "Faculty Mentor Representative", "Student E-Cell President"],
    accent: "from-emerald-500 to-teal-700"
  }
];

const governancePillars = [
  {
    number: "01",
    tag: "Fiduciary Stewardship",
    title: "Transparent Capital & Resource Governance",
    desc: "Robust institutional oversight guaranteeing equitable distribution of seed grants, public funds, and incubation support with complete transparency and compliance.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    tag: "Venture Safeguarding",
    title: "Proactive Legal & Intellectual Scaffolding",
    desc: "Comprehensive patent protection, trademark advisory, and clear IP assignment frameworks safeguarding student and faculty intellectual assets at every milestone.",
    icon: Scale,
  },
  {
    number: "03",
    tag: "Academic Integration",
    title: "Industry Aligned NEP & Venture Credits",
    desc: "Seamless institutional alignment between academic curricula, degree credits, and real-world incubation outcomes benchmarked to National Education Policy guidelines.",
    icon: BookOpen,
  }
];

export default function GovernancePage({ siteContents }: { siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leaderNavRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeLeader = leadershipMembers[activeIdx];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % leadershipMembers.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  useGSAP(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
      );
    }
  }, { dependencies: [activeIdx] });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && leaderNavRef.current) {
      const activeBtn = document.getElementById(`leader-btn-${activeIdx}`);
      if (activeBtn) {
        const container = leaderNavRef.current;
        const scrollLeft = activeBtn.offsetLeft - (container.clientWidth / 2) + (activeBtn.clientWidth / 2);
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
      }
    }
  }, [activeIdx]);

  useGSAP(
    () => {
      // Hero entrance animations
      gsap.fromTo(
        ".gov-hero-fade",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power2.out",
        }
      );

      // Awwwards-style fast & snappy masked text entrance
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".pillar-section",
          start: "top 85%",
          once: true,
        },
      });

      tl.fromTo(
        ".pillar-bar",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.4, ease: "expo.out" },
        0
      )
      .fromTo(
        ".pillar-num",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power4.out" },
        0.05
      )
      .fromTo(
        ".pillar-icon",
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.45, stagger: 0.06, ease: "back.out(2)" },
        0.05
      )
      .fromTo(
        ".pillar-text-line",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: "power4.out",
        },
        0.1
      )
      .fromTo(
        ".pillar-footer",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" },
        0.25
      );

      // Council cards scroll entrance
      gsap.fromTo(
        ".gov-card",
        { opacity: 0, y: 25 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5, 
          stagger: 0.08, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gov-card",
            start: "top 85%",
            once: true,
          }
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Head title="Leadership & Governance | Bennett University & Hatchery Foundation" />
      <Navbar />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[52vh] sm:min-h-[62vh] lg:min-h-[68vh] flex flex-col justify-end pb-8 sm:pb-14 lg:pb-28 overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
        <div className="absolute inset-0 z-0">
          <img
            src="/Banners/Governance.png"
            className="w-full h-full object-cover object-[75%_center] sm:object-right blur-[1.5px] sm:blur-[2px] scale-[1.02]"
            alt="Leadership & Governance Banner"
          />
          {/* Desktop Left-to-Right Heavy Cinematic Gradient */}
          <div
            className="absolute inset-0 pointer-events-none hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, #09090b 0%, #09090b 28%, rgba(9, 9, 11, 0.95) 40%, rgba(9, 9, 11, 0.78) 54%, rgba(9, 9, 11, 0.45) 70%, rgba(9, 9, 11, 0.12) 87%, rgba(9, 9, 11, 0) 100%)",
            }}
          />
          {/* Mobile Full-Screen Gradient: Heavy bottom-to-top and soft left darkening */}
          <div
            className="absolute inset-0 pointer-events-none md:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(9, 9, 11, 0.55) 0%, rgba(9, 9, 11, 0.75) 40%, rgba(9, 9, 11, 0.96) 82%, #09090b 100%)",
            }}
          />
          {/* Subtle base vignette so the image maintains contrast */}
          <div className="absolute inset-0 bg-black/25 pointer-events-none" />
        </div>

        <div className="relative z-30 w-full max-w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex flex-col items-start mt-16 sm:mt-28 lg:mt-32">
          <div className="w-10 sm:w-14 h-1 bg-[#C41230] mb-3 sm:mb-4 gov-hero-fade" />
          <div className="inline-flex items-center px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-3.5 sm:mb-4 gov-hero-fade">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase text-white">
              Bennett University • Leadership & Governance
            </span>
          </div>
          <h1 className="gov-hero-fade text-2xl xs:text-3xl sm:text-5xl lg:text-6xl xl:text-[5.2rem] font-serif font-black text-white leading-[1.12] sm:leading-[1.04] tracking-tight mb-3.5 sm:mb-5 max-w-5xl break-words [overflow-wrap:anywhere]">
            Leadership & Institutional <br className="hidden sm:inline" />
            <span className="text-[#C41230] dark:text-red-400"> Governance.</span>
          </h1>
          <p className="gov-hero-fade text-xs sm:text-lg lg:text-xl xl:text-2xl text-white/85 font-light max-w-2xl leading-relaxed">
            Guiding Bennett University's entrepreneurial ecosystem with fiduciary stewardship, strategic industry advisory, and visionary executive direction.
          </p>
        </div>
      </section>

      {/* 2. CORE LEADERSHIP DIRECTORY & INTERACTIVE DOSSIER */}
      <section className="py-10 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-slate-50 dark:bg-zinc-950 scroll-mt-24 transition-colors">
        <div 
          className="w-full scroll-mt-24"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="mb-8 lg:mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C41230]/10 dark:bg-red-950/40 text-[#C41230] dark:text-red-400 text-xs font-bold uppercase tracking-wider mb-2.5">
                Institutional Governance
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-slate-900 dark:text-white tracking-tight">
                Executive Leadership Team
              </h2>
              <div className="w-16 h-1 bg-[#C41230] mt-3 rounded-full mx-auto sm:mx-0" />
            </div>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Click any leader to review their strategic dossier & bio
            </p>
          </div>

          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-5 lg:gap-6 xl:gap-8 w-full items-stretch">
            
            {/* Left Column: List of Leaders that level and stretch vertically on desktop to match right card depth */}
            <div ref={leaderNavRef} className="flex flex-row lg:flex-col gap-2.5 sm:gap-3 lg:col-span-4 xl:col-span-4 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:h-full lg:min-h-[580px] xl:min-h-[600px]">
              {leadershipMembers.map((member, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <button
                    key={idx}
                    id={`leader-btn-${idx}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`snap-start whitespace-nowrap lg:whitespace-normal text-left p-3.5 sm:p-4 lg:px-5 lg:py-3.5 rounded-2xl relative group transition-all duration-300 border shrink-0 lg:flex-1 lg:flex lg:flex-col lg:justify-center cursor-pointer ${
                      isSelected 
                        ? "bg-white dark:bg-zinc-900 border-[#C41230] shadow-md ring-1 ring-[#C41230]/25 lg:scale-[1.01]" 
                        : "bg-white/80 dark:bg-zinc-900/50 border-slate-200/90 dark:border-zinc-800/80 hover:bg-white dark:hover:bg-zinc-900 hover:border-slate-300 dark:hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 w-full">
                      <div className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-[4.25rem] lg:h-[4.25rem] rounded-xl sm:rounded-2xl overflow-hidden shrink-0 border transition-all duration-300 block ${
                        isSelected 
                          ? "border-[#C41230] ring-2 ring-[#C41230]/25 shadow-md" 
                          : "border-slate-200 dark:border-zinc-700 group-hover:border-slate-400"
                      }`}>
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className={`font-serif text-sm sm:text-base lg:text-[1.05rem] xl:text-lg transition-colors duration-200 truncate ${
                          isSelected ? "font-bold text-slate-900 dark:text-white" : "font-semibold text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white"
                        }`}>
                          {member.name}
                        </h3>
                        <p className={`text-[10.5px] sm:text-[11px] uppercase tracking-wider mt-0.5 transition-colors duration-200 truncate ${
                          isSelected ? "text-[#C41230] font-bold" : "text-slate-400 dark:text-slate-500 font-medium"
                        }`}>
                          {member.role.split(/,|\n/)[0]}
                        </p>
                      </div>

                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isSelected 
                          ? "bg-[#C41230]/10 dark:bg-[#C41230]/20 text-[#C41230]" 
                          : "text-slate-300 dark:text-zinc-600 group-hover:text-slate-500 dark:group-hover:text-zinc-400"
                      }`}>
                        <ChevronRight size={15} className={`transition-transform duration-300 ${isSelected ? "translate-x-0.5" : "group-hover:translate-x-0.5"}`} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Leader Details (Bento Card Style) */}
            <div className="lg:col-span-8 xl:col-span-8 lg:h-full lg:min-h-[580px] xl:min-h-[600px] flex flex-col">
              <div className="bg-white dark:bg-zinc-900/90 rounded-3xl border border-[#C41230]/40 dark:border-[#C41230]/50 p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden h-full flex flex-col justify-between backdrop-blur-sm">
                
                {/* Background decorative glow - dual tone Blue & Red */}
                <div className="absolute -top-12 -right-12 w-72 h-72 bg-gradient-to-br from-[#003087]/8 via-[#C41230]/6 to-transparent rounded-full blur-3xl pointer-events-none" />

                <div ref={contentRef} className="relative z-10 flex flex-col h-full justify-between">
                  
                  {/* Top Profile Header */}
                  <div className="flex flex-col sm:flex-row gap-5 sm:gap-7 items-start sm:items-center pb-6 border-b border-slate-100 dark:border-zinc-800 shrink-0">
                    <div className="relative w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 xl:w-48 xl:h-48 rounded-2xl sm:rounded-3xl overflow-hidden shrink-0 shadow-lg border-2 border-white dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800">
                      <img src={activeLeader.image} alt={activeLeader.name} className="w-full h-full object-cover object-top" />
                    </div>
                    
                    <div className="flex flex-col justify-center flex-1">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-slate-900 dark:text-white mb-2 tracking-tight">
                        {activeLeader.name}
                      </h3>
                      
                      <p className="text-xs sm:text-sm font-semibold text-[#C41230] mb-3 leading-relaxed max-w-2xl whitespace-pre-line">
                        {activeLeader.role}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a 
                          href={`mailto:${activeLeader.email}`} 
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/60 hover:bg-[#003087] hover:text-white dark:hover:bg-[#003087] dark:hover:text-white text-xs font-semibold text-[#003087] dark:text-blue-300 transition-all shadow-sm group"
                        >
                          <Mail size={13} className="text-[#003087] dark:text-blue-400 group-hover:text-white transition-colors" />
                          <span>{activeLeader.email}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  {/* Biography Scroll Area */}
                  <div className="mt-6 flex-1 max-h-[300px] sm:max-h-[340px] lg:max-h-[360px] xl:max-h-[390px] overflow-y-auto pr-3.5 custom-scrollbar space-y-4 text-[13px] sm:text-sm lg:text-[14.5px] text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-justify">
                    {activeLeader.bio.map((para, i) => (
                      <p key={i} className="leading-relaxed">{para}</p>
                    ))}
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. GOVERNANCE PILLARS - FULL SPACE 3-COLUMN ARCHITECTURAL DIVISION (BALANCED BLUE & RED) */}
      <section className="pillar-section py-10 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-white dark:bg-zinc-900 border-y border-slate-200 dark:border-zinc-800 relative overflow-hidden transition-colors">
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-zinc-800 w-full border border-slate-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          {governancePillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            const isRed = idx === 1; // 01 Blue, 02 Red, 03 Blue
            return (
              <div 
                key={idx} 
                className="pillar-card group relative p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-between hover:bg-slate-50/70 dark:hover:bg-zinc-800/40 transition-all duration-300"
              >
                {/* Top Accent Bar */}
                <div className={`pillar-bar w-10 h-1 ${isRed ? "bg-[#C41230]" : "bg-[#003087] dark:bg-blue-500"} mb-6 group-hover:w-16 transition-all duration-300 rounded-full`} />

                <div>
                  {/* Number & Icon Header */}
                  <div className="flex items-center justify-between mb-6 overflow-hidden">
                    <span className={`pillar-num text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-slate-200 dark:text-zinc-800 ${
                      isRed ? "group-hover:text-[#C41230] dark:group-hover:text-red-400" : "group-hover:text-[#003087] dark:group-hover:text-blue-400"
                    } transition-colors duration-300 block`}>
                      {pillar.number}
                    </span>
                    <div className={`pillar-icon w-12 h-12 rounded-2xl bg-slate-100 dark:bg-zinc-800/80 border border-slate-200/80 dark:border-zinc-700/80 ${
                      isRed 
                        ? "text-[#C41230] dark:text-red-400 group-hover:bg-[#C41230] group-hover:text-white" 
                        : "text-[#003087] dark:text-blue-400 group-hover:bg-[#003087] group-hover:text-white dark:group-hover:bg-blue-600"
                    } flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-sm`}>
                      <IconComp size={22} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {/* Category Tag */}
                    <div className="overflow-hidden">
                      <span className={`pillar-text-line inline-block text-[11px] font-mono font-bold uppercase tracking-widest ${
                        isRed ? "text-[#C41230] dark:text-red-400" : "text-[#003087] dark:text-blue-400"
                      }`}>
                        {pillar.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="overflow-hidden">
                      <h3 className={`pillar-text-line text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white ${
                        isRed ? "group-hover:text-[#C41230] dark:group-hover:text-red-400" : "group-hover:text-[#003087] dark:group-hover:text-blue-400"
                      } transition-colors duration-300 leading-snug`}>
                        {pillar.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <div className="overflow-hidden pt-1">
                      <p className="pillar-text-line text-sm sm:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Status / Indicator */}
                <div className="pillar-footer mt-8 pt-4 border-t border-slate-100 dark:border-zinc-800/60 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  <span>Pillar {pillar.number}</span>
                  <span className={`${isRed ? "text-[#C41230]" : "text-[#003087] dark:text-blue-400"} opacity-0 group-hover:opacity-100 transition-opacity font-bold`}>
                    Institutional Standard →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. GOVERNANCE COMMITTEES & COUNCILS (ALTERNATING BLUE & RED BENTO CARDS) */}
      <section className="py-10 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 transition-colors">
        <div className="w-full">
          <div className="mb-6 lg:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200/80 dark:border-zinc-800/80">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003087]/10 dark:bg-blue-900/30 text-[#003087] dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-2.5">
                <Landmark size={13} />
                Institutional Framework
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-slate-900 dark:text-white tracking-tight">
                Committees & Advisory Councils
              </h2>
              <div className="w-16 h-1 bg-[#C41230] mt-3 rounded-full" />
            </div>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg font-light leading-relaxed">
              Independent governing bodies providing transparent evaluation, fiduciary oversight, and legal stewardship for all incubated startups.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 w-full items-stretch">
            {governanceCommittees.map((comm, idx) => {
              const IconComp = comm.icon;
              const isRed = idx % 2 === 1; // 0 Blue, 1 Red, 2 Blue, 3 Red
              return (
                <div
                  key={idx}
                  className={`gov-card group bg-white dark:bg-zinc-900/90 p-6 sm:p-7 xl:p-8 rounded-2xl border border-slate-200/90 dark:border-zinc-800 ${
                    isRed ? "hover:border-[#C41230]/60 dark:hover:border-[#C41230]/60" : "hover:border-[#003087]/60 dark:hover:border-blue-500/60"
                  } shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden backdrop-blur-sm`}
                >
                  {/* Card Top Glow Accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent ${
                    isRed ? "via-[#C41230]" : "via-[#003087]"
                  } to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-12 h-12 rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200/80 dark:border-zinc-700/80 ${
                        isRed 
                          ? "text-[#C41230] dark:text-red-400 group-hover:bg-[#C41230] group-hover:text-white" 
                          : "text-[#003087] dark:text-blue-400 group-hover:bg-[#003087] group-hover:text-white dark:group-hover:bg-blue-600"
                      } flex items-center justify-center group-hover:scale-105 transition-all duration-300 shadow-sm`}>
                        <IconComp size={22} />
                      </div>
                      <span className={`text-[10.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isRed 
                          ? "bg-red-50 dark:bg-red-950/40 text-[#C41230] dark:text-red-400 border border-red-200/60 dark:border-red-900/50" 
                          : "bg-blue-50 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/50"
                      }`}>
                        {comm.category}
                      </span>
                    </div>

                    <h3 className={`text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white ${
                      isRed ? "group-hover:text-[#C41230] dark:group-hover:text-red-400" : "group-hover:text-[#003087] dark:group-hover:text-blue-400"
                    } transition-colors duration-300 leading-snug mb-2.5`}>
                      {comm.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-6">
                      {comm.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-zinc-800/80 mt-auto">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5 flex items-center gap-1.5">
                      <CheckCircle2 size={12} className={isRed ? "text-[#C41230]" : "text-[#003087] dark:text-blue-400"} />
                      Council Composition
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {comm.members.map((member, mIdx) => (
                        <span
                          key={mIdx}
                          className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium border border-slate-200/80 dark:border-zinc-700/80"
                        >
                          {member}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION - DUAL TONE COLLEGIATE BLUE & RED */}
      <section className="relative py-10 sm:py-12 lg:py-14 bg-gradient-to-r from-[#001f54] via-[#0b1b36] to-[#1c080d] text-white border-t border-slate-800 overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        
        {/* Subtle dual radiant glow */}
        <div className="absolute -left-20 top-0 w-80 h-80 bg-[#003087]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-20 bottom-0 w-80 h-80 bg-[#C41230]/25 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider mb-6">
            Engage with Bennett Ecosystem
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white">
            Connect with Incubation Leadership
          </h2>
          <p className="mt-4 text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-light">
            Explore collaborative corporate partnerships, strategic advisory appointments, or pitch your venture to the Hatchery Investment Committee.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/bhf/mentors"
              className="px-8 py-3.5 rounded-xl font-bold bg-white text-[#003087] hover:bg-blue-50 transition-all shadow-md text-sm flex items-center gap-2 group"
            >
              Meet Mentor Network
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              href="/bhf/partners"
              className="px-8 py-3.5 rounded-xl font-bold bg-[#C41230] text-white hover:bg-red-700 transition-all shadow-md text-sm flex items-center gap-2 group"
            >
              Partner with Hatchery
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

