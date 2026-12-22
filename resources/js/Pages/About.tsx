import React, { useRef, useState, useEffect } from "react";
import { Link, Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Maximize } from "lucide-react";
import PartnerImageFrame from "@/Components/PartnerImageFrame";
import ImageLightbox from "@/Components/ImageLightbox";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const BENNETT_RED = "#C41230";

const impactTabs = [
  { 
    id: "01",
    title: "Investments & Seed Capital", 
    tagline: "Venture Financing & Grants",
    desc: "Catalyzing venture creation through ₹2Cr+ in seed disbursements under StartinUP and investor syndicates, providing founders the critical runway to build scalable tech companies.",
    image: "/assets/BHF/Impact/investments.jpg", 
    stats: [
      { value: "₹2Cr+", label: "Grant Capital Disbursed" }, 
      { value: "24", label: "Seed Funded Startups" }
    ] 
  },
  { 
    id: "02",
    title: "Student Venture Awards", 
    tagline: "Breakthrough Inventions & IP",
    desc: "Empowering university innovators to secure patents, triumph in national startup showcases, and convert campus prototypes into market-validated enterprises.",
    image: "/assets/BHF/Impact/awards.JPG", 
    stats: [
      { value: "120+", label: "Active Student Incubates" }, 
      { value: "35+", label: "Patents & IP Filed" }
    ] 
  },
  { 
    id: "03",
    title: "Educator & Mentor Honors", 
    tagline: "Academic Innovation Hubs",
    desc: "Recognizing faculty pioneers, departmental incubator directors, and research mentors who bridge cutting-edge university research with entrepreneurial commercialization.",
    image: "/assets/BHF/Impact/educator recognition.jpg", 
    stats: [
      { value: "50+", label: "Certified Faculty Mentors" }, 
      { value: "15+", label: "Departmental Incubators" }
    ] 
  },
  { 
    id: "04",
    title: "Leadership & Advisory", 
    tagline: "Global Networks & Governance",
    desc: "Connecting student founders directly with 100+ serial entrepreneurs, corporate venture arms, and industry stalwarts for dedicated 1-on-1 strategic growth advisory.",
    image: "/assets/BHF/Impact/leadership.JPG", 
    stats: [
      { value: "100+", label: "Industry Advisory Experts" }, 
      { value: "12k+", label: "Mentorship Hours" }
    ] 
  },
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

const AnimatedCounter = ({ target, suffix, prefix = "", className = "" }: { target: number; suffix: string; prefix?: string; className?: string }) => {
  const numRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasTriggered) {
          setHasTriggered(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;
    
    const el = numRef.current;
    if (!el) return;

    const obj = { val: 0 };
    
    gsap.to(obj, {
      val: target,
      duration: 2.5,
      ease: "power3.out",
      onUpdate: () => {
        if (el) el.innerHTML = Math.floor(obj.val).toString();
      }
    });
  }, [hasTriggered, target]);

  return (
    <div ref={containerRef} className={`flex items-baseline ${className}`}>
      {prefix && <span className="mr-0.5">{prefix}</span>}
      <span ref={numRef} className="tabular-nums">0</span>
      <span className={suffix.startsWith("+") ? "" : "ml-0.5"}>{suffix}</span>
    </div>
  );
};

const features = [
  {
    title: "Pre-Incubation Track",
    subtitle: "Entrepreneurship Boot Camp (EBC)",
    image: "/assets/BHF/Pre-Incubation Track/EBC 2.0.png",
    desc: "The Entrepreneurship Boot Camp (EBC) is Bennett University's flagship intensive venture-building program, designed to transform innovative ideas into scalable startups through experiential learning and expert mentorship. Led by Prof. Sidharth Tripathy—serial entrepreneur, Harvard alumnus, and Co-founder of the Indian School of Entrepreneurship—the eight-week program equips aspiring founders with the entrepreneurial mindset, practical skills, and strategic guidance needed to build successful ventures.\n\nThroughout the program, students validated ideas, built prototypes, collaborated with interdisciplinary teams, engaged with industry experts, and refined their business models through continuous feedback and iteration. Signature initiatives like Founders Dating enabled aspiring entrepreneurs to discover co-founders, build complementary teams, and foster meaningful collaborations.",
    link: "/programs/pre-incubation"
  },
  {
    title: "Incubation Track",
    subtitle: "CatalytiX",
    image: "/assets/BHF/Incubation Track/Card Image.jpeg",
    desc: "CatalytiX at Bennett Hatchery Foundation (BHF) supports startups from across India, regardless of their institutional affiliation. Designed for early-stage and growth-stage ventures, the program offers comprehensive support to help startups build scalable and sustainable businesses.\n\nIncubated startups gain access to experienced mentors, industry experts, investors, corporate networks, government schemes, workspace, business advisory services, legal and intellectual property guidance, and opportunities for market access and funding. Through a collaborative innovation ecosystem, BHF empowers entrepreneurs to accelerate growth, validate their business models, strengthen their market presence, and create lasting economic and social impact.",
    link: "/programs/incubation"
  },
  {
    title: "Acceleration Track",
    subtitle: "LaunchX",
    image: "/assets/BHF/Accelerator.jpeg",
    desc: "LaunchX is a structured growth program designed for promising startups that have moved beyond the idea stage and are ready to scale. The program provides intensive growth mentorship, direct corporate market access, industry connections, investor readiness, and strategic execution support.\n\nStartups in the LaunchX track receive tailored 1-on-1 CXO guidance, corporate pilot opportunities, VC syndicate pitching at bi-annual Demo Days, and post-incubation scale support to achieve sustainable enterprise growth and market expansion.",
    link: "/programs/accelerator"
  }
];

const testimonials = [
  { 
    text: "I am privileged to pursue my Fin-tech Start-up from Bennett Hatchery.", 
    name: "Sankarsh Chanda", 
    program: "B.Tech.", 
    batch: "2016- 20",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "I could not have found a better mentor for my creative arts startups than the passionate team at CIE", 
    name: "Ayesha Akhtar", 
    program: "MBA", 
    batch: null,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "CIE made me understand the true meaning of the word \"Entrepreneurship\" and has helped give a realistic shape to my Idea. I have enjoyed participating in the global Hult Prize Challenge through CIE.", 
    name: "Zaid Naim", 
    program: "BBA", 
    batch: null,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "I'm privileged to be a part Bennett Hatchery as it provides me with an environment to learn about entrepreneurship to and gain a window to investors. The partnership with Babson College is enriching our learning thorough global competitions", 
    name: "Aaryan Kapur", 
    program: "B.Tech.", 
    batch: null,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "Bennett University’s focus on startups/entrepreneurship is the key reason for my joining. I am thankful for all their support and guidance with my Bloackchain startup", 
    name: "Samyak Jain", 
    program: "B.Tech.", 
    batch: null,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "Thanks to CIE, I am getting exposure to global startup ecosystems!", 
    name: "Neharika Binani", 
    program: "BBA", 
    batch: null,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "Bennett Hatchery has helped in thinking out-of-the-box while I shaped my idea for a Startup. Along the way I have developed valuable entrepreneurial skills. This experience will remain as a priceless asset with me", 
    name: "Sanyam Harsha", 
    program: "B.Tech.", 
    batch: null,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "Entrepreneurship ideas, inspiration and innovation. It is the right place to be at!", 
    name: "Ayesha Akhtar", 
    program: "MBA", 
    batch: null,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "CIE is helping me push my limits and set new benchmarks for myself!", 
    name: "Surabhi Arora", 
    program: "MBA", 
    batch: "2016-20",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80"
  },
  { 
    text: "My social impact idea is taking shape, thanks to the great mentoring from CIE.", 
    name: "Neeraj Uppalapati", 
    program: "B.Tech", 
    batch: "2016-20",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&h=120&q=80"
  },
];

const leadershipMembers = [
  {
    name: "Mr. Vineet Jain",
    role: "Chancellor, Bennett University & MD, Times Group",
    image: "/assets/Leadership/vineet-jain.png",
    email: "Chancellor@bennett.edu.in",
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

function LeadershipSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const activeLeader = leadershipMembers[activeIdx];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % leadershipMembers.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  useGSAP(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, { dependencies: [activeIdx] });

  // Remove scrollIntoView on auto-change to avoid jumping/pulling screen focus
  useEffect(() => {
    // Keep tab row scroll state natural without forcing window/element scroll jumps
  }, [activeIdx]);

  return (
    <section id="governance" className="py-12 sm:py-16 px-4 sm:px-12 lg:px-24 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 scroll-mt-24">
      <div 
        id="chancellor-message"
        className="w-full scroll-mt-24"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="about-fade mb-10 text-center sm:text-left">
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-400 dark:text-zinc-500 mb-4">
            Our Visionaries
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-zinc-900 dark:text-white mb-4">
            Leadership & Governance
          </h2>
          <div className="w-16 h-1 bg-[#C41230] mx-auto sm:mx-0 rounded-full" />
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-16 w-full">
          {/* Left Column: List of Leaders */}
          <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible lg:border-l border-zinc-200 dark:border-zinc-800 lg:w-1/3 shrink-0 pb-4 lg:pb-0 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {leadershipMembers.map((member, idx) => (
              <button
                key={idx}
                id={`leader-btn-${idx}`}
                onClick={() => setActiveIdx(idx)}
                className={`snap-start whitespace-nowrap lg:whitespace-normal text-left px-5 lg:pl-6 py-3 lg:py-4 rounded-xl lg:rounded-none relative group transition-all duration-300 border lg:border-0 shrink-0 ${
                  activeIdx === idx 
                    ? "bg-zinc-50 dark:bg-zinc-900/50 border-zinc-300 dark:border-zinc-700 lg:border-transparent" 
                    : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 lg:border-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900/30"
                }`}
              >
                {/* Active Indicator Line (Desktop only) */}
                <div className={`hidden lg:block absolute left-[-1px] top-0 bottom-0 w-[3px] rounded-full transition-all duration-300 ${
                  activeIdx === idx ? "bg-[#C41230] scale-y-100 opacity-100" : "bg-transparent scale-y-0 opacity-0 group-hover:bg-zinc-300 group-hover:scale-y-100 group-hover:opacity-100"
                }`} />
                <h3 className={`font-serif text-lg sm:text-xl lg:text-2xl transition-colors duration-300 ${
                  activeIdx === idx ? "font-bold text-zinc-900 dark:text-white" : "font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300"
                }`}>
                  {member.name}
                </h3>
                <p className={`text-[10px] sm:text-xs uppercase tracking-wider mt-1 lg:mt-2 transition-colors duration-300 ${
                  activeIdx === idx ? "text-[#003087] dark:text-blue-400 font-semibold" : "text-zinc-400 dark:text-zinc-500"
                }`}>
                  {member.role.split(/,|\n/)[0]}
                </p>
              </button>
            ))}
          </div>

          {/* Right Column: Active Leader Details (Height matched to left column on desktop) */}
          <div className="lg:w-2/3 flex-1 relative h-auto lg:min-h-0">
            <div className="relative lg:absolute lg:inset-0 flex flex-col bg-zinc-50 dark:bg-zinc-900/30 rounded-[2rem] border-2 border-[#003087] p-6 sm:p-8 transition-all duration-500 shadow-md overflow-hidden h-full">
              <div ref={contentRef} className="flex flex-col h-full min-h-0">
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start mb-6 shrink-0">
                  <div className="w-24 h-24 sm:w-40 sm:h-40 lg:w-40 lg:h-40 xl:w-48 xl:h-48 rounded-2xl overflow-hidden shrink-0 shadow-lg border-2 border-[#C41230]">
                    <img src={activeLeader.image} alt={activeLeader.name} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-serif font-bold text-zinc-900 dark:text-white mb-2">{activeLeader.name}</h3>
                    <p className="text-sm sm:text-base font-semibold text-[#C41230] mb-3 leading-relaxed max-w-lg whitespace-pre-line">{activeLeader.role}</p>
                    <a href={`mailto:${activeLeader.email}`} className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#003087] hover:text-[#C41230] transition-colors border-b border-[#003087]/30 hover:border-[#C41230] pb-0.5 w-fit">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      {activeLeader.email}
                    </a>
                  </div>
                </div>
                
                <div className="max-h-[200px] lg:max-h-none flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4 text-[13px] sm:text-sm lg:text-[14px] xl:text-[15px] text-zinc-600 dark:text-zinc-400 font-light leading-relaxed min-h-0 text-justify">
                  {activeLeader.bio.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StartupTestimonials() {
  const N = testimonials.length;
  // Duplicate array 100 times for a flawless, truly infinite loop without transition resets
  const extendedTestimonials = Array(100).fill(testimonials).flat();
  
  // Start right in the middle of the massive array
  const [activeIndex, setActiveIndex] = useState(50 * N);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [cardWidth, setCardWidth] = useState(420);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setCardWidth(Math.min(containerRef.current.offsetWidth, 420));
      }
    };
    
    // Initial call
    if (typeof window !== 'undefined') {
      setTimeout(handleResize, 10);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // Auto-slide every 3 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  const handleNext = () => {
    setActiveIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => prev - 1);
  };

  // Mouse and Touch Drag Handlers
  const handleDragStart = (clientX: number) => {
    setTouchStart(clientX);
  };

  const handleDragMove = (clientX: number) => {
    setTouchEnd(clientX);
  };

  const handleDragEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section 
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 xl:px-12 w-full bg-zinc-50 dark:bg-zinc-950 overflow-hidden flex flex-col items-center relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Soft Background Gradient Orbs */}
      <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-gradient-to-br from-[#C41230]/10 to-transparent dark:from-[#C41230]/15 rounded-full blur-[80px] pointer-events-none z-0"></div>
      <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-gradient-to-tl from-[#003087]/10 to-transparent dark:from-[#003087]/15 rounded-full blur-[80px] pointer-events-none z-0"></div>

      {/* Decorative Quote Mark in Background */}
      <div className="absolute top-10 left-10 text-zinc-200/50 dark:text-zinc-800/40 select-none pointer-events-none z-0">
        <svg className="w-32 h-32 fill-current" viewBox="0 0 24 24">
          <path d="M14 17h3l2-4V7h-6v6h3M3 17h3l2-4V7H2v6h3l-2 4z" />
        </svg>
      </div>

      {/* Section Heading */}
      <div className="relative z-10 text-center mb-8">
        <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-450 dark:text-zinc-500 mb-4">
          Testimonials
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-zinc-905 dark:text-white mb-4">
          What our Startups say!
        </h2>
        <div className="w-16 h-1 bg-[#C41230] mx-auto rounded-full" />
      </div>

      {/* Carousel Window */}
      <div 
        ref={containerRef}
        className="relative w-full overflow-hidden py-6 cursor-grab active:cursor-grabbing z-10"
        onTouchStart={(e) => handleDragStart(e.targetTouches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.targetTouches[0].clientX)}
        onTouchEnd={handleDragEnd}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
      >
        {/* Slider Track */}
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(calc(50% - ${activeIndex * cardWidth}px - ${cardWidth / 2}px))`,
          }}
        >
          {extendedTestimonials.map((item, idx) => {
            const isCenter = idx === activeIndex;
            const isAdjacent = idx === activeIndex - 1 || idx === activeIndex + 1;
            
            // Get initials for the placeholder avatar
            const initials = item.name
              .split(" ")
              .map((n: string) => n[0])
              .join("")
              .substring(0, 2);

            return (
              <div
                key={idx}
                className={`shrink-0 px-2 sm:px-4 transition-all duration-500 ease-out select-none ${
                  isCenter 
                    ? "scale-105 opacity-100 z-20" 
                    : isAdjacent
                      ? "scale-[0.95] sm:scale-[0.90] opacity-100 z-10"
                      : "scale-[0.80] opacity-0 z-0 pointer-events-none"
                }`}
                style={{ width: `${cardWidth}px` }}
              >
                <div className={`relative h-full rounded-[2rem] py-6 px-6 sm:px-8 flex flex-col items-center text-center transition-all duration-500 overflow-hidden ${
                  isCenter 
                    ? "bg-white/80 dark:bg-zinc-900/90 backdrop-blur-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]" 
                    : "bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md shadow-none"
                }`}>
                  
                  {/* Active Card Subtle Accent Line */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 transition-opacity duration-500 bg-gradient-to-r from-[#003087] via-[#8c31a7] to-[#C41230] ${isCenter ? 'opacity-100' : 'opacity-0'}`}></div>

                  {/* Initials Avatar */}
                  <div className={`relative w-16 h-16 rounded-full flex items-center justify-center mb-4 shrink-0 transition-all duration-500 ${
                    isCenter ? "bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 shadow-inner" : "bg-zinc-50 dark:bg-zinc-800/50"
                  }`}>
                    {/* Gradient ring for active */}
                    <div className={`absolute inset-0 rounded-full p-[2px] transition-opacity duration-500 ${isCenter ? 'bg-gradient-to-br from-[#C41230]/30 to-[#003087]/30 opacity-100' : 'opacity-0'}`}>
                      <div className="w-full h-full bg-white dark:bg-zinc-900 rounded-full"></div>
                    </div>
                    
                    <span className={`relative z-10 font-serif font-bold text-xl transition-colors duration-500 ${
                      isCenter ? "bg-gradient-to-r from-[#003087] to-[#C41230] bg-clip-text text-transparent" : "text-zinc-400"
                    }`}>
                      {initials}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className={`font-serif font-bold text-lg transition-colors duration-500 ${
                    isCenter ? "text-zinc-900 dark:text-white" : "text-zinc-400 dark:text-zinc-500"
                  }`}>
                    {item.name}
                  </h3>
                  
                  {/* Meta Info */}
                  <p className={`text-[9px] tracking-[0.2em] uppercase mt-1.5 transition-colors duration-500 ${
                    isCenter ? "text-zinc-400 dark:text-zinc-500" : "text-zinc-300 dark:text-zinc-600"
                  }`}>
                    {item.program} {item.batch ? `• ${item.batch}` : ''}
                  </p>

                  {/* Quote mark ornament */}
                  <span className={`text-3xl font-serif leading-none mt-3 mb-1 select-none transition-colors duration-500 ${
                    isCenter ? "text-[#C41230]/20" : "text-[#C41230]/10"
                  }`}>
                    “
                  </span>

                  {/* Testimonial text */}
                  <p className={`font-light text-[13px] italic leading-relaxed flex-1 text-justify transition-colors duration-500 ${
                    isCenter ? "text-zinc-500 dark:text-zinc-300" : "text-zinc-300 dark:text-zinc-600"
                  }`}>
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="flex items-center gap-6 mt-8 relative z-10">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
          aria-label="Previous testimonial"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Dots Indicators */}
        <div className="flex gap-2">
          {testimonials.map((_, i) => {
            const isActive = (activeIndex % N) === i;
            return (
              <button
                key={i}
                onClick={() => {
                  const diff = i - (activeIndex % N);
                  setActiveIndex(activeIndex + diff);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? "w-6 bg-[#C41230]" : "w-1.5 bg-zinc-300 dark:bg-zinc-700"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            );
          })}
        </div>

        <button 
          onClick={handleNext}
          className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
          aria-label="Next testimonial"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeImpact, setActiveImpact] = useState(0);
  const [isHeroExpanded, setIsHeroExpanded] = useState(false);
  const [isImpactPaused, setIsImpactPaused] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const SLIDE_DURATION = 7000;
  const [impactKey, setImpactKey] = useState(0);

  const goToImpact = (index: number) => {
    setActiveImpact(index);
    setImpactKey((k) => k + 1);
  };

  useEffect(() => {
    if (isImpactPaused) return;
    const timer = setTimeout(() => {
      setActiveImpact((curr) => (curr + 1) % impactTabs.length);
      setImpactKey((k) => k + 1);
    }, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [activeImpact, isImpactPaused, impactKey]);




  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".about-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "power1.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              once: true,
            }
          }
        );
      });
    },
    { scope: containerRef }
  );

  const scrollPrev = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors selection:bg-[#C41230] selection:text-white">
      <Head title="About | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">

        {/*  HERO  */}
        <section className="relative w-full min-h-[100vh] overflow-hidden bg-[#05070f]">
          {/* Video Background */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto max-w-none -translate-x-1/2 -translate-y-1/2"
              style={{ opacity: 0.6 }}
            >
              <source src="/mixkit-open-office-space-914-full-hd.mp4" type="video/mp4" />
            </video>
          </div>
          {/* Clean, semi-transparent overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/30 lg:via-black/40 lg:to-transparent z-[1] pointer-events-none" />

          {/* CONTENT GRID */}
          <div className={`relative z-10 w-full flex flex-col justify-end px-4 sm:px-6 lg:px-8 xl:px-12 pb-6 sm:pb-[4vh] lg:pb-[4vh] pt-[max(110px,14vh)] sm:pt-[max(180px,15vh)] transition-[min-height] duration-300 ${
            isHeroExpanded ? "min-h-[115vh] sm:min-h-[100vh]" : "min-h-[100vh]"
          }`}>
            
            {/* Main two-column grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-6 items-end flex-grow">
              
              {/* LEFT — text block */}
              <div className="lg:col-span-12 xl:col-span-12 space-y-2.5 sm:space-y-3 lg:space-y-4">
                
                {/* Organization Header */}
                <div className="about-fade flex items-center gap-2.5 sm:gap-4 mb-2 sm:mb-4">
                  <div className="w-6 sm:w-12 h-[2px] bg-[#C41230] shrink-0"></div>
                  <span className="text-white text-xs sm:text-lg md:text-xl lg:text-2xl font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] drop-shadow-sm line-clamp-1">
                    Bennett Hatchery Foundation (BHF)
                  </span>
                </div>

                {/* Headline */}
                <h1 className="about-fade hero-title flex flex-col leading-[1.0] lg:leading-[0.95] tracking-tight sm:tracking-tighter pt-1">
                  <span className="block font-sans font-black uppercase text-white text-[clamp(1.85rem,5.5vw,5rem)]">
                    Where Startups
                  </span>
                  <span className="block font-sans font-extrabold uppercase text-white/90 text-[clamp(1.7rem,5vw,4.5rem)] mt-0.5 sm:mt-1">
                    Take <span className="font-serif italic font-black text-[#C41230] normal-case tracking-tight">Flight.</span>
                  </span>
                </h1>

                {/* Sub Tagline */}
                <p className="about-fade font-semibold text-white/95 text-xs sm:text-sm tracking-wide border-l-2 border-[#C41230] pl-3 py-0.5 mt-2 mb-4 sm:mb-6">
                  Developing Entrepreneurial Leaders for a Changing World.
                </p>

                {/* Description */}
                <div className="about-fade hero-sub text-white/80 text-[clamp(0.8rem,1.3vw,0.95rem)] font-light max-w-xl leading-relaxed pt-1 mb-6 sm:mb-8 text-justify">
                  <p className="inline">
                    {isHeroExpanded 
                      ? "Bennett Hatchery Foundation, at Bennett University, is a vibrant, growth-oriented innovation and entrepreneurship ecosystem committed to nurturing young minds and enabling the creation of scalable, high-impact ventures. As a DPIIT–recognised incubator, supported under StartinUP by the Government of Uttar Pradesh, and a registered Section 8 non-profit organization, the Hatchery offers comprehensive, end-to-end incubation support to early-stage start-ups and innovators."
                      : "Bennett Hatchery Foundation, at Bennett University, is a vibrant, growth-oriented innovation and entrepreneurship ecosystem committed to nurturing young minds and enabling the creation of scalable, high-impact ventures."}
                  </p>
                  <button 
                    onClick={() => setIsHeroExpanded(!isHeroExpanded)}
                    className="ml-2 font-semibold text-[#C41230] hover:text-[#e5193b] transition-colors cursor-pointer"
                  >
                    {isHeroExpanded ? "View Less" : "View More"}
                  </button>
                </div>

                {/* Buttons & Logos */}
                <div className="about-fade hero-btn flex flex-col lg:flex-row gap-6 lg:gap-12 items-start lg:items-center w-full lg:justify-between mt-6 sm:mt-8">
                  <Link href="/opportunities"
                    className="group inline-flex items-center justify-center gap-2.5 font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl text-[11px] sm:text-xs text-white tracking-widest uppercase shrink-0 w-full sm:w-auto"
                    style={{ backgroundColor: BENNETT_RED, boxShadow: "0 0 0 0 #C4123000" }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 12px 40px -8px #C4123080")}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 0 0 #C4123000")}
                  >
                    <span>Apply for Funding</span>
                    <ArrowUpRight size={14} className="group-hover:rotate-12 transition-transform" />
                  </Link>

                  <div className="flex flex-col gap-2.5 sm:gap-3 lg:items-end w-full sm:w-auto">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-white/90">Supported by</span>
                    <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-2.5 sm:gap-4 lg:gap-5 bg-white px-3 sm:px-5 lg:px-6 py-2.5 sm:py-4 rounded-xl w-full sm:w-fit max-w-full overflow-hidden shadow-lg">
                      <img src="/assets/Official Logos/StartinUP Logo.png" alt="StartinUP" className="h-6 sm:h-10 lg:h-12 xl:h-14 w-auto object-contain shrink" />
                      <div className="w-px h-5 sm:h-8 lg:h-10 bg-slate-300 shrink-0"></div>
                      <img src="/assets/Official Logos/Startup India_ Logo.png" alt="Startup India" className="h-6 sm:h-10 lg:h-12 xl:h-14 w-auto object-contain shrink" />
                      <div className="w-px h-5 sm:h-8 lg:h-10 bg-slate-300 shrink-0"></div>
                      <img src="/assets/Our Partners/MSME_LOGO.png" alt="MSME" className="h-6 sm:h-10 lg:h-12 xl:h-14 w-auto object-contain shrink" />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom bar — scroll + separator line */}
            <div className="about-fade mt-6 sm:mt-10 flex items-center justify-end">
              <div className="flex items-center gap-2 text-white/70 text-[10px] font-mono tracking-widest">
                <span>SCROLL</span>
                <div className="w-px h-6 bg-white/40" />
              </div>
            </div>
          </div>
        </section>

        {/*  THE STORY (ARTICLE LAYOUT)  */}
        <section className="py-8 sm:py-12 px-4 sm:px-12 lg:px-24 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
            <div className="lg:w-2/5 flex-shrink-0">
              <div className="about-fade relative">
                <div className="absolute -left-4 sm:-left-8 top-2 bottom-2 w-[3px] bg-gradient-to-b from-[#C41230] to-transparent rounded-full opacity-60 hidden sm:block"></div>
                
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm mb-6 sm:mb-8">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C41230] animate-pulse"></div>
                  <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-zinc-600 dark:text-zinc-400 mt-0.5">
                    About Us
                  </span>
                </div>
                
                <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-bold text-zinc-900 dark:text-white leading-[1.1] tracking-tight mb-6">
                  Our <span className="bg-gradient-to-r from-[#003087] via-[#8c31a7] to-[#C41230] bg-clip-text text-transparent italic">Ecosystem.</span>
                </h2>
              </div>
            </div>
            <div className="lg:w-3/5 space-y-8 text-base sm:text-lg lg:text-xl text-zinc-600 dark:text-zinc-400 font-light leading-relaxed text-justify">
              <p className="about-fade">
                The Foundation provides both physical and virtual incubation, complemented by domain-specific and business mentoring, access to funding opportunities, and strong industry and ecosystem linkages. Its structured programs are designed to guide start-ups through critical stages of ideation, validation, and early growth.
              </p>
              <p className="about-fade">
                The ecosystem is further strengthened through collaborations with corporates, investors, government bodies, and international networks, enabling start-ups to adopt global best practices and access broader market opportunities.
              </p>
            </div>
          </div>
        </section>

      {/* 
          CINEMATIC FULL-WIDTH VISUAL STORYTELLER: OUR IMPACT (Light & Dark Theme Adaptive)
       */}
      <section id="impact" className="relative py-16 sm:py-24 px-4 sm:px-12 lg:px-24 w-full bg-white dark:bg-[#070913] text-zinc-900 dark:text-white overflow-hidden border-b border-[#003087]/20 dark:border-white/10 scroll-mt-24 transition-colors duration-300">
        {/* Hardware-accelerated CSS keyframe for silky smooth 60fps progress fill */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes impactLinearFill {
            from { transform: scaleX(0); }
            to { transform: scaleX(1); }
          }
        `}} />

        {/* Subtle Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#003087]/10 dark:bg-[#003087]/25 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C41230]/10 dark:bg-[#C41230]/20 rounded-full blur-[128px] pointer-events-none" />
        
        {/* Section Header */}
        <div className="relative z-10 mb-10 sm:mb-14">
          <div className="about-fade inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50/70 dark:bg-white/[0.06] border border-[#003087]/30 dark:border-white/15 backdrop-blur-md shadow-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] animate-pulse"></span>
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#003087] dark:text-blue-300">
              Our Impact Story
            </span>
          </div>

          <h2 className="about-fade text-3xl sm:text-5xl lg:text-[3.8rem] font-serif font-bold text-zinc-900 dark:text-white leading-[1.1] tracking-tight max-w-4xl mb-6">
            Impacting over <span className="bg-gradient-to-r from-[#003087] via-[#8c31a7] to-[#C41230] dark:from-blue-400 dark:via-indigo-300 dark:to-[#C41230] bg-clip-text text-transparent italic">5,000 visionary founders</span> and global startup cohorts.
          </h2>

          <p className="about-fade text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-light max-w-3xl text-justify">
            Transforming bold campus ideas into scalable, funded, and patent-backed enterprises across nationwide innovation corridors.
          </p>
        </div>

        {/* 5-Column High-Contrast Architectural Milestone Counter Grid with Strong Borders */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[1.5px] bg-gradient-to-r from-[#003087]/50 via-[#C41230]/60 to-[#003087]/50 dark:from-[#003087]/70 dark:via-[#C41230]/75 dark:to-[#003087]/70 rounded-2xl overflow-hidden border-2 border-[#003087]/50 dark:border-[#003087]/70 my-8 sm:my-12 shadow-md dark:shadow-2xl ring-1 ring-[#003087]/20 dark:ring-white/10">
          {[
            { target: 120, prefix: "₹", suffix: "Cr+", label: "Funds Raised" },
            { target: 200, prefix: "", suffix: "+", label: "Jobs Created" },
            { target: 80, prefix: "", suffix: "+", label: "Startups Incubated" },
            { target: 30, prefix: "", suffix: "+", label: "Industry Mentors" },
            { target: 20, prefix: "", suffix: "+", label: "Strategic Partners" },
          ].map((stat, idx) => (
            <div 
              key={idx} 
              className="about-fade relative group bg-white dark:bg-[#0b0e1b]/95 hover:bg-blue-50/40 dark:hover:bg-[#12172d] transition-all duration-300 p-5 sm:p-7 flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-transparent group-hover:bg-gradient-to-r group-hover:from-[#003087] group-hover:to-[#C41230] transition-all duration-300" />
              
              <div className="mb-4">
                <span className="text-[10px] font-mono tracking-widest text-[#003087] dark:text-blue-400 font-bold uppercase">
                  KPI 0{idx + 1}
                </span>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white group-hover:text-[#003087] dark:group-hover:text-blue-300 transition-colors mt-1">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
              </div>

              <div className="text-sm sm:text-[15px] lg:text-base font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 border-t-2 border-[#003087]/20 dark:border-blue-500/25 pt-3.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Cinematic Media Gallery Split View */}
        <div 
          className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          onMouseEnter={() => setIsImpactPaused(true)}
          onMouseLeave={() => setIsImpactPaused(false)}
        >
          {/* Left Column: Interactive Story Dimensions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#003087]/15 dark:border-blue-500/20">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#003087] dark:text-blue-400">
                  Impact Dimensions
                </span>
                <span className="text-[11px] font-mono text-[#C41230] font-semibold">
                  0{activeImpact + 1} / 0{impactTabs.length}
                </span>
              </div>

              {impactTabs.map((tab, idx) => {
                const isActive = idx === activeImpact;
                return (
                  <button
                    key={idx}
                    onClick={() => goToImpact(idx)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-300 relative overflow-hidden group ${
                      isActive 
                        ? "bg-red-50/40 dark:bg-white/[0.08] border-[#C41230]/40 dark:border-[#C41230]/50 shadow-md dark:shadow-xl ring-1 ring-[#C41230]/20" 
                        : "bg-white dark:bg-white/[0.02] border-[#003087]/15 dark:border-white/10 hover:bg-blue-50/30 dark:hover:bg-white/[0.05] hover:border-[#003087]/35 dark:hover:border-[#003087]/40 text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    {/* Active Accent Bar */}
                    <div 
                      className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${
                        isActive ? "bg-[#C41230]" : "bg-transparent group-hover:bg-[#003087]/40 dark:group-hover:bg-blue-400/40"
                      }`} 
                    />

                    {/* Auto-progress animation bar (Buttery Smooth 60fps GPU-accelerated) */}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-red-100 dark:bg-white/10 overflow-hidden">
                        <div 
                          key={`${idx}-${impactKey}`}
                          className="w-full h-full bg-gradient-to-r from-[#003087] via-[#8c31a7] to-[#C41230] origin-left"
                          style={{
                            animation: `impactLinearFill ${SLIDE_DURATION}ms linear forwards`,
                            animationPlayState: isImpactPaused ? 'paused' : 'running',
                            willChange: 'transform',
                          }}
                        />
                      </div>
                    )}

                    <div className="pl-2">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className={`text-[11px] font-mono font-bold tracking-widest uppercase ${isActive ? "text-[#C41230]" : "text-zinc-400 dark:text-zinc-500"}`}>
                          {tab.tagline}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                          {tab.id}
                        </span>
                      </div>

                      <h3 className={`text-lg sm:text-xl font-serif font-bold transition-colors ${isActive ? "text-zinc-900 dark:text-white" : "text-zinc-800 dark:text-zinc-300 group-hover:text-[#003087] dark:group-hover:text-blue-300"}`}>
                        {tab.title}
                      </h3>

                      {isActive && (
                        <div className="mt-2.5 pt-2.5 border-t border-red-200/60 dark:border-white/10">
                          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed mb-3 text-justify">
                            {tab.desc}
                          </p>
                          <div className="grid grid-cols-2 gap-3 pt-1">
                            {tab.stats.map((s, i) => (
                              <div key={i} className="bg-white dark:bg-black/30 rounded-lg p-2.5 border border-red-200/60 dark:border-white/10 shadow-xs">
                                <span className="text-lg sm:text-xl font-serif font-bold text-zinc-900 dark:text-white block">
                                  {s.value}
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block leading-tight mt-0.5">
                                  {s.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Cinematic Media Frame */}
          <div className="lg:col-span-7 flex flex-col">
            <div 
              onClick={() => setSelectedImage(impactTabs[activeImpact]?.image || null)}
              className="relative w-full h-[360px] sm:h-[450px] lg:h-full min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden border-2 border-[#003087]/25 dark:border-[#003087]/50 hover:border-[#C41230]/40 dark:hover:border-[#C41230]/60 transition-colors duration-300 bg-zinc-100 dark:bg-zinc-950 shadow-xl dark:shadow-[0_25px_60px_rgba(0,0,0,0.6)] group cursor-pointer"
            >
              {/* Image Transition */}
              {impactTabs.map((tab, idx) => (
                <div 
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    idx === activeImpact ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={tab.image}
                    alt={tab.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
              ))}

              {/* Hover overlay with Click to Enlarge button */}
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-25 pointer-events-none">
                <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3.5 py-1.5 rounded shadow-xl transform -translate-y-1 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                  <Maximize size={12} />
                  Click to enlarge
                </span>
              </div>

              {/* Cinematic Vignettes & Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35 z-20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent z-20 pointer-events-none" />

              {/* Media Controls: Top Right */}
              <div className="absolute top-4 right-4 z-30 flex items-center gap-1.5 bg-white/90 dark:bg-black/75 backdrop-blur-md p-1 rounded-full border border-[#003087]/30 dark:border-white/20 shadow-sm">
                <button
                  onClick={() => setIsImpactPaused(!isImpactPaused)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-[#003087] dark:hover:text-white hover:bg-blue-50 dark:hover:bg-white/10 transition-colors"
                  title={isImpactPaused ? "Resume slideshow" : "Pause slideshow"}
                  aria-label="Toggle pause slideshow"
                >
                  {isImpactPaused ? <Play size={13} /> : <Pause size={13} />}
                </button>
                <div className="w-px h-4 bg-[#003087]/20 dark:bg-white/20" />
                <button
                  onClick={() => goToImpact((activeImpact - 1 + impactTabs.length) % impactTabs.length)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-[#003087] dark:hover:text-white hover:bg-blue-50 dark:hover:bg-white/10 transition-colors"
                  title="Previous dimension"
                  aria-label="Previous dimension"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => goToImpact((activeImpact + 1) % impactTabs.length)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-[#003087] dark:hover:text-white hover:bg-blue-50 dark:hover:bg-white/10 transition-colors"
                  title="Next dimension"
                  aria-label="Next dimension"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Bottom Thumbnails Strip */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 p-2 rounded-xl bg-white/90 dark:bg-black/70 backdrop-blur-md border border-[#003087]/20 dark:border-white/15 shadow-lg">
                {impactTabs.map((tab, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToImpact(idx)}
                    className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      idx === activeImpact 
                        ? "border-[#C41230] scale-105 shadow-md shadow-[#C41230]/25" 
                        : "border-[#003087]/20 dark:border-white/20 opacity-70 hover:opacity-100 hover:border-[#003087]/50"
                    }`}
                    title={tab.title}
                    aria-label={tab.title}
                  >
                    <img src={tab.image} alt={tab.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

        {/*  THE 4 M's / PROGRAMS (Minimalist Grid)  */}
        <section id="programs" className="py-8 sm:py-12 px-4 sm:px-12 lg:px-24 w-full border-b border-zinc-100 dark:border-zinc-800/50 bg-zinc-50 dark:bg-zinc-900/20 scroll-mt-24">
          <div className="about-fade mb-12 sm:mb-16 max-w-4xl relative">
            <div className="absolute -left-4 sm:-left-8 top-2 bottom-2 w-[3px] bg-gradient-to-b from-[#C41230] to-transparent rounded-full opacity-60 hidden sm:block"></div>
            
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm mb-5 sm:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C41230] animate-pulse"></div>
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-zinc-600 dark:text-zinc-400 mt-0.5">
                Our Programs & Offerings
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl lg:text-[4rem] font-serif font-bold text-zinc-900 dark:text-white leading-[1.1] tracking-tight mb-5">
              Where world-class <span className="bg-gradient-to-r from-[#003087] via-[#8c31a7] to-[#C41230] bg-clip-text text-transparent italic">ventures take shape.</span>
            </h2>
            
            <p className="text-base sm:text-lg lg:text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed font-light max-w-3xl text-justify">
              Empowering visionary founders with capital, global mentorship, advanced labs, and strategic market access to build game-changing companies.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:gap-8">
            {features.map((feature, idx) => {
              // Unique border and accent colors for each program track
              const cardBorderColor = 
                idx === 0 
                  ? "border-[#C41230]/40 dark:border-[#C41230]/40 hover:border-[#C41230] dark:hover:border-[#C41230]"
                  : idx === 1
                  ? "border-[#003087]/40 dark:border-blue-500/40 hover:border-[#003087] dark:hover:border-blue-400"
                  : "border-[#C41230]/40 dark:border-red-500/40 hover:border-[#003087] dark:hover:border-blue-400";

              const topBarBg =
                idx === 0
                  ? "bg-[#C41230] group-hover:bg-[#003087]"
                  : idx === 1
                  ? "bg-[#003087] dark:bg-blue-600 group-hover:bg-[#C41230]"
                  : "bg-gradient-to-r from-[#C41230] to-[#003087]";

              const eyebrowColor =
                idx === 0
                  ? "text-[#C41230] dark:text-red-400"
                  : idx === 1
                  ? "text-[#003087] dark:text-blue-400"
                  : "text-[#C41230] dark:text-red-400";

              const imgBorderColor =
                idx === 0
                  ? "border-[#C41230]/20 dark:border-red-900/30"
                  : idx === 1
                  ? "border-[#003087]/20 dark:border-blue-900/30"
                  : "border-[#C41230]/20 dark:border-red-900/30";

              return (
                <div 
                  key={idx} 
                  id={idx === 0 ? "pre-incubation" : idx === 1 ? "incubation" : "accelerator"}
                  className={`about-fade group relative flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white dark:bg-zinc-950 border-2 ${cardBorderColor} shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-2xl transition-all duration-500 scroll-mt-28 p-4 sm:p-5 lg:p-6 gap-5 lg:gap-8 h-[540px] sm:h-[550px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden`}
                >
                  {/* Architectural top micro-accent indicator bar */}
                  <div className={`absolute top-0 ${idx % 2 === 1 ? 'right-6' : 'left-6'} w-20 h-[3px] ${topBarBg} group-hover:w-36 transition-all duration-500 rounded-full`} />
                  
                  {/* Image Header / Side Image with Crisp Architectural Frame - Clickable */}
                  {feature.link ? (
                    <Link 
                      href={feature.link}
                      className={`h-40 sm:h-48 lg:h-full lg:w-5/12 overflow-hidden relative shrink-0 border ${imgBorderColor} bg-zinc-100 dark:bg-zinc-900 block group/img cursor-pointer rounded-xl sm:rounded-2xl`}
                      title={`Explore ${feature.subtitle}`}
                    >
                      <img 
                        src={feature.image} 
                        alt={feature.subtitle} 
                        className="w-full h-full object-cover lg:absolute lg:inset-0 group-hover:scale-105 transition-transform duration-700 ease-out" 
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${idx % 2 === 1 ? 'lg:bg-gradient-to-l' : 'lg:bg-gradient-to-r'} from-black/40 via-transparent to-transparent pointer-events-none`} />

                      {/* Hover indicator on image */}
                      <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 shadow-md">
                        <ArrowUpRight size={16} />
                      </div>
                    </Link>
                  ) : (
                    <div className={`h-40 sm:h-48 lg:h-full lg:w-5/12 overflow-hidden relative shrink-0 border ${imgBorderColor} bg-zinc-100 dark:bg-zinc-900 rounded-xl sm:rounded-2xl`}>
                      <img 
                        src={feature.image} 
                        alt={feature.subtitle} 
                        className="w-full h-full object-cover lg:absolute lg:inset-0 group-hover:scale-105 transition-transform duration-700 ease-out" 
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${idx % 2 === 1 ? 'lg:bg-gradient-to-l' : 'lg:bg-gradient-to-r'} from-black/40 via-transparent to-transparent pointer-events-none`} />
                    </div>
                  )}

                  {/* Content Body */}
                  <div className="flex flex-col flex-1 h-[calc(100%-11rem)] sm:h-[calc(100%-13rem)] lg:h-full justify-between min-h-0 overflow-hidden">
                    <div className="shrink-0 mb-3.5 sm:mb-4">
                      {/* Architectural eyebrow with hairline rule */}
                      <div className="flex items-center gap-3 mb-1.5 sm:mb-2">
                        <span className={`text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase ${eyebrowColor}`}>
                          {feature.title}
                        </span>
                        <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                        <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 shrink-0">
                          0{idx + 1} / 03
                        </span>
                      </div>

                    <h3 className="text-2xl sm:text-[1.7rem] lg:text-[1.85rem] font-serif font-bold text-zinc-900 dark:text-white tracking-tight leading-snug">
                      {feature.subtitle}
                    </h3>

                    {/* Differentiator hairline between heading and content */}
                    <div className="w-full h-px bg-zinc-200 dark:bg-zinc-800 mt-2.5 sm:mt-3" />
                  </div>

                  {/* Visible Vertical Scrollbar Content Container */}
                  <div className="flex-1 min-h-0 pr-3 sm:pr-4 program-card-scrollbar">
                    <p className="text-zinc-600 dark:text-zinc-400 font-normal text-sm sm:text-[15px] lg:text-[15.5px] leading-relaxed whitespace-pre-wrap text-justify">
                      {feature.desc}
                    </p>
                  </div>

                  {/* Architectural Action Row */}
                  <div className="flex items-center justify-between gap-4 pt-3 mt-2 border-t border-zinc-100 dark:border-zinc-800/80 shrink-0">
                    <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#003087] animate-pulse" />
                      <span>Scroll text for details</span>
                    </div>
                    
                    {feature.link && (
                      <Link
                        href={feature.link}
                        className="group/btn inline-flex items-center gap-2.5 px-5 py-2.5 sm:px-6 sm:py-2.5 border-2 border-zinc-300 dark:border-zinc-700 hover:border-[#003087] dark:hover:border-[#003087] bg-zinc-50 dark:bg-zinc-900 hover:bg-[#003087] hover:text-white dark:hover:bg-[#003087] dark:hover:text-white text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-sm rounded-xl"
                      >
                        <span>Explore Program</span>
                        <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </section>

        {/*  PARTNERS MARQUEE  */}
        <section className="border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-12 overflow-hidden" style={{ backgroundColor: "#003087" }}>
          <div className="w-full px-8 sm:px-16 lg:px-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <h2 className="about-fade text-2xl sm:text-3xl font-serif font-medium text-white leading-snug max-w-xl">
                Working with businesses and philanthropists committed to our community's success.
              </h2>
              <a href="#contact" className="about-fade group inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white border-b border-white/30 hover:border-white pb-1 transition-all">
                Partner with us <ArrowUpRight size={14} className="group-hover:rotate-12 transition-transform" />
              </a>
            </div>

            {/* Infinite Marquee Ticker */}
            <div className="about-fade marquee-wrapper">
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
        
        {/*  LEADERSHIP VISIT  */}
        <LeadershipSection />

        {/*  STARTUP TESTIMONIALS  */}
        <StartupTestimonials />
      </main>

      <Footer />

      {/* Image Lightbox Modal */}
      <ImageLightbox 
        src={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
}
