import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Braces, Code2, GitBranch, Layers3, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillGroups } from '@/data/resume';

const iconByIndex: LucideIcon[] = [Code2, Braces, Layers3, GitBranch];
const visualClassByIndex = [
  'border-violet2-400/40 bg-violet2-400/10 text-violet2-300',
  'border-electric-400/40 bg-electric-400/10 text-electric-300',
  'border-teal2-400/40 bg-teal2-400/10 text-teal2-300',
  'border-plum-400/40 bg-plum-400/10 text-plum-300',
];

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGroup = skillGroups[activeIndex];
  const ActiveIcon = iconByIndex[activeIndex];

  return (
    <section id="skills" className="relative overflow-hidden py-28 sm:py-40">
      <div className="absolute right-[-12%] top-1/3 h-96 w-96 rounded-full bg-indigo2-500/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[92px_0.65fr_1.35fr] lg:gap-14">
          <div className="hidden lg:block">
            <span className="font-mono text-xs tracking-[0.35em] text-midnight-500">03</span>
            <span className="mt-5 block h-24 w-px bg-gradient-to-b from-indigo2-400/70 to-transparent" />
            <span className="mt-4 block [writing-mode:vertical-rl] font-mono text-[10px] uppercase tracking-[0.28em] text-electric-300">Tools for turning thought into form</span>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-teal2-400 lg:hidden">03 / Technical skills</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl lg:mt-0">A toolkit in <span className="text-gradient">motion</span>.</h2>
            <p className="mt-6 max-w-sm text-sm leading-[1.8] text-midnight-300">A living set of fundamentals, languages and habits I use to make each project clearer and more capable.</p>
            <div className="mt-10 space-y-2">
              {skillGroups.map((group, index) => {
                const Icon = iconByIndex[index];
                return (
                  <button key={group.label} onClick={() => setActiveIndex(index)} className={`group flex w-full items-center gap-4 border-b border-midnight-700/70 py-4 text-left transition-colors ${activeIndex === index ? 'text-ivory' : 'text-midnight-400 hover:text-midnight-100'}`}>
                    <span className={`font-mono text-[10px] ${activeIndex === index ? 'text-champagne-300' : 'text-midnight-500'}`}>0{index + 1}</span>
                    <span className={`grid h-9 w-9 place-items-center rounded-xl border transition-all ${activeIndex === index ? 'border-violet2-400/40 bg-violet2-400/10 text-violet2-200' : 'border-midnight-700 bg-midnight-800/40 text-midnight-400 group-hover:border-midnight-500'}`}><Icon className="h-4 w-4" /></span>
                    <span className="font-display text-base">{group.label}</span>
                    <span className={`ml-auto h-1.5 w-1.5 rounded-full transition-colors ${activeIndex === index ? 'bg-teal2-400 shadow-[0_0_10px_rgba(121,185,199,.8)]' : 'bg-midnight-600'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="relative min-h-[410px] overflow-hidden rounded-[32px] border border-midnight-700/80 bg-midnight-800/35 p-7 sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(180,154,229,.16),transparent_32%),radial-gradient(circle_at_20%_85%,rgba(121,185,199,.1),transparent_30%)]" />
            <div className="absolute right-8 top-8 font-mono text-[10px] uppercase tracking-[0.2em] text-midnight-500">Interactive index</div>
            <AnimatePresence mode="wait">
              <motion.div key={activeIndex} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} className="relative flex h-full min-h-[350px] flex-col justify-between">
                <div>
                  <div className={`grid h-16 w-16 place-items-center rounded-2xl border shadow-[0_0_32px_rgba(180,154,229,.12)] ${visualClassByIndex[activeIndex]}`}>
                    <ActiveIcon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-8 font-display text-3xl text-ivory sm:text-4xl">{activeGroup.label}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-midnight-300">{activeGroup.blurb}</p>
                </div>
                <div className="relative mt-10 flex flex-wrap gap-3">
                  {activeGroup.items.map((item, index) => (
                    <motion.span key={item} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.06 }} whileHover={{ y: -4, rotate: index % 2 ? 1 : -1 }} className="group flex items-center gap-2 rounded-full border border-midnight-600 bg-midnight-900/65 px-4 py-2.5 text-sm text-midnight-100 shadow-lg transition-colors hover:border-violet2-400/50 hover:text-ivory">
                      <Sparkles className="h-3 w-3 text-champagne-300 transition-transform group-hover:rotate-45" />
                      {item}
                    </motion.span>
                  ))}
                </div>
                <div className="pointer-events-none absolute bottom-5 right-2 hidden h-36 w-36 rounded-full border border-violet2-400/15 sm:block"><div className="absolute inset-5 rounded-full border border-teal2-400/15" /><div className="absolute -right-1 top-1/2 h-2 w-2 rounded-full bg-champagne-300 shadow-[0_0_14px_rgba(232,201,142,.9)]" /></div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
