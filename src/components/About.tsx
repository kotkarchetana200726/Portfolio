import { motion } from 'motion/react';
import { ArrowUpRight, GraduationCap, Heart, Sparkles } from 'lucide-react';
import { education, interests, profile } from '@/data/resume';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28 sm:py-40">
      <div className="section-rule absolute left-0 right-0 top-0 h-px" />
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[92px_minmax(0,1fr)_minmax(360px,0.84fr)] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="hidden lg:block"
          >
            <span className="font-mono text-xs tracking-[0.35em] text-midnight-500">01</span>
            <span className="mt-5 block h-24 w-px bg-gradient-to-b from-violet2-400/70 to-transparent" />
            <span className="mt-4 block [writing-mode:vertical-rl] font-mono text-[10px] uppercase tracking-[0.28em] text-teal2-400">
              The person behind the projects
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-teal2-400 lg:hidden">01 / About me</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl lg:mt-0">
              Good software starts with a question — and a <span className="text-gradient-warm">curious mind</span>.
            </h2>
            <div className="mt-8 max-w-xl space-y-5 text-[15px] leading-[1.85] text-midnight-300">
              <p>
                I&apos;m {profile.name}, a second-year {education.degree} student at {education.school}. My work sits between intelligent systems and the web: I enjoy understanding the problem first, then shaping the right solution.
              </p>
              <p>
                Beyond the classroom, I lead technical teams, contribute to open source, and keep sharpening the fundamentals that make ideas durable — data structures, object-oriented thinking and thoughtful interfaces.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-champagne-300">
              <Heart className="h-3.5 w-3.5" />
              What I&apos;m drawn to right now
            </div>
            <div className="mt-4 flex max-w-xl flex-wrap gap-x-2 gap-y-2.5">
              {interests.map((interest) => (
                <span key={interest} className="rounded-full border border-midnight-600/70 bg-midnight-800/40 px-4 py-2 text-sm text-midnight-100 transition-colors hover:border-plum-400/60 hover:text-ivory">
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="relative self-center"
          >
            <div className="absolute -inset-8 rounded-[40px] bg-indigo2-500/10 blur-3xl" />
            <div className="glass-light relative overflow-hidden rounded-[30px] p-7 sm:p-9">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-plum-500/15 blur-3xl" />
              <div className="relative flex items-start justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-violet2-400/25 bg-violet2-400/10">
                    <GraduationCap className="h-6 w-6 text-violet2-300" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal2-400">Currently studying</p>
                    <h3 className="mt-1 font-display text-lg text-ivory">{education.short}</h3>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-midnight-500" />
              </div>
              <p className="relative mt-8 max-w-sm font-display text-2xl leading-snug text-midnight-100">
                {education.degree}
              </p>
              <div className="relative mt-9 grid grid-cols-2 gap-3 border-t border-midnight-600/60 pt-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-midnight-400">Year</p>
                  <p className="mt-2 text-sm text-ivory">{education.year}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-midnight-400">Academic mark</p>
                  <p className="mt-1 font-display text-3xl text-gradient-warm">9.91</p>
                </div>
              </div>
              <div className="relative mt-7 flex items-center gap-2 text-xs text-midnight-300">
                <Sparkles className="h-3.5 w-3.5 text-champagne-300" />
                {education.detail}
              </div>
            </div>
            <span className="absolute -bottom-4 -right-3 rounded-full border border-champagne-300/25 bg-midnight-900 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-champagne-300 shadow-xl">
              Pune · India
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
