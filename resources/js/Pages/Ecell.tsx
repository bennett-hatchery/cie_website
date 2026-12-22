import React, { useRef, useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ImageLightbox from "@/Components/ImageLightbox";
import { Maximize } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const events = [
  {
    title: "E-summit NEC competition",
    points: [
      "Bennett E-cell participated in the E-Summit NEC Competition at IIT Bombay to promote entrepreneurship and innovation.",
      "Activities included competition presentations, networking with industry professionals, and attending workshops.",
      "The team secured the 2nd runner-up position, highlighting their teamwork, resilience, and innovative thinking.",
      "The experience provided valuable learnings and opportunities for future entrepreneurial endeavours."
    ]
  },
  {
    title: "Babson Global Student Challenge",
    points: [
      "The Babson Global Student Challenge was an Ideathon promoting entrepreneurship and innovation.",
      "Participants presented business concepts to judges, gaining valuable feedback and networking opportunities.",
      "Amazing prizes incentivized creativity and problem-solving.",
      "The competition aimed at addressing UNSDGs, catalyzing learning, and fostering purpose through impactful, entrepreneurial solutions for societal benefit."
    ]
  },
  {
    title: "Karobaar Carnival",
    points: [
      "The Karobaar Karnival, organized by Sparks, is a three-day extravaganza filled with entrepreneurial excitement.",
      "Day one features Clubs Crossroads, showcasing innovative ideas and pitches from various clubs.",
      "Activities include Logo Showdown and an interactive session with Khalid Wani, offering valuable insights for budding entrepreneurs.",
      "Karobaar Karnival offers diverse stalls, unique products, and networking opportunities, celebrating entrepreneurship and creativity."
    ]
  },
  {
    title: "Startup Mahakumbh",
    points: [
      "The Startup Mahakumbh event at Pragati Maidan, Delhi, was a pivotal gathering for startups and innovation.",
      "It served as a platform for aspiring entrepreneurs to showcase their ideas, network with professionals, and understand the startup ecosystem.",
      "Workshops and seminars led by experts imparted valuable knowledge in entrepreneurship, technology, and business development.",
      "Startups capitalized on the opportunity to pitch to investors and customers, enhancing their visibility and growth prospects.",
      "Keynotes and talks from successful entrepreneurs inspired participants to pursue their entrepreneurial ambitions with zeal."
    ]
  }
];

const team = [
  { sl: 1, name: "Arni Lata", position: "Secretary", batch: "2023" },
  { sl: 2, name: "Ansh Singhal", position: "Joint Secretary", batch: "2023" },
  { sl: 3, name: "Sunidhee Nibheria", position: "Chief of Marketing", batch: "2023" },
  { sl: 4, name: "Tanishq Batra", position: "Chief of Marketing", batch: "2023" },
  { sl: 5, name: "Saransh Jain", position: "Chief of Startup Support", batch: "2023" },
  { sl: 6, name: "Shruti Srivastava", position: "Chief of Operations", batch: "2024" },
  { sl: 7, name: "Dhruv Mehta", position: "Head of Design", batch: "2024" },
  { sl: 8, name: "Ananya Mishra", position: "Head of Sponsorship", batch: "2024" },
  { sl: 9, name: "Jaanvi Mutreja", position: "Head of Pr and Outreach", batch: "2024" },
  { sl: 10, name: "Varun Jain", position: "Head of Pr and Outreach", batch: "2024" },
  { sl: 11, name: "Akkshat Trivedi", position: "Head of Social Media", batch: "2024" },
  { sl: 12, name: "Manish Solanki", position: "Head of Operations", batch: "2024" },
  { sl: 13, name: "Rahul Gujjar", position: "Head of Tech", batch: "2024" },
  { sl: 14, name: "Riddhima Srivastava", position: "Operations Team", batch: "2024" },
  { sl: 15, name: "Ishaan Sharma", position: "Operations Team", batch: "2024" },
  { sl: 16, name: "Aarushi Chakrabarty", position: "Operations Team", batch: "2024" },
  { sl: 17, name: "Arya", position: "Operations Team", batch: "2024" },
  { sl: 18, name: "Nemi Jangir", position: "Operations Team", batch: "2024" },
  { sl: 19, name: "Sanchit Sirohi", position: "Events Team", batch: "2024" },
  { sl: 20, name: "Aditi Srivastava", position: "Events Team", batch: "2024" },
  { sl: 21, name: "Devanshi Pupneja", position: "Events Team", batch: "2024" },
  { sl: 22, name: "Archit Gupta", position: "Events Team", batch: "2024" },
  { sl: 23, name: "Ayushika Verma", position: "Design Team", batch: "2024" },
  { sl: 24, name: "Avni", position: "Design Team", batch: "2024" },
  { sl: 25, name: "Kunal Hooda", position: "Design Team", batch: "2024" },
  { sl: 26, name: "Diwakar Puchhrat", position: "Design Team", batch: "2024" },
  { sl: 27, name: "Kartikeya Singh", position: "Multimedia Team", batch: "2024" },
  { sl: 28, name: "Krishna Goyal", position: "Multimedia Team", batch: "2024" },
  { sl: 29, name: "Akansha Bhutani", position: "Social Media Team", batch: "2024" },
  { sl: 30, name: "Janwi Singh", position: "Pr and Outreach Team", batch: "2024" },
  { sl: 31, name: "Yedunandan Yadav", position: "Pr and Outreach Team", batch: "2024" },
  { sl: 32, name: "Himani Puri", position: "Sponsorship Team", batch: "2024" },
  { sl: 33, name: "Pranay Wadhwa", position: "Sponsorship Team", batch: "2024" },
  { sl: 34, name: "Parth Gaur", position: "Sponsorship Team", batch: "2024" },
  { sl: 35, name: "Janvi Parghai", position: "Sponsorship Team", batch: "2024" },
  { sl: 36, name: "Anushka Mishra", position: "Sponsorship Team", batch: "2024" },
  { sl: 37, name: "Divine Gupta", position: "Sponsorship Team", batch: "2024" }
];

export default function EcellPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".ecell-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            }
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors">
      <Navbar />

      <main className="flex-1">

        {/*  HERO  */}
        <section className="relative min-h-[45vh] sm:min-h-[60vh] flex flex-col justify-end overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: "url('/assets/Official%20Logos/E%20Cell%20Logo%20horizontal.jpg')",
              opacity: 0.45
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent z-10" />
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#C41230]" />

          <div className="relative z-20 w-full px-4 sm:px-12 lg:px-24 pb-12 sm:pb-16 pt-24 sm:pt-36 w-full">
            <p className="ecell-fade text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-white/70 mb-3 sm:mb-6">
              BHF / Student Initiatives
            </p>
            <h1 className="ecell-fade text-3xl sm:text-6xl md:text-7xl font-serif font-bold text-white leading-[1.1] tracking-tight max-w-5xl mb-3 sm:mb-6 break-words">
              E-Cell
            </h1>
            <p className="ecell-fade text-xs sm:text-lg text-white/80 leading-relaxed font-light max-w-3xl">
              Fostering innovation, creativity, and an entrepreneurial mindset across the campus.
            </p>
          </div>
        </section>

        {/*  MISSION  */}
        <section className="border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-12 px-6 sm:px-12 lg:px-24 w-full w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-3">
              <p className="ecell-fade text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-400 dark:text-zinc-500 lg:pt-1">
                About E-Cell
              </p>
            </div>
            <div className="lg:col-span-9 space-y-7">
              <h2 className="ecell-fade text-4xl sm:text-5xl font-serif font-semibold text-zinc-900 dark:text-white leading-tight tracking-tight">
                E-Cell
              </h2>
              <div className="ecell-fade space-y-6 text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed font-light max-w-3xl">
                <p>
                  The Entrepreneurship Cell (E-Cell) at Bennett University is a student-led community that fosters innovation, creativity, and an entrepreneurial mindset across the campus. Driven by passionate student leaders, the E-Cell serves as a platform for aspiring entrepreneurs to learn, collaborate, and transform ideas into impactful ventures.
                </p>
                <p>
                  Through inspiring founder talks, startup visits, workshops, networking sessions, competitions, and innovation challenges, the E-Cell provides students with hands-on exposure to the startup ecosystem. Complementing classroom learning with real-world entrepreneurial experiences, the E-Cell empowers students to build the skills, confidence, and connections needed to become future entrepreneurs and changemakers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/*  EVENTS  */}
        <section className="border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-12 px-6 sm:px-12 lg:px-24 w-full w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-3">
              <p className="ecell-fade text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-400 dark:text-zinc-500 lg:pt-1">
                Events by Spark
              </p>
            </div>
            <div className="lg:col-span-9 divide-y divide-zinc-200 dark:divide-zinc-800">
              {events.map((evt, i) => (
                <div key={i} className={`ecell-fade ${i === 0 ? "pb-10" : i === events.length - 1 ? "pt-10" : "py-10"}`}>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-zinc-900 dark:text-white mb-6 leading-snug">
                    {evt.title}
                  </h3>
                  <ul className="space-y-3">
                    {evt.points.map((point, j) => (
                      <li key={j} className="flex gap-4">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ backgroundColor: "#C41230" }} />
                        <span className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/*  PHOTO GALLERY  */}
        <section className="border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-12 px-6 sm:px-12 lg:px-24 w-full w-full">
          <div className="ecell-fade mb-16">
            <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-400 dark:text-zinc-500 mb-4">
              Photo Gallery
            </p>
            <h2 className="text-4xl sm:text-5xl font-serif font-semibold text-zinc-900 dark:text-white leading-tight tracking-tight">
              Our Memories & Milestones
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="ecell-fade flex flex-col group">
              <div 
                onClick={() => setSelectedImage("/images/Spark-Cell-1.jpg")}
                className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 aspect-[4/3] bg-zinc-100 dark:bg-zinc-900 relative cursor-pointer group/enlarge"
              >
                <img src="/images/Spark-Cell-1.jpg" alt="Spark E-Cell Team" className="w-full h-full object-cover group-hover/enlarge:scale-105 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/enlarge:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/enlarge:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <Maximize size={12} />
                    Click to enlarge
                  </span>
                </div>
              </div>
              <p className="mt-6 text-sm sm:text-base text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                The triumphant Spark E-Cell team, second runner-up at NEC, radiates pride and achievement, showcasing their dedication to promoting entrepreneurship and innovation. The victorious team exemplifies excellence in entrepreneurship, bringing laurels to their institution and inspiring future innovators.
              </p>
            </div>
            <div className="ecell-fade flex flex-col group">
              <div 
                onClick={() => setSelectedImage("/images/Spark-Ecell.jpg")}
                className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 aspect-[4/3] bg-zinc-100 dark:bg-zinc-900 relative cursor-pointer group/enlarge"
              >
                <img src="/images/Spark-Ecell.jpg" alt="Spark E-Cell Leaders" className="w-full h-full object-cover group-hover/enlarge:scale-105 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/enlarge:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/enlarge:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <Maximize size={12} />
                    Click to enlarge
                  </span>
                </div>
              </div>
              <p className="mt-6 text-sm sm:text-base text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                Dr. Vinod Shastri, Dr. Abhay Bansal, Mr. Manish Mathur, Mr. Shubham Awasthi and our special guest unite at the Babson Challenge, epitomizing the fusion of academia and industry in fostering innovation and entrepreneurship.
              </p>
            </div>
          </div>
        </section>

        {/*  TEAM  */}
        <section className="py-8 sm:py-12 px-6 sm:px-12 lg:px-24 w-full w-full">
          <div className="ecell-fade mb-16">
            <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-400 dark:text-zinc-500 mb-4">
              Spark Team
            </p>
            <h2 className="text-4xl sm:text-5xl font-serif font-semibold text-zinc-900 dark:text-white leading-tight tracking-tight">
              The students driving the initiative.
            </h2>
          </div>

          <div className="ecell-fade overflow-x-auto border border-zinc-200 dark:border-zinc-800 rounded-xl">
            <table className="w-full text-left text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
              <thead className="bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white uppercase font-sans font-semibold tracking-wider text-[11px]">
                <tr>
                  <th className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">SL NO</th>
                  <th className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">Name</th>
                  <th className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">Position</th>
                  <th className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">Batch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                {team.map((member) => (
                  <tr key={member.sl} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
                    <td className="px-6 py-4">{member.sl}</td>
                    <td className="px-6 py-4 font-medium text-zinc-900 dark:text-white">{member.name}</td>
                    <td className="px-6 py-4">{member.position}</td>
                    <td className="px-6 py-4">{member.batch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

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
