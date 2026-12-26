import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Sparkles, X } from 'lucide-react';
import { projects, type Project } from '@/data/resume';

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-center justify-center bg-midnight-950/85 p-5 backdrop-blur-md" onClick={onClose}>
      <motion.div initial={{ opacity: 0, y: 22, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 22, scale: 0.95 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => event.stopPropagation()} className="glass-light relative w-full max-w-xl overflow-hidden rounded-[30px] p-8 sm:p-10">
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-plum-500/20 blur-3xl" />
        <button onClick={onClose} aria-label="Close project preview" className="absolute right-5 top-5 rounded-full border border-midnight-600 p-2 text-midnight-300 transition-colors hover:border-violet2-400/50 hover:text-ivory">
          <X className="h-4 w-4" />
        </button>
        <div className="relative">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-violet2-400/30 bg-violet2-400/10">
            <FolderGit2 className="h-6 w-6 text-violet2-300" />
          </span>
          <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.25em] text-teal2-400">Project preview</p>
          <h3 className="mt-3 font-display text-3xl text-ivory">{project.name}</h3>
          <p className="mt-4 max-w-lg leading-relaxed text-midnight-200">{project.description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {project.tags.map((tag) => <span key={tag} className="rounded-full border border-midnight-600 bg-midnight-800/60 px-3 py-1.5 font-mono text-xs text-teal2-300">{tag}</span>)}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectVisual({ index, name }: { index: number; name: string }) {
  return (
    <div className={`project-visual ${index % 2 === 1 ? 'bg-[linear-gradient(135deg,#24203b,#171a2b_72%)]' : ''}`}>
      <div className="absolute left-7 top-7 z-10 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-midnight-300">
        <span className="h-1.5 w-1.5 rounded-full bg-champagne-300 shadow-[0_0_10px_rgba(232,201,142,.7)]" />
        Selected build / {String(index + 1).padStart(2, '0')}
      </div>
      <div className="project-window" />
      <div className="absolute bottom-7 left-7 z-10 max-w-[210px] font-display text-2xl text-ivory/90">{name}</div>
      <div className="absolute bottom-8 right-8 z-10 grid h-10 w-10 place-items-center rounded-full border border-violet2-400/30 bg-violet2-400/10 text-violet2-200">
        <ArrowUpRight className="h-4 w-4" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[92px_1fr_auto] lg:gap-14">
          <div className="hidden lg:block">
            <span className="font-mono text-xs tracking-[0.35em] text-midnight-500">02</span>
            <span className="mt-5 block h-24 w-px bg-gradient-to-b from-teal2-400/70 to-transparent" />
            <span className="mt-4 block [writing-mode:vertical-rl] font-mono text-[10px] uppercase tracking-[0.28em] text-violet2-300">A small archive of ideas</span>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-teal2-400 lg:hidden">02 / Selected projects</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl lg:mt-0">Ideas that became <span className="text-gradient">working software</span>.</h2>
          </div>
          <p className="max-w-xs self-end text-sm leading-relaxed text-midnight-400 lg:pb-1">A collection of explorations across intelligent systems, interfaces and everyday tools.</p>
        </div>

        <div className="mt-16 space-y-8 sm:mt-20">
          {featured.map((project, index) => (
            <motion.button key={project.name} onClick={() => setSelected(project)} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: 0.7 }} whileHover={{ y: -5 }} className={`group grid w-full gap-6 text-left lg:grid-cols-12 lg:items-center ${index % 2 === 1 ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}`}>
              <div className="lg:col-span-7"><ProjectVisual index={index} name={project.name} /></div>
              <div className="lg:col-span-5 lg:px-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-plum-300">{project.tags.join(' · ')}</span>
                  <ArrowUpRight className="h-5 w-5 text-midnight-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-champagne-300" />
                </div>
                <h3 className="mt-4 font-display text-3xl text-ivory sm:text-4xl">{project.name}</h3>
                <p className="mt-4 max-w-md text-sm leading-[1.8] text-midnight-300">{project.description}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-teal2-300">Open preview <Sparkles className="h-3.5 w-3.5" /></span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-24 border-t border-midnight-700/70 pt-8 sm:mt-32">
          <div className="flex items-end justify-between gap-6">
            <div><p className="font-mono text-xs uppercase tracking-[0.3em] text-midnight-400">The rest of the archive</p><p className="mt-2 font-display text-2xl text-ivory">More things I&apos;ve made.</p></div>
            <span className="font-mono text-xs text-midnight-500">04 / 08</span>
          </div>
          <div className="mt-8 divide-y divide-midnight-700/70 border-y border-midnight-700/70">
            {rest.map((project, index) => (
              <motion.button key={project.name} onClick={() => setSelected(project)} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="group flex w-full items-center justify-between gap-5 py-5 text-left transition-colors hover:bg-midnight-800/35 sm:py-6">
                <span className="flex min-w-0 items-center gap-5"><span className="font-mono text-xs text-midnight-500">0{index + 5}</span><span className="font-display text-lg text-ivory transition-colors group-hover:text-violet2-300">{project.name}</span></span>
                <span className="hidden text-right text-xs text-midnight-400 sm:block">{project.tags.join('  /  ')}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-midnight-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal2-300" />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
