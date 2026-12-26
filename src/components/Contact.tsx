import { motion } from 'motion/react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/resume';

const links = [
  { label: 'LinkedIn', href: profile.linkedin, detail: 'Professional profile', icon: Linkedin },
  { label: 'GitHub', href: profile.github, detail: 'Code & projects', icon: Github },
  { label: 'Email', href: `mailto:${profile.email}`, detail: profile.email, icon: Mail },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-40">
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(102,123,213,.18),transparent_68%)]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[92px_1fr] lg:gap-14">
          <div className="hidden lg:block"><span className="font-mono text-xs tracking-[0.35em] text-midnight-500">05</span><span className="mt-5 block h-24 w-px bg-gradient-to-b from-champagne-300/70 to-transparent" /><span className="mt-4 block [writing-mode:vertical-rl] font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-300">A door left open</span></div>
          <div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.75 }} className="grid gap-10 lg:grid-cols-[1fr_260px] lg:items-end">
              <div><p className="font-mono text-xs uppercase tracking-[0.3em] text-teal2-400 lg:hidden">05 / Contact</p><h2 className="mt-4 max-w-3xl font-display text-5xl font-medium leading-[0.98] text-ivory sm:text-7xl lg:mt-0">Let&apos;s make the next idea <span className="text-gradient">real</span>.</h2><p className="mt-8 max-w-lg text-base leading-[1.8] text-midnight-300">Open to internships, collaborations and interesting problems. If there&apos;s something worth building, I&apos;d love to hear about it.</p></div>
              <div className="border-l border-midnight-600 pl-5 text-sm text-midnight-400"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne-300">Reach out</p><p className="mt-4 leading-relaxed">The fastest way to reach me is email — or find me where I share the work in progress.</p><p className="mt-5 flex items-center gap-2 text-xs text-midnight-300"><MapPin className="h-3.5 w-3.5 text-teal2-300" />{profile.location}</p></div>
            </motion.div>

            <div className="mt-16 grid gap-3 border-y border-midnight-700/70 py-3 sm:grid-cols-3">
              {links.map((link, index) => {
                const Icon = link.icon;
                return <motion.a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="group flex items-center justify-between gap-4 rounded-2xl px-4 py-5 transition-colors hover:bg-midnight-800/60"><span className="flex items-center gap-4"><span className="grid h-10 w-10 place-items-center rounded-xl border border-midnight-600 bg-midnight-800/60 text-violet2-300 transition-colors group-hover:border-violet2-400/50"><Icon className="h-4 w-4" /></span><span><span className="block font-display text-lg text-ivory">{link.label}</span><span className="mt-1 block max-w-[150px] truncate text-xs text-midnight-500">{link.detail}</span></span></span><ArrowUpRight className="h-4 w-4 text-midnight-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-champagne-300" /></motion.a>;
              })}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-midnight-950 transition-all hover:bg-champagne-200 hover:shadow-[0_0_35px_rgba(232,201,142,.22)]"><Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />Request my resume</a><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-midnight-500">Designed & built with care / CK</span></div>

            <div className="mt-28 flex flex-col items-start justify-between gap-5 border-t border-midnight-700/70 pt-7 sm:flex-row sm:items-center"><span className="font-display text-lg text-ivory">Chetana<span className="text-violet2-300">.</span></span><span className="text-xs text-midnight-500">© {new Date().getFullYear()} {profile.name}</span><a href="#top" className="font-mono text-[10px] uppercase tracking-[0.2em] text-midnight-400 transition-colors hover:text-ivory">Back to top ↑</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
