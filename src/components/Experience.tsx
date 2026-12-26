import { motion } from 'motion/react';
import { Award, BadgeCheck, Building2, Crown, Loader, Sparkles } from 'lucide-react';
import { achievements, certifications, experience, leadership } from '@/data/resume';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-40">
      <div className="section-rule absolute left-0 right-0 top-0 h-px" />
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[92px_1.05fr_0.95fr] lg:gap-14">
          <div className="hidden lg:block">
            <span className="font-mono text-xs tracking-[0.35em] text-midnight-500">04</span>
            <span className="mt-5 block h-24 w-px bg-gradient-to-b from-plum-400/70 to-transparent" />
            <span className="mt-4 block [writing-mode:vertical-rl] font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-300">The chapters so far</span>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-teal2-400 lg:hidden">04 / Experience</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl lg:mt-0">Work, leadership and the <span className="text-gradient">long game</span>.</h2>
            <div className="relative mt-14 border-l border-midnight-600 pl-8 sm:pl-10">
              <div className="absolute bottom-0 left-[-1px] top-0 w-px bg-gradient-to-b from-violet2-400 via-teal2-400/50 to-transparent" />
              <TimelineItem number="01" icon={Building2} title={experience.title} subtitle={experience.company} detail={experience.points.join(' ')} active />
              {leadership.map((role, index) => <TimelineItem key={role.role} number={`0${index + 2}`} icon={Crown} title={role.role} subtitle={role.org} detail={role.detail} />)}
            </div>
          </div>

          <div className="space-y-8 lg:pt-28">
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: 0.7 }} className="relative overflow-hidden rounded-[30px] border border-champagne-300/20 bg-gradient-to-br from-champagne-300/10 via-midnight-800/55 to-plum-500/10 p-8 sm:p-10">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-champagne-300/10 blur-3xl" />
              <div className="relative flex items-start justify-between gap-6">
                <div><p className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne-300">Academic highlight</p><p className="mt-7 font-display text-7xl leading-none text-gradient-warm">9.91</p><p className="mt-3 max-w-[170px] text-sm leading-relaxed text-midnight-300">CGPA that reflects consistency, curiosity and care.</p></div>
                <Sparkles className="h-6 w-6 text-champagne-300" />
              </div>
            </motion.div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-teal2-400">Recognition notes</p>
              <div className="mt-5 space-y-1">
                {achievements.slice(1).map((item, index) => (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="group border-b border-midnight-700/70 py-5">
                    <div className="flex items-start gap-4"><span className="font-mono text-[10px] text-midnight-500">0{index + 2}</span><div><h3 className="flex items-center gap-2 font-display text-lg text-ivory transition-colors group-hover:text-violet2-300"><Award className="h-4 w-4 text-violet2-300" />{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-midnight-400">{item.detail}</p></div></div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-teal2-400">Credentials in progress</p>
              <div className="mt-4 divide-y divide-midnight-700/70 border-y border-midnight-700/70">
                {certifications.map((cert) => <div key={cert.name} className="flex items-center justify-between gap-4 py-4"><div className="flex items-center gap-3"><BadgeCheck className="h-4 w-4 shrink-0 text-violet2-300" /><div><p className="text-sm text-ivory">{cert.name}</p><p className="text-xs text-midnight-500">{cert.issuer}</p></div></div><span className="whitespace-nowrap text-[10px] text-midnight-400">{cert.status === 'In Progress' && <Loader className="mr-1 inline h-3 w-3 animate-spin" />}{cert.status}</span></div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ number, icon: Icon, title, subtitle, detail, active = false }: { number: string; icon: typeof Building2; title: string; subtitle: string; detail: string; active?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.65 }} className="relative pb-10 last:pb-0">
      <span className={`absolute -left-[42px] top-0 grid h-7 w-7 place-items-center rounded-full border bg-midnight-900 sm:-left-[50px] ${active ? 'border-violet2-400/70 text-violet2-300 shadow-[0_0_20px_rgba(180,154,229,.25)]' : 'border-midnight-500 text-midnight-400'}`}><Icon className="h-3.5 w-3.5" /></span>
      <div className="flex items-center gap-3"><span className="font-mono text-[10px] text-midnight-500">{number}</span>{active && <span className="flex items-center gap-1.5 rounded-full bg-teal2-400/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-teal2-300"><span className="h-1.5 w-1.5 rounded-full bg-teal2-300" /> Current</span>}</div>
      <h3 className="mt-3 font-display text-2xl text-ivory">{title}</h3>
      <p className="mt-1 text-sm text-teal2-300">{subtitle}</p>
      <p className="mt-4 max-w-xl text-sm leading-[1.8] text-midnight-300">{detail}</p>
    </motion.div>
  );
}
