import { motion, useScroll, useTransform } from 'motion/react';
import {
  Award,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Crown,
  FolderKanban,
  GraduationCap,
  Layers3,
  Sparkles,
  Star,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { orbitCards, profile } from '@/data/resume';

const iconById: Record<string, LucideIcon> = {
  skills: Layers3,
  aiml: BrainCircuit,
  development: Code2,
  projects: FolderKanban,
  education: GraduationCap,
  leadership: Crown,
  achievements: Award,
  certifications: BadgeCheck,
  experience: BriefcaseBusiness,
};

const toneByIndex = ['orbit-violet', 'orbit-blue', 'orbit-teal', 'orbit-plum', 'orbit-gold', 'orbit-violet', 'orbit-blue', 'orbit-teal', 'orbit-plum'];
const positionByIndex = ['orbit-one', 'orbit-two', 'orbit-three', 'orbit-four', 'orbit-five', 'orbit-six', 'orbit-seven', 'orbit-eight', 'orbit-nine'];

function OrbitObject({ id, title, detail, index }: { id: string; title: string; detail: string; index: number }) {
  const Icon = iconById[id] ?? Sparkles;
  const targetId = id === 'aiml' || id === 'development' ? 'skills' : id === 'education' ? 'about' : id === 'leadership' || id === 'achievements' || id === 'certifications' ? 'experience' : id;

  return (
    <motion.a
      href={`#${targetId}`}
      initial={{ opacity: 0, scale: 0.72 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, index % 2 === 0 ? -6 : 5, 0],
        rotate: [0, index % 2 === 0 ? 1.3 : -1.2, 0],
      }}
      transition={{
        opacity: { delay: 0.35 + index * 0.08, duration: 0.55 },
        scale: { delay: 0.35 + index * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        y: { delay: 1.2 + index * 0.08, duration: 4.5 + index * 0.35, repeat: Infinity, ease: 'easeInOut' },
        rotate: { delay: 1.2 + index * 0.08, duration: 5 + index * 0.3, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }}
      className={`orbit-card ${positionByIndex[index]} ${toneByIndex[index]} group`}
    >
      <span className="orbit-icon">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="orbit-copy">
        <span className="orbit-title">{title}</span>
        <span className="orbit-detail">{detail}</span>
      </span>
    </motion.a>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 650], [0, -84]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.35]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[18%] h-72 w-72 rounded-full bg-indigo2-500/20 blur-[120px]" />
        <div className="absolute right-[8%] top-[12%] h-80 w-80 rounded-full bg-plum-500/20 blur-[130px]" />
        <div className="absolute bottom-[4%] left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-teal2-500/10 blur-[120px]" />
      </div>

      <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="flex flex-col items-center gap-10 xl:grid xl:grid-cols-[270px_minmax(600px,1fr)_220px] xl:items-center xl:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 max-w-sm text-center xl:order-1 xl:text-left"
          >
            <div className="flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-teal2-300 xl:justify-start">
              <span className="h-px w-8 bg-teal2-400/70" />
              Digital identity / 01
            </div>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[0.95] tracking-tight text-ivory sm:text-6xl xl:text-[4.8rem]">
              {profile.firstName}
              <br />
              <span className="text-gradient">{profile.lastName}</span>
              <span className="text-champagne-300">.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-midnight-200 sm:text-lg">
              {profile.intro}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 xl:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm font-medium text-midnight-950 transition-all hover:bg-champagne-200 hover:shadow-[0_0_28px_rgba(232,201,142,.2)]"
              >
                Explore work
                <Sparkles className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-midnight-500/70 px-5 py-2.5 text-sm text-midnight-100 transition-colors hover:border-violet2-400/70 hover:text-ivory"
              >
                Say hello
              </a>
            </div>
          </motion.div>

          <div className="order-1 flex justify-center xl:order-2">
            <div className="orbit-stage" aria-label="Explore Chetana's focus areas">
              <div className="orbit-ring" />
              <div className="absolute left-[50%] top-[50%] z-[2] -translate-x-1/2 -translate-y-1/2 text-[9px] font-mono uppercase tracking-[0.35em] text-midnight-500">
                explore
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="portrait-shell"
              >
                <img src={profile.photo} alt={`${profile.name} portrait`} className="portrait-image" />
                <Star className="mini-star mini-star-a h-3 w-3" />
                <Star className="mini-star mini-star-b h-2.5 w-2.5" />
                <Star className="mini-star mini-star-c h-2 w-2" />
              </motion.div>
              {orbitCards.map((card, index) => (
                <OrbitObject key={card.id} {...card} index={index} />
              ))}
            </div>
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 hidden w-full max-w-[220px] xl:block"
          >
            <div className="glass-light rounded-[22px] p-5">
              <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-champagne-300">
                <span className="h-1.5 w-1.5 rounded-full bg-champagne-300 shadow-[0_0_12px_rgba(232,201,142,.9)]" />
                Currently
              </div>
              <p className="mt-5 font-display text-lg text-ivory">{profile.role.split(' · ')[0]}</p>
              <p className="mt-1 text-sm text-midnight-300">at Thiranex</p>
              <div className="mt-6 h-px bg-gradient-to-r from-violet2-400/50 to-transparent" />
              <p className="mt-5 font-mono text-[10px] leading-relaxed text-midnight-400">
                Building a sharper point of view through code, curiosity and collaboration.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-end gap-3 text-right">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-midnight-500">Pune, India</span>
              <span className="h-8 w-px bg-gradient-to-b from-transparent via-violet2-400/50 to-transparent" />
            </div>
          </motion.aside>
        </div>
      </motion.div>

      <a href="#about" className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-midnight-400 transition-colors hover:text-violet2-300" aria-label="Scroll to about">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll to explore</span>
        <span className="h-8 w-px bg-gradient-to-b from-violet2-400 via-teal2-400 to-transparent" />
      </a>
    </section>
  );
}
