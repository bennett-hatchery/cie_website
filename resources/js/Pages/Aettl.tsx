import React, { useRef } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AettlPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".aettl-fade").forEach((el) => {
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
        <section className="relative min-h-[45vh] sm:min-h-[60vh] flex flex-col justify-center overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: "url('/assets/School/AETTL/Banner.png')"
            }}
          />
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#C41230] z-10" />

          <div className="relative z-20 w-full px-4 sm:px-12 lg:px-24 py-16 sm:py-12 flex flex-col items-start text-left mt-8 sm:mt-0">
            <p className="aettl-fade text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-white/70 mb-3 sm:mb-6">
              Bennett University
            </p>
            <h1 className="aettl-fade text-2xl sm:text-5xl md:text-7xl font-serif font-bold text-white leading-[1.12] sm:leading-[1.1] tracking-tight max-w-4xl mb-4 sm:mb-6 break-words">
              Academy of Entrepreneurial Teaching & Transformative Learning (AETTL)
            </h1>
            <p className="aettl-fade text-xs sm:text-lg text-white/80 leading-relaxed font-light max-w-2xl">
              Enabling educators to integrate entrepreneurship into teaching through faculty development and innovative pedagogies.
            </p>
          </div>
        </section>

        {/*  ABOUT AETTL  */}
        <section className="border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-12 px-6 sm:px-12 lg:px-24 w-full w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-3">
              <p className="aettl-fade text-[11px] font-semibold tracking-[0.25em] uppercase text-zinc-400 dark:text-zinc-500 lg:pt-1">
                About AETTL
              </p>
            </div>
            <div className="lg:col-span-9 space-y-7">
              <h2 className="aettl-fade text-4xl sm:text-5xl font-serif font-semibold text-zinc-900 dark:text-white leading-tight tracking-tight">
                Empowering Educators
              </h2>
              <div className="aettl-fade space-y-6 text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed font-light max-w-3xl">
                <p>
                  The ‘Academy of Entrepreneurial Teaching & Transformative Learning’ focuses on enabling educators to integrate entrepreneurship into their core teaching methodologies. By equipping faculty with the right tools, we foster a culture of innovation that extends directly into the classroom.
                </p>
                <p>
                  Through continuous faculty development, innovative pedagogies, and transformative learning practices, AETTL ensures that educators are well-prepared to nurture future-ready talent. We believe that entrepreneurial thinking should not be isolated to a single course, but rather integrated across all disciplines.
                </p>
                <p>
                  Join us in reshaping the educational landscape by adopting transformative practices that inspire students, encourage problem-solving, and build resilience.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
