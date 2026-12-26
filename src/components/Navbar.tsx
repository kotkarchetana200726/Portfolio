import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { navLinks, profile } from '@/data/resume';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 260], [0, 1]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.nav style={{ opacity }} className="fixed left-1/2 top-5 z-50 hidden -translate-x-1/2 md:block">
        <div className="glass flex items-center gap-1 rounded-full px-2 py-1.5 shadow-[0_12px_42px_rgba(8,8,17,.55)]">
          <a href="#top" className="mr-1 rounded-full px-3 py-1.5 font-display text-sm text-ivory">CK<span className="text-violet2-300">.</span></a>
          {navLinks.map((link) => <a key={link.id} href={`#${link.id}`} className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${active === link.id ? 'bg-violet2-400/15 text-violet2-200' : 'text-midnight-300 hover:bg-midnight-700/60 hover:text-ivory'}`}>{link.label}</a>)}
        </div>
      </motion.nav>

      <div className="fixed inset-x-0 top-0 z-50 md:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-lg text-ivory">CK<span className="text-violet2-300">.</span></a>
          <button onClick={() => setOpen((value) => !value)} className="glass rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory" aria-label="Toggle navigation" aria-expanded={open}>{open ? 'Close' : 'Menu'}</button>
        </div>
        <AnimatePresence>
          {open && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass mx-4 flex flex-col gap-1 rounded-2xl p-3 shadow-2xl">
            {navLinks.map((link) => <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className={`rounded-xl px-4 py-3 text-sm transition-colors ${active === link.id ? 'bg-violet2-400/15 text-violet2-200' : 'text-midnight-200 hover:bg-midnight-700/60 hover:text-ivory'}`}>{link.label}</a>)}
            <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className="mt-1 rounded-xl bg-ivory px-4 py-3 text-center text-sm font-medium text-midnight-950">Say hello</a>
          </motion.div>}
        </AnimatePresence>
      </div>
    </>
  );
}
