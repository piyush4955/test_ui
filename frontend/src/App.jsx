import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import ClickSpark from './ClickSpark';
import heroBg from './assets/hero-bg.jpg';
import {
  ShieldAlert,
  Activity,
  Lock,
  Cpu,
  Eye,
  Terminal,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Check,
  Radio,
  Sliders,
  Server,
  X,
  Clock,
  Zap,
  Globe
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Noise Overlay Component ---
const NoiseOverlay = () => (
  <div className="bg-noise" aria-hidden="true" />
);

// --- Navbar Component ---
const Navbar = ({ onOpenConsultation }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl rounded-full transition-all duration-500 px-6 py-3.5 flex items-center justify-between border ${
        scrolled
          ? 'bg-off-white/85 backdrop-blur-xl border-dark/15 text-dark shadow-xl'
          : 'bg-dark/40 backdrop-blur-md border-white/15 text-white'
      }`}
    >
      {/* Brand Logo */}
      <a href="#" className="flex items-center gap-3 group link-lift">
        <div className="w-8 h-8 rounded-lg bg-signal-red flex items-center justify-center text-white font-mono font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
          rA
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-bold text-lg tracking-tight leading-none">
            railway<span className="text-signal-red">Ai</span>
          </span>
          <span className="font-mono text-[9px] opacity-60 tracking-wider">
            [ EDGE CCTV ]
          </span>
        </div>
      </a>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8 font-sans font-medium text-xs tracking-wider uppercase">
        <a href="#features" className="link-lift hover:text-signal-red">
          01 // Telemetry
        </a>
        <a href="#philosophy" className="link-lift hover:text-signal-red">
          02 // Manifesto
        </a>
        <a href="#protocol" className="link-lift hover:text-signal-red">
          03 // Protocol
        </a>
      </div>

      {/* CTA Button */}
      <button
        onClick={onOpenConsultation}
        className="btn-magnetic bg-signal-red text-white text-xs font-mono font-bold uppercase tracking-wider px-5 py-2.5 shadow-lg group"
      >
        <span className="btn-bg bg-dark"></span>
        <span className="btn-text flex items-center gap-2">
          <span>Book Consultation</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
      </button>
    </nav>
  );
};

// --- Hero Section ---
const Hero = ({ onOpenConsultation }) => {
  const heroRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        title1Ref.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.2 }
      )
        .fromTo(
          title2Ref.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0 },
          '-=0.6'
        )
        .fromTo(
          descRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.5'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-[100dvh] flex flex-col justify-end overflow-hidden bg-dark text-white"
    >
      {/* Background CCTV Surveillance Image with Greyish Tint & Transparency */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 filter grayscale-[35%] brightness-75 contrast-110 opacity-70 transition-transform duration-1000"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      />
      {/* Greyish Tint & Dark Contrast Gradients */}
      <div className="absolute inset-0 bg-[#16171a]/50 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/85 to-dark/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/65 to-transparent" />

      {/* Grid overlay lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Content Container (Bottom-Left Third) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        {/* Headline Following Preset C Pattern */}
        <div className="space-y-1 md:space-y-3 mb-6">
          <h1
            ref={title1Ref}
            className="font-sans font-extrabold uppercase text-4xl sm:text-6xl md:text-8xl tracking-tighter text-paper leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]"
          >
            SURVEIL THE
          </h1>
          <div
            ref={title2Ref}
            className="font-drama italic font-normal text-5xl sm:text-7xl md:text-9xl text-signal-red leading-none drop-shadow-[0_6px_24px_rgba(230,59,46,0.5)]"
          >
            CRITICAL GRID.
          </div>
        </div>

        {/* Description Text */}
        <p
          ref={descRef}
          className="max-w-2xl text-white/80 font-sans font-light text-base sm:text-lg md:text-xl leading-relaxed mb-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
        >
          Sub-millisecond edge CCTV surveillance engineered for high-density railway corridors, freight terminals, and zero-trust critical infrastructure.
        </p>

        {/* Actions */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="btn-magnetic bg-signal-red text-white text-sm font-mono font-bold uppercase tracking-wider px-8 py-4 shadow-2xl group"
          >
            <span className="btn-bg bg-white"></span>
            <span className="btn-text group-hover:text-dark flex items-center gap-3">
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <a
            href="#features"
            className="px-6 py-4 rounded-full bg-black/50 backdrop-blur-md border border-white/20 hover:border-white/50 text-white font-mono text-xs tracking-wider uppercase link-lift flex items-center gap-2"
          >
            <Terminal className="w-4 h-4 text-signal-red" />
            <span>Explore Telemetry</span>
          </a>
        </div>
      </div>
    </section>
  );
};

// --- Features Section: 3 Interactive Functional Artifacts ---
const Features = () => {
  const sectionRef = useRef(null);

  // Card 1 State: Diagnostic Shuffler (Sub-millisecond Latency)
  const [cards, setCards] = useState([
    {
      id: '01',
      title: '0.38ms Edge Inference',
      subtitle: 'Zero-Buffer Optical Tokenization',
      metric: '0.38 ms',
      badge: 'LATENCY OPTIMIZED',
      status: 'VERIFIED',
    },
    {
      id: '02',
      title: '100Gbps Fibre Pipeline',
      subtitle: 'Hardware Accelerated Frame Parser',
      metric: '100 Gbps',
      badge: 'THROUGHPUT HIGH',
      status: 'STABLE',
    },
    {
      id: '03',
      title: 'Neural Motion Vectoring',
      subtitle: 'Autonomous Object Tracking Mesh',
      metric: '99.98 %',
      badge: 'PRECISION TARGET',
      status: 'LOCKED',
    },
  ]);

  const cycleCards = () => {
    setCards((prev) => [...prev.slice(1), prev[0]]);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      cycleCards();
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Card 2 State: Telemetry Typewriter (Quantum-Resistant Encryption)
  const logs = [
    '[05:32:01] PQC-NTRU 4096-bit handshake locked across Sector 09 corridor.',
    '[05:32:03] Anti-tamper telemetry verified. 0 frame drops across 14,820 cameras.',
    '[05:32:06] Autonomous neural threat vector clear: 0 intrusion anomalies.',
    '[05:32:09] Edge Node #842-A sync complete. Hardware security module intact.',
  ];
  const [logIndex, setLogIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentFullText = logs[logIndex];
    if (charIndex < currentFullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + currentFullText[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 35);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setDisplayedText('');
        setCharIndex(0);
        setLogIndex((prev) => (prev + 1) % logs.length);
      }, 2500);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, logIndex]);

  // Card 3 State: Cursor Protocol Scheduler (Autonomous Edge Grid)
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const [activeDay, setActiveDay] = useState(2); // Wednesday default
  const [cursorPos, setCursorPos] = useState({ x: 30, y: 30 });
  const [clicking, setClicking] = useState(false);
  const [saveStatus, setSaveStatus] = useState('STANDBY');

  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      if (step === 0) {
        setCursorPos({ x: 70, y: 35 });
        setClicking(false);
        step = 1;
      } else if (step === 1) {
        setClicking(true);
        setActiveDay(4);
        step = 2;
      } else if (step === 2) {
        setCursorPos({ x: 80, y: 80 });
        setClicking(false);
        step = 3;
      } else if (step === 3) {
        setClicking(true);
        setSaveStatus('PROTOCOL SAVED');
        step = 4;
      } else {
        setCursorPos({ x: 35, y: 35 });
        setClicking(false);
        setActiveDay(2);
        setSaveStatus('STANDBY');
        step = 0;
      }
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 bg-off-white text-dark"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-dark/10 pb-8">
          <div>
            <div className="font-mono text-xs text-signal-red uppercase font-bold tracking-widest mb-3">
              // FUNCTIONAL ARTIFACTS
            </div>
            <h2 className="font-sans font-bold text-3xl md:text-5xl tracking-tight uppercase">
              REDEFINING SURVEILLANCE INFRASTRUCTURE
            </h2>
          </div>
          <p className="max-w-md text-dark/70 font-sans text-sm md:text-base mt-4 md:mt-0">
            Three real-time engineering protocols powering zero-compromise CCTV surveillance across high-risk rail and industrial corridors.
          </p>
        </div>

        {/* 3 Interactive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Diagnostic Shuffler */}
          <div className="bg-white border border-dark/10 rounded-3xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-signal-red font-bold tracking-widest bg-signal-red/10 px-3 py-1 rounded-full">
                  PROP 01 // SHUFFLER
                </span>
                <Zap className="w-5 h-5 text-signal-red" />
              </div>
              <h3 className="font-sans font-bold text-2xl mb-2 uppercase">
                Sub-Millisecond Latency
              </h3>
              <p className="font-sans text-xs text-dark/60 mb-6">
                Real-time optical frame tokenization with zero frame buffers.
              </p>
            </div>

            {/* Shuffler Interactive Container */}
            <div className="relative h-64 my-4 flex items-center justify-center">
              {cards.map((card, index) => {
                const isTop = index === 0;
                const isMiddle = index === 1;

                return (
                  <div
                    key={card.id}
                    onClick={cycleCards}
                    className={`absolute w-full p-6 rounded-2xl border transition-all duration-700 cursor-pointer shadow-lg ${
                      isTop
                        ? 'bg-dark text-white border-signal-red z-30 translate-y-0 scale-100 opacity-100'
                        : isMiddle
                        ? 'bg-paper text-dark border-dark/20 z-20 translate-y-4 scale-95 opacity-80'
                        : 'bg-off-white text-dark/50 border-dark/10 z-10 translate-y-8 scale-90 opacity-60'
                    }`}
                    style={{
                      transitionTimingFunction:
                        'cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="font-mono text-xs opacity-60">
                        CARD #{card.id}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                          isTop
                            ? 'bg-signal-red text-white'
                            : 'bg-dark/10 text-dark'
                        }`}
                      >
                        {card.badge}
                      </span>
                    </div>

                    <div className="font-sans font-bold text-lg mb-1">
                      {card.title}
                    </div>
                    <div className="font-sans text-xs opacity-70 mb-4">
                      {card.subtitle}
                    </div>

                    <div className="flex items-baseline justify-between border-t border-current/10 pt-3">
                      <span className="font-mono text-2xl font-bold text-signal-red">
                        {card.metric}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider">
                        {card.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={cycleCards}
              className="mt-4 text-xs font-mono font-bold uppercase text-signal-red flex items-center justify-between w-full hover:underline"
            >
              <span>Click to Cycle Telemetry</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Telemetry Typewriter */}
          <div className="bg-dark text-white border border-white/10 rounded-3xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-signal-red animate-pulse" />
                  <span className="font-mono text-[10px] text-white uppercase font-bold tracking-widest">
                    LIVE FEED STREAM
                  </span>
                </div>
                <Lock className="w-5 h-5 text-signal-red" />
              </div>
              <h3 className="font-sans font-bold text-2xl mb-2 uppercase text-paper">
                Quantum Encryption
              </h3>
              <p className="font-sans text-xs text-white/60 mb-6">
                4096-bit NTRU lattice cryptography over live video streams.
              </p>
            </div>

            {/* Terminal Feed Screen */}
            <div className="bg-black/90 rounded-2xl border border-white/15 p-5 font-mono text-xs my-4 h-64 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-signal-red" />
                  <span className="text-white/60">railwayAi_node_ctl</span>
                </div>
                <span className="text-[10px] text-signal-red font-bold">
                  ENCRYPTED
                </span>
              </div>

              <div className="my-auto text-green-400 leading-relaxed font-mono min-h-[5rem]">
                {displayedText}
                <span className="inline-block w-2 h-4 bg-signal-red ml-1 animate-pulse align-middle" />
              </div>

              <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[10px] text-white/40">
                <span>BUFFER: 0 FRAMES</span>
                <span>CIPHER: PQC-NTRU</span>
              </div>
            </div>

            <div className="font-mono text-[11px] text-white/50 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-signal-red animate-pulse" />
              <span>Real-time optical anti-tamper stream locked</span>
            </div>
          </div>

          {/* Card 3: Cursor Protocol Scheduler */}
          <div className="bg-white border border-dark/10 rounded-3xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-signal-red font-bold tracking-widest bg-signal-red/10 px-3 py-1 rounded-full">
                  PROP 03 // SCHEDULER
                </span>
                <Calendar className="w-5 h-5 text-signal-red" />
              </div>
              <h3 className="font-sans font-bold text-2xl mb-2 uppercase">
                Autonomous Edge Grid
              </h3>
              <p className="font-sans text-xs text-dark/60 mb-6">
                Self-healing grid protocol with automated drone-CCTV sync.
              </p>
            </div>

            {/* Weekly Schedule Grid with Animated Cursor */}
            <div className="relative bg-paper rounded-2xl border border-dark/15 p-5 my-4 h-64 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono font-bold mb-3">
                <span>ACTIVE DISPATCH SCHEDULE</span>
                <span className="text-signal-red">{saveStatus}</span>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1.5 my-auto">
                {days.map((day, idx) => {
                  const isActive = idx === activeDay;
                  return (
                    <button
                      key={day}
                      onClick={() => setActiveDay(idx)}
                      className={`py-3 rounded-lg text-[10px] font-mono font-bold transition-all flex flex-col items-center gap-1 ${
                        isActive
                          ? 'bg-signal-red text-white shadow-md scale-105'
                          : 'bg-white text-dark/70 hover:bg-dark/10'
                      }`}
                    >
                      <span>{day}</span>
                      {isActive && <Check className="w-3 h-3 text-white" />}
                    </button>
                  );
                })}
              </div>

              {/* Action Button inside scheduler */}
              <div className="mt-4 pt-3 border-t border-dark/10 flex justify-between items-center">
                <span className="font-mono text-[10px] text-dark/50">
                  AUTO ROTATION: ENABLED
                </span>
                <button
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                    clicking && cursorPos.y > 60
                      ? 'bg-dark text-white scale-95'
                      : 'bg-dark text-white hover:bg-signal-red'
                  }`}
                >
                  SAVE PROTOCOL
                </button>
              </div>

              {/* Animated SVG Cursor */}
              <div
                className="absolute pointer-events-none transition-all duration-700 z-50 ease-out"
                style={{
                  left: `${cursorPos.x}%`,
                  top: `${cursorPos.y}%`,
                  transform: clicking ? 'scale(0.85)' : 'scale(1)',
                }}
              >
                <svg
                  className="w-6 h-6 text-signal-red drop-shadow-md"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 3l7 18 3-7 7-3L3 3z" />
                </svg>
              </div>
            </div>

            <div className="font-mono text-[11px] text-dark/60 flex items-center justify-between">
              <span>SYNC STATUS: OPTIMAL</span>
              <span className="text-signal-red font-bold">100% COVERAGE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Philosophy Section: "The Manifesto" ---
const Philosophy = () => {
  const sectionRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        text1Ref.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        text2Ref.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full py-32 px-6 md:px-12 bg-dark text-white overflow-hidden"
    >
      {/* Background Texture with Parallax low opacity */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 filter grayscale pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2000')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/95 to-dark pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-16">
        <div className="font-mono text-xs text-signal-red font-bold tracking-widest uppercase">
          // THE MANIFESTO
        </div>

        {/* Contrast Statements */}
        <div className="space-y-12">
          {/* Statement 1: Neutral, smaller */}
          <div ref={text1Ref} className="max-w-3xl">
            <p className="font-sans text-xl sm:text-2xl md:text-3xl text-white/50 font-light leading-relaxed">
              Most CCTV surveillance focuses on:{' '}
              <span className="text-white/80 font-normal underline decoration-white/20">
                passive recording of forensic evidence after perimeter breaches occur.
              </span>
            </p>
          </div>

          {/* Statement 2: Massive, drama serif italic, accent keyword */}
          <div ref={text2Ref} className="pt-4">
            <p className="font-sans text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-paper">
              We focus on:{' '}
              <span className="font-drama italic font-normal text-signal-red block sm:inline">
                autonomous, sub-millisecond edge intelligence
              </span>{' '}
              where critical infrastructure demands zero compromised seconds.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/10">
          <div>
            <div className="font-mono text-3xl md:text-5xl font-bold text-signal-red mb-1">
              0.38ms
            </div>
            <div className="font-sans text-xs text-white/60 uppercase tracking-wider">
              Edge Inference Speed
            </div>
          </div>
          <div>
            <div className="font-mono text-3xl md:text-5xl font-bold text-white mb-1">
              4096-bit
            </div>
            <div className="font-sans text-xs text-white/60 uppercase tracking-wider">
              Quantum Lattice Key
            </div>
          </div>
          <div>
            <div className="font-mono text-3xl md:text-5xl font-bold text-signal-red mb-1">
              100%
            </div>
            <div className="font-sans text-xs text-white/60 uppercase tracking-wider">
              Zero-Trust Hardware
            </div>
          </div>
          <div>
            <div className="font-mono text-3xl md:text-5xl font-bold text-white mb-1">
              99.999%
            </div>
            <div className="font-sans text-xs text-white/60 uppercase tracking-wider">
              Corridor Uptime
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Protocol Section: "Sticky Stacking Archive" ---
const Protocol = () => {
  const containerRef = useRef(null);

  const steps = [
    {
      step: '01',
      title: 'SENSOR MESH INGESTION',
      subtitle: 'Zero-Latency Video Tokenization',
      desc: 'Edge optical cameras capture 4K streams at 120 FPS, tokenizing image slices directly inside TPU hardware before reaching memory buffers.',
      bg: 'bg-dark',
      text: 'text-white',
      accent: 'text-signal-red',
      canvasType: 'radar',
    },
    {
      step: '02',
      title: 'QUANTUM THREAT VECTORING',
      subtitle: 'Real-Time Neural Pattern Classification',
      desc: 'Convolutional optical transformers classify intrusion vectors, track unauthorized track crossings, and isolate thermal anomalies in under 400 microseconds.',
      bg: 'bg-paper',
      text: 'text-dark',
      accent: 'text-signal-red',
      canvasType: 'laser',
    },
    {
      step: '03',
      title: 'AUTONOMOUS RESPONSE MATRIX',
      subtitle: 'Instantaneous Perimeter Lockdown',
      desc: 'Identified threat coordinates trigger automated drone launch signals, optical laser deterrents, and direct emergency dispatch protocols.',
      bg: 'bg-off-white',
      text: 'text-dark',
      accent: 'text-dark',
      canvasType: 'waveform',
    },
  ];

  return (
    <section id="protocol" ref={containerRef} className="py-24 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="font-mono text-xs text-signal-red uppercase font-bold tracking-widest mb-3">
          // ARCHITECTURE STACK
        </div>
        <h2 className="font-sans font-bold text-3xl md:text-6xl tracking-tight uppercase">
          THE THREE-PHASE DEPLOYMENT PROTOCOL
        </h2>
      </div>

      {/* Stacked Cards */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 space-y-12">
        {steps.map((item, index) => (
          <div
            key={item.step}
            className={`sticky top-28 rounded-4xl p-8 md:p-16 border border-white/15 shadow-2xl transition-transform duration-500 ${item.bg} ${item.text}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Text Info */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-3xl md:text-5xl font-extrabold text-signal-red">
                    STEP {item.step}
                  </span>
                  <div className="h-px bg-current/20 flex-grow" />
                </div>

                <h3 className="font-sans font-extrabold text-2xl sm:text-4xl md:text-5xl tracking-tight uppercase">
                  {item.title}
                </h3>
                <div className="font-mono text-sm uppercase text-signal-red font-semibold">
                  {item.subtitle}
                </div>
                <p className="font-sans text-base md:text-lg opacity-80 leading-relaxed max-w-xl">
                  {item.desc}
                </p>
              </div>

              {/* Dynamic SVG Visual Motif */}
              <div className="lg:col-span-5 flex items-center justify-center p-6 bg-black/40 rounded-3xl border border-white/10 min-h-[260px] relative overflow-hidden">
                {item.canvasType === 'radar' && (
                  <div className="relative w-48 h-48 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-signal-red/30 animate-ping" />
                    <div className="absolute inset-4 rounded-full border border-white/20" />
                    <div className="absolute inset-12 rounded-full border border-signal-red/50" />
                    <div className="w-3 h-3 bg-signal-red rounded-full animate-pulse" />
                    {/* Rotating Radar Sweep Line */}
                    <div className="absolute inset-0 rounded-full border-t-2 border-signal-red animate-spin duration-3000" />
                    <span className="absolute bottom-2 font-mono text-[9px] text-signal-red font-bold">
                      RADAR SWEEP: 360°
                    </span>
                  </div>
                )}

                {item.canvasType === 'laser' && (
                  <div className="relative w-full h-48 flex flex-col justify-between p-4">
                    {/* Dot Grid */}
                    <div className="grid grid-cols-8 gap-3 my-auto opacity-40">
                      {Array.from({ length: 32 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-2 h-2 rounded-full bg-signal-red animate-pulse"
                        />
                      ))}
                    </div>
                    {/* Scanning Laser Line */}
                    <div className="absolute left-0 right-0 h-1 bg-signal-red shadow-[0_0_15px_#E63B2E] animate-bounce top-1/2" />
                    <span className="font-mono text-[9px] text-white/50 text-center uppercase">
                      LASER SCAN MESH: ACTIVE
                    </span>
                  </div>
                )}

                {item.canvasType === 'waveform' && (
                  <div className="relative w-full h-48 flex flex-col items-center justify-center">
                    <svg className="w-full h-24 stroke-signal-red fill-none stroke-2">
                      <path
                        d="M0 40 Q 30 40, 60 10 T 120 70 T 180 40 T 240 40 T 300 10 T 360 40"
                        className="animate-pulse"
                      />
                    </svg>
                    <span className="font-mono text-[9px] text-signal-red font-bold uppercase mt-2">
                      AUTONOMOUS PULSE // LOCKED
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- Footer Section ---
const Footer = () => {
  return (
    <footer className="bg-dark text-white rounded-t-4xl px-6 md:px-12 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Status Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 gap-4">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              SYSTEM OPERATIONAL // ALL 14,820 CCTV NODES SYNCED
            </span>
          </div>
          <span className="font-mono text-xs text-white/50">
            [ UP-TIME: 99.999% | LATENCY: 0.38MS ]
          </span>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pt-8 border-t border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-signal-red flex items-center justify-center font-mono font-bold text-xs text-white">
                rA
              </div>
              <span className="font-sans font-bold text-xl tracking-tight">
                railway<span className="text-signal-red">Ai</span>
              </span>
            </div>
            <p className="font-sans text-xs text-white/60 leading-relaxed max-w-xs">
              Advance CCTV surveillance where it matters. Autonomous edge intelligence for critical transit & industrial corridors.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs text-signal-red uppercase font-bold tracking-widest mb-4">
              // INFRASTRUCTURE
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-white/70">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Edge Tokenization
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Quantum NTRU Lattice
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Drone Dispatch Sync
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-signal-red uppercase font-bold tracking-widest mb-4">
              // SECTORS
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-white/70">
              <li>High-Speed Rail Lines</li>
              <li>Freight & Intermodal Depots</li>
              <li>Nuclear Energy Facilities</li>
              <li>Defense Perimeter Corridors</li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-signal-red uppercase font-bold tracking-widest mb-4">
              // COMPLIANCE
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-white/70">
              <li>ISO 27001 Certified</li>
              <li>NDAA Section 889 Compliant</li>
              <li>Zero-Trust Hardware Architecture</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/10 font-mono text-[11px] text-white/40 gap-4">
          <div>
            © {new Date().getFullYear()} railwayAi Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">
              PRIVACY PROTOCOL
            </a>
            <a href="#" className="hover:text-white">
              TERMS OF DISPATCH
            </a>
            <a href="#" className="hover:text-white">
              SECURITY AUDITS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Interactive Consultation Modal ---
const ConsultationModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    nodes: '10-50 Nodes',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-dark text-white border-2 border-signal-red rounded-3xl w-full max-w-xl p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-signal-red/20 border border-signal-red text-signal-red flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-sans font-bold text-2xl uppercase">
              CONSULTATION DISPATCHED
            </h3>
            <p className="font-mono text-xs text-white/70 max-w-sm mx-auto">
              Our tactical security engineering team will contact your organization within 2 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="font-mono text-xs text-signal-red uppercase font-bold tracking-widest mb-1">
                // DISPATCH AUDIT
              </div>
              <h3 className="font-sans font-bold text-2xl uppercase">
                BOOK TACTICAL CONSULTATION
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-white/60 uppercase mb-1">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Director Sarah Vance"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-signal-red"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/60 uppercase mb-1">
                  Official Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="s.vance@railway.gov"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-signal-red"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/60 uppercase mb-1">
                  Organization / Transit Authority
                </label>
                <input
                  required
                  type="text"
                  placeholder="National Transit & Infrastructure Grid"
                  value={formData.organization}
                  onChange={(e) =>
                    setFormData({ ...formData, organization: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-signal-red"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/60 uppercase mb-1">
                  Estimated CCTV Nodes Scope
                </label>
                <select
                  value={formData.nodes}
                  onChange={(e) =>
                    setFormData({ ...formData, nodes: e.target.value })
                  }
                  className="w-full bg-dark text-white border border-white/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-signal-red"
                >
                  <option>10-50 Nodes (Local Rail Hub)</option>
                  <option>50-200 Nodes (Corridor Network)</option>
                  <option>200-1000+ Nodes (Nationwide Infrastructure)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn-magnetic w-full bg-signal-red text-white font-mono text-xs font-bold uppercase tracking-wider py-4 shadow-xl"
            >
              <span className="btn-bg bg-white"></span>
              <span className="btn-text hover:text-dark">
                Submit Consultation Request
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

// --- Main App Component with ClickSpark & Ultra Smooth Lenis ---
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  // Initialize Ultra-Smooth Lenis Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      lerp: 0.07,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <ClickSpark
      sparkColor="#E63B2E"
      sparkSize={10}
      sparkRadius={20}
      sparkCount={8}
      duration={400}
      className="min-h-screen selection:bg-signal-red selection:text-white"
    >
      <NoiseOverlay />
      <Navbar onOpenConsultation={() => setModalOpen(true)} />
      <main>
        <Hero onOpenConsultation={() => setModalOpen(true)} />
        <Features />
        <Philosophy />
        <Protocol />
      </main>
      <Footer />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </ClickSpark>
  );
}
