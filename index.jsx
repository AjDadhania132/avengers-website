import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Shield, Sparkles, Zap, Flame, ArrowDown } from "lucide-react";

const heroes = [
  {
    name: "Iron Man",
    title: "Genius. Billionaire. Avenger.",
    desc: "A visionary armored hero leading with intellect, sacrifice, and sheer firepower.",
    accent: "from-red-500/30 to-yellow-400/20",
    glow: "shadow-red-500/20",
    stat: "46 Suits",
  },
  {
    name: "Captain America",
    title: "The First Avenger",
    desc: "The symbol of courage, discipline, and unshakable hope in the face of impossible odds.",
    accent: "from-blue-500/30 to-sky-300/20",
    glow: "shadow-blue-500/20",
    stat: "100% Resolve",
  },
  {
    name: "Thor",
    title: "God of Thunder",
    desc: "A storm-forged warrior bringing mythic power, loyalty, and lightning to the battlefield.",
    accent: "from-cyan-400/30 to-indigo-400/20",
    glow: "shadow-cyan-500/20",
    stat: "∞ Voltage",
  },
  {
    name: "Hulk",
    title: "Strength Unleashed",
    desc: "Raw force, explosive rage, and the unstoppable smash that changes everything.",
    accent: "from-green-500/30 to-emerald-300/20",
    glow: "shadow-green-500/20",
    stat: "9000+ Smash",
  },
];

const timeline = [
  {
    year: "2012",
    title: "Avengers Assemble",
    text: "Earth’s mightiest heroes unite for the first time to stop an alien invasion over New York.",
  },
  {
    year: "2015",
    title: "Age of Ultron",
    text: "The team faces an intelligence gone rogue, testing their unity and purpose.",
  },
  {
    year: "2018",
    title: "Infinity War",
    text: "A galaxy-wide battle erupts as Thanos hunts the Infinity Stones.",
  },
  {
    year: "2019",
    title: "Endgame",
    text: "Loss, time travel, and one final stand redefine what it means to be a hero.",
  },
];

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-14 px-4">
      <p className="uppercase tracking-[0.35em] text-xs md:text-sm text-white/60 mb-4">{eyebrow}</p>
      <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">{title}</h2>
      <p className="mt-4 text-white/70 text-base md:text-lg leading-7">{subtitle}</p>
    </div>
  );
}

function Reveal({ children, y = 60, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yTitle = useTransform(scrollYProgress, [0, 1], ["0%", "90%"]);
  const opacityTitle = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const scaleOrb = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-[#070b16]">
      <motion.div
        style={{ y: yBg, scale: scaleOrb }}
        className="absolute inset-0 opacity-70"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(250,204,21,0.22),transparent_20%),radial-gradient(circle_at_20%_20%,rgba(239,68,68,0.18),transparent_22%),radial-gradient(circle_at_80%_25%,rgba(59,130,246,0.18),transparent_20%),linear-gradient(180deg,#0b1020_0%,#070b16_100%)]" />
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:radial-gradient(circle_at_center,black,transparent_85%)]" />

      <motion.div
        style={{ y: yTitle, opacity: opacityTitle }}
        className="relative z-10 flex min-h-screen items-center justify-center px-6"
      >
        <div className="max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
          >
            <Shield className="h-4 w-4" />
            Marvel’s mightiest heroes
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-8 text-6xl md:text-8xl lg:text-[9rem] font-black tracking-[-0.06em] text-white leading-none"
          >
            AVENGERS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-white/70 text-lg md:text-2xl leading-8"
          >
            Scroll into a cinematic journey of power, sacrifice, and the heroes who changed the universe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-10 flex flex-col items-center gap-3 text-white/60"
          >
            <span className="text-sm uppercase tracking-[0.28em]">Scroll to begin</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            >
              <ArrowDown className="h-5 w-5" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function StatStrip() {
  const items = [
    { label: "Core Heroes", value: "6+", icon: Shield },
    { label: "Infinity Stones", value: "6", icon: Sparkles },
    { label: "Major Battles", value: "14", icon: Zap },
    { label: "Endgame Energy", value: "MAX", icon: Flame },
  ];

  return (
    <section className="relative z-10 -mt-16 px-4 md:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.label} y={40} delay={i * 0.08}>
              <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl shadow-black/20">
                <div className="flex items-center gap-3 text-white/70">
                  <Icon className="h-5 w-5" />
                  <span className="text-sm uppercase tracking-[0.2em]">{item.label}</span>
                </div>
                <div className="mt-4 text-3xl md:text-4xl font-black text-white">{item.value}</div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function HeroesSection() {
  return (
    <section className="py-28 px-4 md:px-8 bg-[#0a1020]">
      <SectionTitle
        eyebrow="The Team"
        title="Icons of the Initiative"
        subtitle="Each Avenger enters the screen with motion, depth, and a larger-than-life aura as you scroll."
      />

      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-6">
        {heroes.map((hero, index) => (
          <Reveal key={hero.name} y={80} delay={index * 0.08}>
            <motion.div
              whileHover={{ y: -8, scale: 1.01 }}
              className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${hero.accent} bg-[#10182c] p-8 shadow-2xl ${hero.glow}`}
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl group-hover:scale-125 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-white/50">Avenger {index + 1}</p>
                    <h3 className="mt-3 text-3xl md:text-4xl font-black text-white">{hero.name}</h3>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-right">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/40">Power</div>
                    <div className="text-lg font-bold text-white">{hero.stat}</div>
                  </div>
                </div>
                <p className="mt-5 text-xl text-white/85">{hero.title}</p>
                <p className="mt-4 max-w-xl text-white/70 leading-7">{hero.desc}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TimelineSection() {
  return (
    <section className="py-28 px-4 md:px-8 bg-[#070b16] overflow-hidden">
      <SectionTitle
        eyebrow="Saga"
        title="Moments That Shaped the Universe"
        subtitle="A vertical scroll timeline that reveals key Avengers chapters one by one."
      />

      <div className="mx-auto max-w-4xl relative">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10 md:left-1/2" />
        <div className="space-y-12">
          {timeline.map((item, index) => (
            <Reveal key={item.year} y={90} delay={index * 0.05}>
              <div className="relative grid md:grid-cols-2 gap-6 items-center">
                <div className={`md:text-right ${index % 2 === 0 ? "md:pr-12" : "md:order-2 md:pl-12 md:text-left"}`}>
                  <p className="text-sm uppercase tracking-[0.3em] text-yellow-300/80">{item.year}</p>
                  <h3 className="mt-2 text-2xl md:text-4xl font-black text-white">{item.title}</h3>
                  <p className="mt-4 text-white/70 leading-7">{item.text}</p>
                </div>
                <div className={`${index % 2 === 0 ? "md:pl-12" : "md:order-1 md:pr-12"}`}>
                  <motion.div
                    whileInView={{ scale: [0.9, 1.02, 1], opacity: [0.4, 1, 1] }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.8 }}
                    className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur shadow-xl shadow-black/25"
                  >
                    <div className="h-44 rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(250,204,21,0.22),transparent_20%),radial-gradient(circle_at_70%_40%,rgba(59,130,246,0.18),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]" />
                  </motion.div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-4 border-[#070b16] bg-yellow-300 shadow-[0_0_30px_rgba(253,224,71,0.55)]" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = 3000;
    const duration = 1800;
    const startTime = performance.now();
    let raf;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(start + (end - start) * eased);
      setCount(value);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <section ref={ref} className="relative py-32 px-4 md:px-8 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.14),transparent_25%),#05070f] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/10 blur-[120px]" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-12 text-center backdrop-blur-xl shadow-2xl shadow-black/30">
        <Reveal y={50}>
          <p className="uppercase tracking-[0.35em] text-sm text-white/50">Endgame</p>
          <h2 className="mt-4 text-4xl md:text-7xl font-black text-white tracking-tight">Whatever it takes.</h2>
          <p className="mt-6 max-w-2xl mx-auto text-white/70 text-lg leading-8">
            The Avengers story is not just about power. It is about trust, redemption, sacrifice, and standing together when everything is at stake.
          </p>
        </Reveal>

        <Reveal y={40} delay={0.15}>
          <div className="mt-10 inline-flex flex-col rounded-[1.5rem] border border-yellow-300/20 bg-black/20 px-8 py-6">
            <span className="text-sm uppercase tracking-[0.28em] text-yellow-200/70">Heroic energy</span>
            <span className="mt-2 text-5xl md:text-7xl font-black text-white">{count.toLocaleString()}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function AvengersScrollWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-yellow-300 selection:text-black">
      <HeroSection />
      <StatStrip />
      <HeroesSection />
      <TimelineSection />
      <FinalSection />
    </div>
  );
}
