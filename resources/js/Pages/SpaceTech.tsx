import React from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { 
  Rocket,
  Satellite,
  Globe,
  Radio,
  Bot,
  User,
  Moon,
  Database,
  ArrowRight,
  ChevronRight,
  Target,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Loader2,
  RotateCcw,
  X
} from "lucide-react";

const ScrollGlowCard = ({ item, fadeUp }: any) => {
  const Icon = item.icon;
  const ref = React.useRef(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });
  
  return (
    <motion.div 
      ref={ref}
      variants={fadeUp}
      className={`border-r-2 border-b-2 border-slate-300 p-8 lg:p-12 transition-all duration-500 flex flex-col group ${item.hoverColor} ${isInView ? item.activeColor : 'bg-[#FFFCFC]'} lg:bg-[#FFFCFC]`}
    >
      <Icon className={`w-12 h-12 mb-8 lg:group-hover:text-white lg:group-hover:scale-110 transition-all duration-300 ${isInView ? 'text-white scale-110' : 'text-slate-600'} lg:text-slate-600`} />
      <h3 className="text-xl font-bold text-slate-900 uppercase mb-4 mt-auto lg:group-hover:text-white transition-colors">{item.title}</h3>
      <p className={`font-mono text-sm text-justify lg:group-hover:text-white/90 transition-colors ${isInView ? 'text-white/90' : 'text-slate-600'} lg:text-slate-600`}>{item.desc}</p>
    </motion.div>
  );
};

const ScrollGlowRow = ({ step, idx }: any) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });
  
  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className={`flex flex-col md:flex-row border-b-2 border-slate-300 transition-colors group lg:hover:bg-[#FFFCFC] ${isInView ? 'bg-[#FFFCFC]' : ''} lg:bg-transparent`}
    >
      <div className={`md:w-32 border-b-2 md:border-b-0 md:border-r-2 border-slate-300 px-4 py-8 flex items-center justify-center transition-colors duration-300 lg:group-hover:bg-[#C41230] ${isInView ? 'bg-[#C41230]' : 'bg-white'} lg:bg-white`}>
        <span className={`font-mono text-3xl font-bold transition-colors lg:group-hover:text-white ${isInView ? 'text-white' : 'text-slate-700'} lg:text-slate-700`}>{step.num}</span>
      </div>
      <div className={`flex-1 px-4 sm:px-6 lg:px-8 py-8 transition-all duration-300 lg:group-hover:pl-12 ${isInView ? 'pl-8' : 'pl-4'} lg:pl-8`}>
        <h3 className={`text-2xl font-bold uppercase mb-2 transition-colors lg:group-hover:text-[#C41230] ${isInView ? 'text-[#C41230]' : 'text-slate-900'} lg:text-slate-900`}>{step.title}</h3>
        <p className="font-mono text-slate-600 text-justify">{step.desc}</p>
      </div>
    </motion.div>
  );
};

const DirectorVideoPlayer = () => {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [currentTime, setCurrentTime] = React.useState("00:00");
  const [duration, setDuration] = React.useState("02:18");
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const progressBarRef = React.useRef<HTMLDivElement | null>(null);
  const [isScrubbing, setIsScrubbing] = React.useState(false);

  const formatTime = (seconds: number) => {
    if (!isFinite(seconds) || isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Video playback interrupted:", err);
        });
      }
    } else {
      videoRef.current.pause();
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current || isScrubbing) return;
    const cur = videoRef.current.currentTime;
    const total = videoRef.current.duration;
    if (isFinite(cur)) {
      setCurrentTime(formatTime(cur));
    }
    if (isFinite(cur) && isFinite(total) && total > 0) {
      setProgress((cur / total) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    if (isFinite(videoRef.current.duration) && videoRef.current.duration > 0) {
      setDuration(formatTime(videoRef.current.duration));
    }
  };

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    setHasError(false);
    setIsLoading(true);
    videoRef.current.load();
    videoRef.current.play().catch(() => {});
  };

  const seekTo = (clientX: number) => {
    if (!videoRef.current || !progressBarRef.current) return;
    const dur = videoRef.current.duration;
    if (!isFinite(dur) || dur <= 0) return;

    const rect = progressBarRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;

    const clickX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    const target = percentage * dur;

    if (isFinite(target)) {
      videoRef.current.currentTime = target;
      setProgress(percentage * 100);
      setCurrentTime(formatTime(target));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsScrubbing(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
    seekTo(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing || !videoRef.current || !progressBarRef.current) return;
    const dur = videoRef.current.duration;
    if (!isFinite(dur) || dur <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;

    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    const target = percentage * dur;
    setProgress(percentage * 100);
    setCurrentTime(formatTime(target));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (isScrubbing) {
      seekTo(e.clientX);
      setIsScrubbing(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="w-full max-w-5xl border-2 border-slate-900 p-2 sm:p-4 bg-white relative group shadow-[8px_8px_0px_rgba(0,0,0,0.15)]"
    >
      {/* Crosshairs */}
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-slate-900 z-20"></div>
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-slate-900 z-20"></div>
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-slate-900 z-20"></div>
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-slate-900 z-20"></div>

      {/* Video Container (16:9) */}
      <div className="relative w-full aspect-video bg-black overflow-hidden select-none group/player">
        <video
          ref={videoRef}
          src="/Spacetech_launch.mp4"
          poster="/Spacetech_launch_poster.jpg"
          preload="metadata"
          playsInline
          onPlay={() => {
            setHasError(false);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          onSeeking={() => setIsLoading(true)}
          onSeeked={() => {
            setIsLoading(false);
            handleTimeUpdate();
          }}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setHasError(false);
          }}
          onCanPlay={() => {
            setIsLoading(false);
            setHasError(false);
          }}
          onError={(e) => {
            console.error("Video loading error:", e);
            setHasError(true);
            setIsLoading(false);
            setIsPlaying(false);
          }}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => setIsPlaying(false)}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        >
          <source src="/Spacetech_launch.mp4" type="video/mp4" />
          <source src="/video-stream/Spacetech_launch.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Loading Spinner */}
        {isLoading && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px] pointer-events-none z-15">
            <Loader2 className="w-12 h-12 text-[#C41230] animate-spin" />
          </div>
        )}

        {/* Error State */}
        {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 text-white p-6 text-center z-25">
            <p className="font-mono text-sm text-red-400 mb-3">Unable to load video</p>
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 px-4 py-2 bg-[#C41230] hover:bg-red-700 text-white font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Retry Playback
            </button>
          </div>
        )}

        {/* Central Play/Pause Overlay */}
        {!isPlaying && !hasError && (
          <div 
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px] cursor-pointer transition-opacity duration-300 z-10"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 sm:w-20 sm:h-20 bg-[#C41230] text-white flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,0.4)] border-2 border-white"
              aria-label="Play Video"
            >
              <Play className="w-8 h-8 fill-white ml-1" />
            </motion.button>
          </div>
        )}

        {/* Custom Controls Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-3 sm:p-4 flex flex-col gap-2 z-20">
          {/* Progress bar / Scrubber hit area */}
          <div 
            ref={progressBarRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClick={(e) => {
              e.stopPropagation();
              seekTo(e.clientX);
            }}
            className="w-full py-2.5 cursor-pointer relative group/scrubber flex items-center select-none touch-none"
            aria-label="Seek timeline"
            role="slider"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            {/* Background track */}
            <div className="w-full h-2 group-hover/scrubber:h-3 bg-white/20 transition-all relative overflow-hidden">
              <div 
                className="h-full bg-[#C41230]"
                style={{ width: `${progress}%` }}
              />
            </div>
            {/* Scrubber thumb handle */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border border-[#C41230] shadow-sm pointer-events-none opacity-0 group-hover/scrubber:opacity-100 transition-opacity"
              style={{ left: `${progress}%` }}
            />
          </div>

          {/* Controls buttons */}
          <div className="flex items-center justify-between gap-4 text-white">
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={togglePlay}
                className="p-1.5 sm:p-2 hover:bg-white/10 text-white hover:text-[#C41230] transition-colors"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current" /> : <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />}
              </button>

              <button
                onClick={toggleMute}
                className="p-1.5 sm:p-2 hover:bg-white/10 text-white hover:text-[#C41230] transition-colors"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-red-400" /> : <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>

              <div className="font-mono text-xs sm:text-sm text-slate-300">
                <span>{currentTime}</span>
                <span className="mx-1 text-slate-500">/</span>
                <span className="text-slate-400">{duration}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-wider text-slate-400 bg-slate-900/80 border border-slate-700 px-2 py-0.5">
                {isPlaying ? "PLAYING" : "PAUSED"}
              </span>
              <button
                onClick={toggleFullscreen}
                className="p-1.5 sm:p-2 hover:bg-white/10 text-white hover:text-[#C41230] transition-colors"
                aria-label="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize className="w-5 h-5 sm:w-6 sm:h-6" /> : <Maximize className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Footer Caption */}
      <div className="p-4 border-t-2 border-slate-900 bg-[#FAF9F6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-[#C41230] rounded-full animate-pulse shrink-0"></span>
          <div>
            <span className="font-bold text-slate-900 uppercase">Speaker: </span>
            <span className="text-slate-700">Prof. Sidharth Tripathy (Director – CIE, Bennett University)</span>
          </div>
        </div>
        <div className="text-slate-500 text-[11px]">
          Topic: SpaceTech Cohort 2026 Overview
        </div>
      </div>
    </div>
  );
};

export default function SpaceTech() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  const staggerContainer: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const fadeUp: any = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
  };

  return (
    <div className="min-h-screen bg-[#F2F0EF] text-slate-800 font-sans selection:bg-[#C41230] selection:text-white overflow-x-hidden">
      <Head title="SpaceTech Venture Cohort | Bennett Hatchery" />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[550px] sm:min-h-[600px] lg:h-[calc(100vh-100px)] flex flex-col justify-center py-8 sm:py-4 border-b-2 border-slate-300">
        <motion.div style={{ y }} className="absolute inset-0 z-0 overflow-hidden bg-slate-950">
          {/* Video Background */}
          <video
            autoPlay
            loop
            muted
            playsInline
            src="/Spacetech hero.mp4"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] contrast-[1.1] z-0"
          />
          <div className="absolute inset-0 bg-slate-900/40 z-0 mix-blend-multiply" />
          
          {/* Base Textures */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.2] pointer-events-none z-0" />
          
          {/* The Orbital Nodes have been removed to keep focus on the video background */}
          
          {/* Ambient Deep Space Glows */}
          <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#C41230]/5 rounded-full blur-[120px] pointer-events-none"></div>
        </motion.div>
        
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-16 sm:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <span className="w-8 sm:w-12 h-0.5 bg-[#C41230]"></span>
              <h2 className="text-blue-100 font-mono text-xs sm:text-lg tracking-[0.2em] sm:tracking-[0.25em] uppercase font-bold drop-shadow-lg">
                SpaceTech Cohort 2026 / Active
              </h2>
            </div>
            
            <h1 className="text-[clamp(2.5rem,6vw,7.5rem)] font-black tracking-tighter mb-4 text-white uppercase leading-[0.95] drop-shadow-2xl">
              Build<br/>
              <span className="border-text">What's</span><br/>
              Next in <span className="text-[#C41230]">Space.</span>
            </h1>

            <p className="text-sm sm:text-lg lg:text-xl text-slate-200 max-w-2xl mb-6 sm:mb-8 font-mono leading-relaxed border-l-2 border-blue-500 pl-4 sm:pl-6 drop-shadow-md text-justify">
              From idea to technology validation. From prototype to venture. 
              <br/>
              <span className="text-blue-100 font-bold block mt-2 sm:mt-3 text-lg sm:text-2xl drop-shadow-md">From Earth to Space.</span>
            </p>

            <div className="flex flex-wrap gap-4 lg:gap-6">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://forms.gle/bennett-incubation" 
                target="_blank" 
                rel="noreferrer" 
                className="group flex items-center gap-3 lg:gap-4 px-6 py-3 lg:px-8 lg:py-4 bg-[#C41230] text-white font-bold uppercase tracking-wider text-sm lg:text-base hover:bg-red-700 transition-colors shadow-[0_0_20px_rgba(196,18,48,0.4)] hover:shadow-[0_0_30px_rgba(196,18,48,0.6)]"
              >
                Apply Now <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05, backgroundColor: "#F8FAFC", borderColor: "#F8FAFC" }}
                whileTap={{ scale: 0.95 }}
                href="#explore" 
                className="flex items-center gap-3 lg:gap-4 px-6 py-3 lg:px-8 lg:py-4 bg-white border-2 border-white text-slate-900 font-bold uppercase tracking-wider text-sm lg:text-base transition-all hover:bg-slate-50 hover:border-slate-50 shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              >
                Read Brief
              </motion.a>
            </div>
          </motion.div>
        </div>
        
        <style dangerouslySetInnerHTML={{__html: `
          .border-text {
            -webkit-text-stroke: 2px rgba(255, 255, 255, 0.9);
            color: transparent;
          }
          @media (min-width: 1024px) {
            .mask-orbits {
              mask-image: radial-gradient(ellipse at 25% 50%, transparent 15%, black 40%);
              -webkit-mask-image: radial-gradient(ellipse at 25% 50%, transparent 15%, black 40%);
            }
          }
          @media (max-width: 1023px) {
            .mask-orbits {
              mask-image: radial-gradient(ellipse at 50% 50%, transparent 25%, black 60%);
              -webkit-mask-image: radial-gradient(ellipse at 50% 50%, transparent 25%, black 60%);
            }
          }
        `}} />
      </section>

      {/* Narrative Section - Brutalist Upgrade */}
      <section id="explore" className="w-full border-b-2 border-slate-900 flex flex-col lg:flex-row bg-[#F4F4F0]">
        
        {/* Left Column: Macro Typography & Visual Data */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-[45%] xl:w-[42%] border-b-2 lg:border-b-0 lg:border-r-2 border-slate-900 flex flex-col justify-between bg-[#F4F4F0] relative group shrink-0"
        >
          {/* Top Header Block */}
          <div className="p-6 sm:p-8 lg:p-10 border-b-2 border-slate-900 bg-white">
            <div className="flex justify-between items-start mb-6">
              <span className="font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase bg-slate-900 text-white px-2.5 py-1">
                [ SECTOR_ANALYSIS ]
              </span>
              <span className="font-mono text-[11px] sm:text-xs font-bold text-slate-500">
                REF_ID: IN-SP-2026
              </span>
            </div>
            
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-black uppercase text-slate-900 leading-[0.9] tracking-tighter">
              India's<br/>
              Space Story<br/>
              <span className="text-[#C41230]">Is Changing</span>
            </h3>
          </div>
          
          {/* Image Block */}
          <div className="p-6 sm:p-8 lg:p-10 bg-[#EAE8E3] flex-1 flex flex-col justify-center relative">
            <div className="flex justify-between items-center mb-4 text-slate-500 font-mono text-[11px] font-bold">
              <span>VISUAL_FEED_01</span>
              <Target className="w-4 h-4 text-[#C41230] animate-pulse" />
            </div>
            
            <div 
              onClick={() => setSelectedImage("/assets/Programs/SpaceTech/1786546679608.jpg")}
              className="w-full border-2 border-slate-900 p-2 bg-white relative group-hover:bg-[#C41230] transition-colors duration-500 cursor-pointer group/enlarge"
            >
              {/* Crosshairs */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-slate-900 z-10 pointer-events-none"></div>
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-slate-900 z-10 pointer-events-none"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-slate-900 z-10 pointer-events-none"></div>
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-slate-900 z-10 pointer-events-none"></div>
              
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] xl:aspect-[16/11] min-h-[220px] sm:min-h-[280px] lg:min-h-[300px] overflow-hidden">
                <img 
                  src="/assets/Programs/SpaceTech/1786546679608.jpg" 
                  alt="Space Story" 
                  className="w-full h-full object-cover contrast-[1.05] group-hover/enlarge:scale-105 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/enlarge:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/enlarge:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <Maximize size={12} />
                    Click to enlarge
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Data & Insights */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-[55%] xl:w-[58%] flex flex-col justify-between bg-white flex-1"
        >
          {/* Text Content Block */}
          <div className="p-6 sm:p-8 lg:p-10 xl:p-12 border-b-2 border-slate-900 flex-1 flex flex-col justify-center">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-4xl text-slate-900 font-black uppercase leading-[1.15] border-l-4 sm:border-l-8 border-[#C41230] pl-4 sm:pl-6 tracking-tight max-w-3xl">
              India’s space journey began with humble beginnings. Today, it is building a vibrant New Space economy.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mt-8 lg:mt-10">
              <div className="bg-[#FAF9F6] p-5 sm:p-6 border-l-4 border-slate-900 flex flex-col justify-between rounded-r-xl">
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#C41230]">
                      Scope Expansion
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest bg-slate-200/60 px-2 py-0.5 rounded">Ecosystem Diversification</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-semibold mb-4 text-justify">
                    The opportunity is no longer limited to building rockets and launch vehicles. The modern New Space economy is a convergence of hardware, software, orbital edge intelligence, and terrestrial market integration.
                  </p>
                  <ul className="text-[11px] sm:text-xs text-slate-600 space-y-3 border-t border-slate-200 pt-4">
                    <li className="flex items-start gap-2.5 text-justify">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                      <span><strong className="text-slate-900 font-semibold">Earth Observation & Remote Sensing:</strong> Hyperspectral imaging, climate and disaster telemetry, precision agriculture, and automated carbon-offset tracking.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-justify">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                      <span><strong className="text-slate-900 font-semibold">AI & Orbital Edge Compute:</strong> Real-time onboard computer vision, automated sensor fusion, and satellite-to-satellite neural network inference.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-justify">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                      <span><strong className="text-slate-900 font-semibold">Geospatial & Quantum Communications:</strong> Optical inter-satellite laser terminals, ultra-secure QKD encryption keys, and low-latency maritime/aviation routing.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#FAF9F6] p-5 sm:p-6 border-l-4 border-[#C41230] flex flex-col justify-between rounded-r-xl">
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#C41230]">
                      New Frontiers
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest bg-slate-200/60 px-2 py-0.5 rounded">Next-Gen Capabilities</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-semibold mb-4 text-justify">
                    Pioneering deep-tech breakthroughs in propulsion, space sustainability, autonomous robotics, and cislunar commercial infrastructure that redefine mission longevity.
                  </p>
                  <ul className="text-[11px] sm:text-xs text-slate-600 space-y-3 border-t border-slate-200 pt-4">
                    <li className="flex items-start gap-2.5 text-justify">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                      <span><strong className="text-slate-900 font-semibold">Advanced Propulsion & Metallurgy:</strong> 3D-printed cryogenic combustion chambers, green non-toxic propellants, electric Hall thrusters, and space-grade metamaterials.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-justify">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                      <span><strong className="text-slate-900 font-semibold">Space Sustainability & In-Orbit Servicing:</strong> Active debris removal (ADR), autonomous docking/refueling, rendezvous and proximity operations (RPO), and end-of-life deorbit modules.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-justify">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                      <span><strong className="text-slate-900 font-semibold">Microgravity R&D & Life Support:</strong> Space biomanufacturing, protein crystallization, radiation-hardened biological shielding, and life support systems for human spaceflight.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Action / Highlight Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div 
              className="p-6 sm:p-8 border-b-2 sm:border-b-0 sm:border-r-2 border-slate-900 bg-[#F4F4F0] text-slate-900 flex flex-col justify-between"
            >
              <div className="font-mono text-xs font-bold tracking-widest mb-3 opacity-50 uppercase">
                [ Protocol_01 ]
              </div>
              <p className="font-black uppercase text-base sm:text-lg lg:text-xl xl:text-2xl leading-snug">
                The next chapter of India's space story will be built by innovators.
              </p>
            </div>
            
            <motion.div 
              whileHover={{ backgroundColor: "#C41230" }}
              className="p-6 sm:p-8 bg-slate-900 text-white transition-colors duration-300 flex flex-col justify-between group"
            >
              <div className="font-mono text-xs font-bold tracking-widest mb-3 text-slate-400 uppercase group-hover:text-white transition-colors">
                [ Requirement_Alert ]
              </div>
              <div>
                <p className="font-bold uppercase text-xs sm:text-sm text-slate-300 mb-3 group-hover:text-white transition-colors">
                  This cohort specifically supports early-stage technologies at:
                </p>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tighter text-[#C41230] inline-block bg-white px-3 py-1 transform -skew-x-6 group-hover:text-slate-900 transition-colors shadow-[4px_4px_0px_rgba(255,255,255,0.2)] group-hover:shadow-[4px_4px_0px_rgba(0,0,0,0.5)]">
                  TRL 1 — TRL 4
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Video Section - Director's Briefing */}
      <section className="w-full border-b-2 border-slate-900 bg-[#F4F4F0] flex flex-col">
        {/* Header Block */}
        <div className="p-4 md:p-6 lg:p-8 border-b-2 border-slate-900 bg-white">
          <div className="flex justify-between items-start mb-4 lg:mb-6">
            <span className="font-mono text-xs font-bold tracking-widest uppercase bg-slate-900 text-white px-2.5 py-1">
              [ VIDEO_BRIEFING ]
            </span>
            <span className="font-mono text-xs font-bold text-slate-500">
              REF_ID: VC-DIR-2026
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black uppercase text-slate-900 leading-[0.9] tracking-tighter">
                Director's <span className="text-[#C41230]">Briefing</span>
              </h3>
              <p className="font-mono text-xs sm:text-sm text-slate-600 mt-2">
                Executive briefing on vision, roadmap, and venture-building support.
              </p>
            </div>
            <div className="font-mono text-xs text-[#C41230] border border-[#C41230] px-3 py-1 font-bold inline-block self-start md:self-auto bg-red-50">
              ● 2-MINUTE OVERVIEW
            </div>
          </div>
        </div>

        {/* Video Player Area */}
        <div className="p-6 sm:p-8 lg:p-12 flex flex-col items-center justify-center">
          <DirectorVideoPlayer />
        </div>
      </section>

      {/* Mentors Section */}
      <section className="w-full border-b-2 border-slate-900 flex flex-col bg-[#F4F4F0]">
        <div className="p-4 md:p-6 lg:p-8 border-b-2 border-slate-900 bg-white shrink-0">
          <div className="flex justify-between items-start mb-4 lg:mb-6">
            <span className="font-mono text-xs font-bold tracking-widest uppercase bg-slate-900 text-white px-2.5 py-1">
              [ COHORT_LEADERSHIP ]
            </span>
            <span className="font-mono text-xs font-bold text-slate-500">
              REF_ID: IN-MT-2026
            </span>
          </div>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black uppercase text-slate-900 leading-[0.9] tracking-tighter">
            Strategic <span className="text-[#C41230]">Mentors</span>
          </h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 flex-1 min-h-0">
          {[
            {
              name: "Prof. Sidharth Tripathy",
              role: "Director – Centre for Innovation & Entrepreneurship (CIE)",
              image: "/assets/Leadership/sidharth-tripathy.png",
            },
            {
              name: "Prof. N. Latha",
              role: "Dean, School of Engineering and Applied Sciences",
              image: "/assets/Leadership/Prof.-N.-Latha.jpg",
            },
            {
              name: "Prof. (Dr.) Sumit Narula",
              role: "Dean, Times School of Media",
              image: "/assets/Mentors/Sumit-Nirula.webp",
            },
            {
              name: "Dr. Varun Vyas",
              role: "Associate Professor",
              image: "/assets/Mentors/Varun-Vyas.webp",
            },
          ].map((mentor, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col justify-between group bg-[#EAE8E3] border-b-2 lg:border-b-0 border-slate-900 ${
                idx % 2 === 0 ? "sm:border-r-2" : "sm:border-r-0"
              } ${
                idx < 2 ? "sm:border-b-2 lg:border-b-0" : "sm:border-b-0"
              } ${
                idx < 3 ? "lg:border-r-2" : "lg:border-r-0"
              }`}
            >
              {/* Photo Area */}
              <div className="p-6 sm:p-8 flex-1 flex items-center justify-center">
                <div className="w-full max-w-[220px] aspect-[4/5] border-2 border-slate-900 p-2 bg-white relative group-hover:bg-[#C41230] transition-colors duration-500 flex flex-col shadow-[4px_4px_0px_rgba(0,0,0,0.15)]">
                  {/* Crosshairs */}
                  <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-slate-900 z-10"></div>
                  <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-slate-900 z-10"></div>
                  <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-slate-900 z-10"></div>
                  <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-slate-900 z-10"></div>

                  <div className="relative w-full h-full bg-slate-100 overflow-hidden">
                    <img 
                      src={mentor.image} 
                      alt={mentor.name} 
                      className="w-full h-full object-cover object-top transition-all duration-700" 
                    />
                  </div>
                </div>
              </div>

              {/* Info Block */}
              <div className="p-4 sm:p-5 border-t-2 border-slate-900 bg-white transition-colors flex flex-col justify-center min-h-[105px] sm:min-h-[115px] lg:h-[120px] shrink-0">
                <h4 className="text-base sm:text-lg lg:text-xl font-black uppercase text-slate-900 leading-tight mb-1.5 tracking-tight line-clamp-2">
                  {mentor.name}
                </h4>
                <p className="font-mono text-xs text-[#C41230] font-bold uppercase tracking-wider leading-snug">
                  {mentor.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bridging the Gap */}
      <section className="w-full border-b-2 border-slate-300 bg-[#FFFCFC] px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12">
        <div className="w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 flex flex-col md:flex-row md:items-end justify-between border-b-2 border-slate-300 pb-8"
          >
            <div>
              <h2 className="text-4xl font-black uppercase text-slate-900 mb-2">Bridging the Gap</h2>
              <p className="font-mono text-blue-700">Research → Technology → Venture → Market</p>
            </div>
            <div className="mt-6 md:mt-0 font-mono text-xs text-amber-600 border border-amber-600 px-3 py-1 font-bold">
              SYSTEM PIPELINE
            </div>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row gap-4 items-stretch"
          >
            {[
              { phase: "PHASE 01", title: "Research", detail: "Early concepts, theoretical validation." },
              { phase: "PHASE 02", title: "Validate", detail: "Lab-scale experimentation." },
              { phase: "PHASE 03", title: "Build", detail: "Prototyping and engineering." },
              { phase: "PHASE 04", title: "Venture", detail: "Business model and team formation." },
              { phase: "PHASE 05", title: "Pilots", detail: "Commercialisation and scaling." },
            ].map((step, idx) => (
              <motion.div 
                variants={fadeUp}
                key={idx} 
                className="flex-1 border-2 border-blue-200 lg:border-slate-300 bg-blue-50/50 lg:bg-[#F2F0EF] p-6 group lg:hover:border-blue-600 lg:hover:bg-blue-50 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-100 lg:bg-blue-200/50 rounded-bl-full -z-10 lg:group-hover:bg-blue-100 transition-colors" />
                <div className="font-mono text-xs text-blue-700 mb-4 font-bold">{step.phase}</div>
                <h4 className="text-xl font-bold text-blue-900 lg:text-slate-900 uppercase mb-4 lg:group-hover:text-blue-900 transition-colors">{step.title}</h4>
                <p className="text-sm text-slate-600 font-mono text-justify">{step.detail}</p>
                
                {idx < 4 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all">
                    <ChevronRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What Can You Build */}
      <section className="w-full border-b-2 border-slate-300 overflow-hidden">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div 
            variants={fadeUp}
            className="col-span-1 md:col-span-2 lg:col-span-4 px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 border-b-2 border-slate-300 bg-[#F2F0EF]"
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase text-slate-900 mb-6">What Can You Build?</h2>
            <p className="font-mono text-lg text-slate-700 max-w-2xl border-l-2 border-[#C41230] pl-4">
              You don't need to build a rocket to build a SpaceTech company.
            </p>
          </motion.div>
          
          {[
            { icon: Rocket, title: "Launch & Propulsion", desc: "Rocket technologies, propulsion systems, launch infrastructure.", hoverColor: "lg:hover:bg-amber-500", activeColor: "bg-amber-500" },
            { icon: Satellite, title: "Satellites & Systems", desc: "Small satellites, payloads, avionics, components.", hoverColor: "lg:hover:bg-blue-600", activeColor: "bg-blue-600" },
            { icon: Globe, title: "Earth Observation", desc: "Solutions for agriculture, climate, disaster management.", hoverColor: "lg:hover:bg-emerald-600", activeColor: "bg-emerald-600" },
            { icon: Radio, title: "Communication", desc: "Space communication, satellite connectivity, navigation.", hoverColor: "lg:hover:bg-purple-600", activeColor: "bg-purple-600" },
            { icon: Bot, title: "AI & Robotics", desc: "Computer vision, autonomous systems, intelligent tech.", hoverColor: "lg:hover:bg-cyan-600", activeColor: "bg-cyan-600" },
            { icon: User, title: "Human Spaceflight", desc: "Technologies supporting astronauts, life support, habitats.", hoverColor: "lg:hover:bg-orange-600", activeColor: "bg-orange-600" },
            { icon: Moon, title: "Lunar Exploration", desc: "Technologies for lunar, planetary and deep-space.", hoverColor: "lg:hover:bg-indigo-600", activeColor: "bg-indigo-600" },
            { icon: Database, title: "Space Data & Apps", desc: "Geospatial intelligence, satellite data, analytics.", hoverColor: "lg:hover:bg-[#C41230]", activeColor: "bg-[#C41230]" },
          ].map((item, idx) => {
            return <ScrollGlowCard key={idx} item={item} fadeUp={fadeUp} />;
          })}
        </motion.div>
      </section>

      {/* The Journey */}
      <section className="w-full border-b-2 border-slate-300 flex flex-col lg:flex-row relative">
        <div className="lg:w-1/4 border-b-2 lg:border-b-0 lg:border-r-2 border-slate-300 bg-blue-600 lg:bg-[#FFFCFC] group lg:hover:bg-blue-600 transition-colors duration-500">
          <div className="lg:sticky lg:top-24 px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 lg:min-h-[780px] lg:h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden">
            <div>
              <h2 className="text-4xl font-black uppercase text-white lg:text-slate-900 mb-4 transition-colors lg:group-hover:text-white">The Journey</h2>
              <p className="font-mono text-blue-100 lg:text-slate-500 lg:group-hover:text-blue-100 transition-colors">Structured progression protocol.</p>
            </div>
            
            {/* Desktop Parallax Stack */}
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="mt-6 relative flex-1 hidden lg:block w-full min-h-[500px]"
            >
              {[
                { src: "/assets/Programs/SpaceTech/1786624107448.jpg", yOffset: "0%", zIndex: "z-40", delay: 0 },
                { src: "/assets/Programs/SpaceTech/1786603391393.jpg", yOffset: "85%", zIndex: "z-30", delay: 0.1 },
                { src: "/assets/Programs/SpaceTech/1786603404388.jpg", yOffset: "170%", zIndex: "z-20", delay: 0.2 },
                { src: "/assets/Programs/SpaceTech/1786603434313.jpg", yOffset: "255%", zIndex: "z-10", delay: 0.3 }
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  variants={{ hidden: { y: "0%" }, show: { y: img.yOffset } }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: img.delay }}
                  whileHover={{ scale: 1.04 }}
                  onClick={() => setSelectedImage(img.src)}
                  className={`absolute top-0 left-0 w-full aspect-[16/10] border-2 border-slate-300 p-1 bg-white shadow-md transition-all ${img.zIndex} cursor-pointer overflow-hidden rounded-sm group/card`}
                >
                  <div className="relative w-full h-full overflow-hidden">
                    <img src={img.src} alt={`Journey ${i + 1}`} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/card:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                        <Maximize size={12} />
                        Click to enlarge
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Mobile Image Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4 lg:hidden w-full">
              {[
                "/assets/Programs/SpaceTech/1786624107448.jpg",
                "/assets/Programs/SpaceTech/1786603391393.jpg",
                "/assets/Programs/SpaceTech/1786603404388.jpg",
                "/assets/Programs/SpaceTech/1786603434313.jpg"
              ].map((src, i) => (
                <div 
                  key={i}
                  onClick={() => setSelectedImage(src)} 
                  className="border-2 border-white lg:border-slate-300 p-1 bg-white shadow-sm cursor-pointer overflow-hidden rounded-sm relative group/mcard"
                >
                  <div className="relative w-full aspect-square overflow-hidden">
                    <img src={src} alt={`Journey ${i + 1}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/mcard:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-[#C41230] text-white text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-1 rounded shadow">
                        Enlarge
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:w-3/4">
          {[
            { num: "01", title: "Selection", desc: "Identify promising ideas, innovators and teams with potential." },
            { num: "02", title: "Bootcamp", desc: "Understand SpaceTech opportunity, customer problems, business models." },
            { num: "03", title: "Validation", desc: "Work with mentors to validate technology, problem, customer." },
            { num: "04", title: "Incubation", desc: "Build, test, iterate and develop your venture." },
            { num: "05", title: "TRL Progression", desc: "Move technology towards greater technical and market readiness." },
            { num: "06", title: "Pilots", desc: "Explore industry pilots, partnerships, grants, investment." },
            { num: "07", title: "Demo Day", desc: "Showcase technology to investors, industry, ecosystem." },
          ].map((step, idx) => (
            <ScrollGlowRow key={idx} step={step} idx={idx} />
          ))}
        </div>
      </section>

      {/* The Bennett Advantage */}
      <section className="w-full border-b-2 border-slate-300 bg-[#F2F0EF] px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 overflow-hidden">
        <div className="w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase text-slate-900 mb-4">The Bennett Advantage</h2>
            <p className="font-mono text-xl text-blue-700 font-bold uppercase">A University. A Hatchery. An Ecosystem.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-2 border-slate-300"
          >
            {[
              { id: "NODE A", title: "Bennett Hatchery", subtitle: "Your venture-building hub.", items: ["Incubation Support", "Expert Mentoring", "Venture Building"], color: "lg:hover:bg-[#C41230]", mobileColor: "bg-[#C41230] lg:bg-[#FFFCFC]" },
              { id: "NODE B", title: "Bennett University", subtitle: "Technical Capabilities.", items: ["AI/ML & Robotics Labs", "Drone Innovation Lab", "Product Design Hub"], color: "lg:hover:bg-blue-700", mobileColor: "bg-blue-700 lg:bg-[#FFFCFC]" },
              { id: "NODE C", title: "Industry Ecosystem", subtitle: "Global Access.", items: ["Testing Infrastructure", "ISRO & IN-SPACe", "Investor Networks"], color: "lg:hover:bg-emerald-700", mobileColor: "bg-emerald-700 lg:bg-[#FFFCFC]" }
            ].map((node, idx) => (
              <motion.div 
                variants={fadeUp}
                key={idx} 
                className={`border-b-2 lg:border-b-0 lg:border-r-2 last:border-r-0 border-slate-300 p-10 ${node.mobileColor} group ${node.color} transition-colors duration-500`}
              >
                <div className="font-mono text-xs text-white lg:text-slate-500 mb-8 border border-white lg:border-slate-300 inline-block px-2 py-1 font-bold lg:group-hover:text-white lg:group-hover:border-white transition-colors">{node.id}</div>
                <h3 className="text-2xl font-bold text-white lg:text-slate-900 uppercase mb-4 lg:group-hover:text-white transition-colors">{node.title}</h3>
                <p className="text-white lg:text-slate-600 font-bold mb-4 uppercase lg:group-hover:text-white transition-colors">{node.subtitle}</p>
                <ul className="font-mono text-sm text-white/90 lg:text-slate-600 lg:group-hover:text-white/90 space-y-2 transition-colors">
                  {node.items.map((item, i) => (
                    <li key={i}>&gt; {item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        id="apply" 
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.4 }}
        className="w-full bg-[#C41230] text-white px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-multiply pointer-events-none z-10" />
        
        <div className="w-full relative z-20 flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-6 leading-none">
              Your Space<br/>
              Journey<br/>
              Starts Here.
            </h2>
            <div className="font-mono text-lg mb-8 max-w-xl space-y-2 font-bold opacity-90">
              <p>&gt; Bring your curiosity.</p>
              <p>&gt; Bring your problem.</p>
              <p>&gt; Bring your ambition.</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <a 
              href="https://forms.gle/bennett-incubation" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-4 px-12 py-6 bg-white text-black font-black uppercase text-xl md:text-2xl hover:scale-105 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-4 border-transparent hover:border-black"
            >
              Apply Now
              <ArrowRight className="w-8 h-8" />
            </a>
          </motion.div>
        </div>
      </motion.section>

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
