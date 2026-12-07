import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';
import { ArrowRight, CheckCircle2, TrendingUp, ShieldCheck, Zap, Smartphone, Search, MessageSquare, Share2, Activity, ChevronDown } from 'lucide-react';

interface HeroProps {
  isLoaded?: boolean;
  onOpenGetStarted: () => void;
  onExploreServices: () => void;
}

interface ScrubWordProps {
  text: string;
  highlight: boolean;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

const ScrubWord: React.FC<ScrubWordProps> = ({ text, highlight, progress, start, end }) => {
  const y = useTransform(progress, [start, end], [30, 0]);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const rotateX = useTransform(progress, [start, end], [18, 0]);
  const filter = useTransform(progress, [start, end], ['blur(8px)', 'blur(0px)']);

  return (
    <motion.span
      style={{
        y,
        opacity,
        rotateX,
        filter,
        display: 'inline-block',
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${
        highlight ? 'text-primary' : 'text-brand-charcoal'
      }`}
    >
      {text}
      {text === 'dream' && (
        <svg
          className="absolute left-0 -bottom-1.5 w-full h-2.5 text-primary/30"
          viewBox="0 0 100 8"
          preserveAspectRatio="none"
        >
          <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="3" fill="none" />
        </svg>
      )}
    </motion.span>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenGetStarted, onExploreServices }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedChannel, setSelectedChannel] = useState<'mobile' | 'search' | 'sms' | 'social'>('mobile');
  const [gifFinished, setGifFinished] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  // Responsive check so mobile viewports never clip stacked content inside sticky h-screen
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Play transparent GIF animation once on open (2.73s), then freeze on crisp static frame
  useEffect(() => {
    const timer = setTimeout(() => {
      setGifFinished(true);
    }, 2750);
    return () => clearTimeout(timer);
  }, []);

  // Track scroll across the compact 165vh spatial transition stage
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // High-response spring eliminates trackpad micro-jitter without any rubbery lag
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 290,
    damping: 32,
    mass: 0.2,
    restDelta: 0.0005,
  });

  // -------------------------------------------------------------------------
  // PLANE 1: Star Logo Optical Exit (0.00 -> 0.46) — immediate response!
  // -------------------------------------------------------------------------
  const logoOpacity = useTransform(smoothProgress, [0, 0.18, 0.44], [1, 0.65, 0]);
  const logoScale = useTransform(smoothProgress, [0, 0.46], [1, 1.24]);
  const logoY = useTransform(smoothProgress, [0, 0.46], [0, -28]);
  const logoFilter = useTransform(smoothProgress, [0, 0.44], ['blur(0px)', 'blur(14px)']);
  const logoPointerEvents = useTransform(smoothProgress, (v) => (v > 0.25 ? 'none' : 'auto'));

  const cueOpacity = useTransform(smoothProgress, [0, 0.16], [1, 0]);
  const cueY = useTransform(smoothProgress, [0, 0.16], [0, 14]);

  // -------------------------------------------------------------------------
  // PLANE 1.5: Translucent Optical Glass Veil & Expanding Lens (0.04 -> 0.78)
  // Gives the unmistakable visual sensation of passing through a transparent layer
  // -------------------------------------------------------------------------
  const veilY = useTransform(smoothProgress, [0.02, 0.82], ['62%', '-62%']);
  const veilOpacity = useTransform(smoothProgress, [0.02, 0.22, 0.56, 0.82], [0, 1, 0.9, 0]);
  const haloScale = useTransform(smoothProgress, [0.02, 0.68], [0.45, 2.35]);
  const haloOpacity = useTransform(smoothProgress, [0.02, 0.2, 0.68], [0, 0.75, 0]);

  // Background atmosphere shifts gently toward telemetry card
  const bgScale = useTransform(smoothProgress, [0, 1], [1.04, 1]);
  const bgGlowX = useTransform(smoothProgress, [0, 1], ['0%', '14%']);
  const bgGlowY = useTransform(smoothProgress, [0, 1], ['6%', '-12%']);

  // -------------------------------------------------------------------------
  // PLANE 2: Hero Content Materializing Behind the Glass (0.14 -> 0.94)
  // Continuous motion all the way to 0.94 — zero dead zones on scroll up/down!
  // -------------------------------------------------------------------------
  const heroLayerOpacity = useTransform(smoothProgress, [0.12, 0.34], [0, 1]);
  const heroLayerScale = useTransform(smoothProgress, [0.12, 0.86], [0.955, 1]);
  const heroPointerEvents = useTransform(smoothProgress, (v) => (v > 0.26 ? 'auto' : 'none'));

  const pillY = useTransform(smoothProgress, [0.16, 0.52], [22, 0]);
  const pillOpacity = useTransform(smoothProgress, [0.16, 0.48], [0, 1]);
  const pillFilter = useTransform(smoothProgress, [0.16, 0.52], ['blur(6px)', 'blur(0px)']);

  const descY = useTransform(smoothProgress, [0.40, 0.78], [24, 0]);
  const descOpacity = useTransform(smoothProgress, [0.40, 0.74], [0, 1]);
  const descFilter = useTransform(smoothProgress, [0.40, 0.78], ['blur(5px)', 'blur(0px)']);

  const buttonsY = useTransform(smoothProgress, [0.48, 0.84], [20, 0]);
  const buttonsOpacity = useTransform(smoothProgress, [0.48, 0.80], [0, 1]);
  const buttonsScale = useTransform(smoothProgress, [0.48, 0.84], [0.96, 1]);

  const proofY = useTransform(smoothProgress, [0.58, 0.94], [18, 0]);
  const proofOpacity = useTransform(smoothProgress, [0.58, 0.90], [0, 1]);

  const cardY = useTransform(smoothProgress, [0.22, 0.88], [36, 0]);
  const cardOpacity = useTransform(smoothProgress, [0.22, 0.62], [0, 1]);
  const cardScale = useTransform(smoothProgress, [0.22, 0.88], [0.92, 1]);
  const cardRotateY = useTransform(smoothProgress, [0.22, 0.88], [-12, 0]);
  const cardRotateX = useTransform(smoothProgress, [0.22, 0.88], [6, 0]);
  const cardFilter = useTransform(smoothProgress, [0.22, 0.72], ['blur(8px)', 'blur(0px)']);

  const handleScrollToHero = () => {
    if (isDesktop && containerRef.current) {
      const targetScroll =
        containerRef.current.offsetTop +
        containerRef.current.offsetHeight -
        window.innerHeight;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else {
      const heroEl = document.getElementById('hero-main');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const channelStats = {
    mobile: {
      name: 'Mobile OEM & In-App',
      metric: '+340.2%',
      label: 'Install-to-Action Rate',
      bars: [35, 55, 70, 95],
      icon: <Smartphone className="w-4 h-4 text-brand-blue" />,
      detail: 'Direct carrier and OEM placement protection with 0% bot leakage.',
    },
    search: {
      name: 'Intent Search Ads',
      metric: '280.4%',
      label: 'Average ROAS Lift',
      bars: [45, 60, 80, 92],
      icon: <Search className="w-4 h-4 text-brand-orange" />,
      detail: 'Negative keyword sculpting & automated Google Ads Quality Score bidder.',
    },
    sms: {
      name: 'SMS & Dripeek Automation',
      metric: '98.6%',
      label: 'Verified Delivery Rate',
      bars: [50, 75, 88, 98],
      icon: <MessageSquare className="w-4 h-4 text-brand-green" />,
      detail: 'Sub-second delivery with intelligent failover carrier routing.',
    },
    social: {
      name: 'Social Media Performance',
      metric: '-42.1%',
      label: 'Customer Acquisition Cost',
      bars: [30, 45, 65, 85],
      icon: <Share2 className="w-4 h-4 text-purple-600" />,
      detail: 'Algorithmic creative fatigue detection and auto-refresh.',
    },
  };

  const activeData = channelStats[selectedChannel];

  const headlineWords = [
    { text: 'Make', highlight: false, start: 0.20, end: 0.46 },
    { text: 'your', highlight: false, start: 0.25, end: 0.51 },
    { text: 'marketing', highlight: true, start: 0.30, end: 0.56 },
    { text: 'dream', highlight: true, start: 0.35, end: 0.61 },
    { text: 'come', highlight: false, start: 0.40, end: 0.66 },
    { text: 'true.', highlight: false, start: 0.45, end: 0.72 },
  ];

  // Shared Telemetry Card JSX
  const telemetryCardContent = (
    <motion.div
      animate={{ y: [-5, 5, -5], rotateZ: [-0.4, 0.4, -0.4] }}
      transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      className="relative mx-auto max-w-md lg:max-w-none"
    >
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_25px_60px_-15px_rgba(47,85,212,0.15)] p-5 sm:p-6 relative z-10 space-y-4 overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        {/* Header of widget */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-brand-charcoal">Omnichannel Attribution</h4>
              <p className="text-[10px] sm:text-[11px] text-brand-muted font-medium">Click a channel to inspect live telemetry</p>
            </div>
          </div>
          <span className="text-[10px] sm:text-[11px] font-bold text-brand-green bg-brand-green/10 px-2.5 py-1 rounded-full">
            <span>Live Attributed</span>
          </span>
        </div>

        {/* Interactive Channel Selection Pills */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-brand-light rounded-2xl border border-gray-100">
          {(['mobile', 'search', 'sms', 'social'] as const).map((channel) => (
            <button
              key={channel}
              onClick={() => setSelectedChannel(channel)}
              className={`py-1.5 px-1 text-[11px] font-bold rounded-xl transition-all text-center cursor-pointer ${
                channel === 'sms' ? 'uppercase' : 'capitalize'
              } ${
                selectedChannel === channel
                  ? 'bg-white text-primary shadow-sm font-extrabold'
                  : 'text-gray-500 hover:text-brand-charcoal'
              }`}
            >
              {channel}
            </button>
          ))}
        </div>

        {/* Dynamic Metric Ticker with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedChannel}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="bg-gradient-to-br from-brand-light to-white rounded-2xl p-4 border border-gray-100 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  {activeData.icon}
                  <span className="text-xs font-bold text-brand-charcoal">{activeData.name}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-black text-brand-charcoal mt-1 tracking-tight">
                  {activeData.metric}
                </p>
                <span className="text-[11px] font-semibold text-brand-muted flex items-center mt-0.5">
                  <TrendingUp className="w-3.5 h-3.5 mr-1 text-brand-green" /> {activeData.label}
                </span>
              </div>

              {/* Animated Bars */}
              <div className="h-14 w-24 sm:w-28 bg-white rounded-xl border border-gray-200/80 p-2 flex items-end justify-between space-x-1.5 shadow-sm">
                {activeData.bars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                    className={`w-full rounded-t transition-colors ${
                      i === 3 ? 'bg-primary' : 'bg-primary/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="text-[11px] text-gray-500 font-medium pt-1 border-t border-gray-100 leading-snug">
              {activeData.detail}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Quick Channel Indicators */}
        <div className="space-y-1.5 pt-0.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-brand-charcoal">Fraud Shield Status</span>
            <span className="text-brand-green font-bold flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> 100% Protected
            </span>
          </div>
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '20%' }}
              animate={{ width: '99.4%' }}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              className="bg-gradient-to-r from-primary to-brand-green h-full rounded-full"
            />
          </div>
        </div>

        {/* Bottom Verification Badges */}
        <div className="pt-2 flex items-center justify-between text-xs font-semibold text-brand-muted border-t border-gray-100">
          <span className="flex items-center text-gray-700">
            <ShieldCheck className="w-4 h-4 text-primary mr-1" />
            Real-Time Attribution
          </span>
          <span className="flex items-center text-gray-700">
            <CheckCircle2 className="w-4 h-4 text-brand-green mr-1" />
            Verified Enterprise Tier
          </span>
        </div>
      </div>

      {/* Decorative Subtle Floating Badge */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className="absolute -bottom-3 -left-3 z-20 bg-brand-navy text-white rounded-2xl px-3.5 py-2 shadow-xl flex items-center space-x-2.5 border border-white/10 hidden sm:flex"
      >
        <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center">
          <Zap className="w-3.5 h-3.5 text-white" />
        </div>
        <div>
          <p className="text-xs font-bold">100% Data-Driven</p>
          <p className="text-[10px] text-gray-300">Customized Attribution Funnels</p>
        </div>
      </motion.div>
    </motion.div>
  );

  // Mobile / Tablet (<1024px) clean vertical flow so content never clips
  if (!isDesktop) {
    return (
      <div ref={containerRef} id="hero" className="relative bg-white">
        <section className="h-[88vh] min-h-[540px] w-full relative flex flex-col items-center justify-center select-none overflow-hidden px-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-70"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 40%, rgba(47,85,212,0.08) 0%, transparent 60%), linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 48px 48px, 48px 48px',
            }}
          />
          <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-primary/15 via-brand-blue/8 to-transparent blur-3xl pointer-events-none" />
          <motion.div
            animate={{ y: [-8, 8, -8], rotateZ: [-1, 1, -1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex flex-col items-center pointer-events-none select-none"
          >
            <img
              src={gifFinished ? '/assets/images/ADCLogoStatic.png' : '/assets/images/ADCLogoAnim.gif'}
              alt="Adcanopus Star"
              draggable={false}
              className="w-48 h-48 sm:w-60 sm:h-60 object-contain select-none pointer-events-none drop-shadow-sm"
              loading="eager"
            />
            <motion.div
              animate={{ scaleX: [0.85, 1.15, 0.85], opacity: [0.15, 0.35, 0.15] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-36 h-3 bg-brand-navy/15 rounded-full blur-md mt-5 pointer-events-none"
            />
          </motion.div>
          <div
            onClick={handleScrollToHero}
            className="mt-10 flex flex-col items-center cursor-pointer group select-none"
          >
            <span className="text-xs font-semibold tracking-[0.25em] text-brand-charcoal/60 group-hover:text-primary transition-colors uppercase">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2 text-brand-charcoal/40"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </div>
        </section>

        <section id="hero-main" className="py-14 px-4 sm:px-6 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="space-y-5">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide">
                <span>Performance Marketing Agency • 8+ Years Proven ROI Leadership</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.15] flex flex-wrap gap-x-3 gap-y-1">
                {headlineWords.map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative inline-block ${word.highlight ? 'text-primary' : 'text-brand-charcoal'}`}
                  >
                    {word.text}
                  </motion.span>
                ))}
              </h1>
              <p className="text-base text-brand-muted leading-relaxed">
                Utilize our comprehensive portfolio of 8 specialized marketing services to increase engagement, optimize acquisitions, and accelerate conversion. From SMS and mobile to search, display, and social media, we engineer predictable digital growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={onOpenGetStarted}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-primary hover:bg-primary-hover shadow-sm transition-colors"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
                <button
                  onClick={onExploreServices}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-sm text-brand-charcoal bg-white border border-gray-200"
                >
                  <span>Explore All 8 Services</span>
                </button>
              </div>
            </div>
            {telemetryCardContent}
          </div>
        </section>
      </div>
    );
  }

  // Desktop (>=1024px): Unified Spatial Stage with Translucent Optical Glass Transition
  return (
    <section ref={containerRef} id="hero" className="relative h-[165vh] bg-white">
      {/* Pinned Full-Viewport Spatial Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-white">
        {/* Continuous Architectural Grid Mesh */}
        <motion.div
          aria-hidden="true"
          style={{ scale: bgScale }}
          className="pointer-events-none absolute inset-0 -z-10 opacity-65 will-change-transform"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        </motion.div>

        {/* Shifting Ambient Luminous Glow */}
        <motion.div
          aria-hidden="true"
          style={{ x: bgGlowX, y: bgGlowY }}
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center will-change-transform"
        >
          <div className="w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-primary/12 via-brand-blue/8 to-transparent blur-3xl" />
        </motion.div>

        {/* =================================================================== */}
        {/* PLANE 1: Star Logo Intro Stage (Zooms subtly through glass & clears) */}
        {/* =================================================================== */}
        <motion.div
          style={{
            opacity: logoOpacity,
            scale: logoScale,
            y: logoY,
            filter: logoFilter,
            pointerEvents: logoPointerEvents,
          }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center select-none px-4 will-change-transform"
        >
          <motion.div
            animate={{
              y: [-8, 8, -8],
              rotateZ: [-1, 1, -1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex flex-col items-center pointer-events-none select-none"
          >
            <img
              src={gifFinished ? '/assets/images/ADCLogoStatic.png' : '/assets/images/ADCLogoAnim.gif'}
              alt="Adcanopus Star"
              draggable={false}
              className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 object-contain select-none pointer-events-none drop-shadow-sm"
              loading="eager"
            />
            <motion.div
              animate={{
                scaleX: [0.85, 1.15, 0.85],
                opacity: [0.15, 0.35, 0.15],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-40 lg:w-56 h-3.5 bg-brand-navy/15 rounded-full blur-md mt-6 pointer-events-none"
            />
          </motion.div>

          <motion.div
            style={{ opacity: cueOpacity, y: cueY }}
            onClick={handleScrollToHero}
            className="mt-12 flex flex-col items-center cursor-pointer group select-none pointer-events-auto"
          >
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-brand-charcoal/60 group-hover:text-primary transition-colors uppercase">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2 text-brand-charcoal/40 group-hover:text-primary transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* =================================================================== */}
        {/* PLANE 1.5: Transparent Optical Transition Layer (Borderless Veil)    */}
        {/* Sweeps effortlessly across between Logo and Hero with frosted blur  */}
        {/* =================================================================== */}
        <motion.div
          aria-hidden="true"
          style={{ scale: haloScale, opacity: haloOpacity }}
          className="pointer-events-none absolute z-20 w-[420px] h-[420px] rounded-full border border-primary/15 bg-gradient-to-tr from-primary/10 via-white/35 to-brand-blue/10 backdrop-blur-[6px] will-change-transform"
        />

        <motion.div
          aria-hidden="true"
          style={{ y: veilY, opacity: veilOpacity }}
          className="pointer-events-none absolute inset-x-0 -top-[20vh] h-[140vh] z-20 flex flex-col justify-center will-change-transform"
        >
          {/* Feathered Frosted Glass Ribbon (masked so blur & glow have ZERO hard edges) */}
          <div
            className="relative w-full h-[56vh] bg-gradient-to-b from-transparent via-white/65 to-transparent backdrop-blur-[12px]"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 32%, black 68%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 32%, black 68%, transparent 100%)',
            }}
          >
            {/* Subtle atmospheric prism highlight running cleanly across center */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-24 bg-gradient-to-r from-transparent via-primary/8 to-transparent blur-xl" />
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
          </div>
        </motion.div>

        {/* =================================================================== */}
        {/* PLANE 2: Home Hero Content Materializing Into Focus                 */}
        {/* =================================================================== */}
        <motion.div
          id="hero-main"
          style={{
            opacity: heroLayerOpacity,
            scale: heroLayerScale,
            pointerEvents: heroPointerEvents,
          }}
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-14 will-change-transform"
        >
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            style={{ perspective: '1400px' }}
          >
            {/* Left Column: Word-by-Word Scroll Assembly */}
            <div className="lg:col-span-7 space-y-5" style={{ transformStyle: 'preserve-3d' }}>
              <motion.div
                style={{ y: pillY, opacity: pillOpacity, filter: pillFilter }}
                className="will-change-transform"
              >
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide shadow-sm cursor-default hover:bg-primary/15 transition-colors">
                  <span>Performance Marketing Agency • 8+ Years Proven ROI Leadership</span>
                </div>
              </motion.div>

              <div>
                <h1 className="text-4xl lg:text-[3.5rem] xl:text-6xl font-extrabold text-brand-charcoal tracking-tight leading-[1.13] flex flex-wrap gap-x-3 gap-y-1">
                  {headlineWords.map((word, index) => (
                    <ScrubWord
                      key={index}
                      text={word.text}
                      highlight={word.highlight}
                      progress={smoothProgress}
                      start={word.start}
                      end={word.end}
                    />
                  ))}
                </h1>
              </div>

              <motion.p
                style={{ y: descY, opacity: descOpacity, filter: descFilter }}
                className="text-base lg:text-lg text-brand-muted max-w-2xl leading-relaxed font-normal will-change-transform"
              >
                Utilize our comprehensive portfolio of 8 specialized marketing services to increase engagement, optimize acquisitions, and accelerate conversion. From SMS and mobile to search, display, and social media, we engineer predictable digital growth.
              </motion.p>

              <motion.div
                style={{ y: buttonsY, opacity: buttonsOpacity, scale: buttonsScale }}
                className="flex flex-row items-center space-x-4 pt-1 will-change-transform"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenGetStarted}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-primary hover:bg-primary-hover shadow-sm transition-colors group cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onExploreServices}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-sm text-brand-charcoal bg-white border border-gray-200 hover:border-gray-300 transition-colors cursor-pointer"
                >
                  <span>Explore All 8 Services</span>
                </motion.button>
              </motion.div>

              <motion.div
                style={{ y: proofY, opacity: proofOpacity }}
                className="pt-5 border-t border-gray-100 grid grid-cols-3 gap-4 max-w-lg will-change-transform"
              >
                <div className="group">
                  <p className="text-2xl sm:text-3xl font-black text-brand-charcoal group-hover:text-primary transition-colors">8+</p>
                  <p className="text-xs font-semibold text-brand-muted mt-0.5">Years Experience</p>
                </div>
                <div className="group">
                  <p className="text-2xl sm:text-3xl font-black text-brand-charcoal group-hover:text-primary transition-colors">250M+</p>
                  <p className="text-xs font-semibold text-brand-muted mt-0.5">Leads Generated</p>
                </div>
                <div className="group">
                  <p className="text-2xl sm:text-3xl font-black text-emerald-600">98.4%</p>
                  <p className="text-xs font-semibold text-brand-muted mt-0.5">Client Retention</p>
                </div>
              </motion.div>
            </div>

            {/* Right Column: 3D Telemetry Card Emerging Behind the Glass */}
            <motion.div
              style={{
                y: cardY,
                opacity: cardOpacity,
                scale: cardScale,
                rotateY: cardRotateY,
                rotateX: cardRotateX,
                filter: cardFilter,
                transformStyle: 'preserve-3d',
              }}
              className="lg:col-span-5 will-change-transform"
            >
              {telemetryCardContent}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
