import { motion } from 'framer-motion'
import { ArrowUpRight, Target, Eye, Award, CheckCircle2 } from 'lucide-react'

const points = ['Quality-focused workmanship', 'Professional project execution', 'Reliable engineering solutions']

export default function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-28">
      <div className="site-container grid items-center gap-16 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .7 }} className="relative mx-auto w-full max-w-[560px] pb-10 pr-5">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=85&w=1000&auto=format&fit=crop" alt="Engineering and construction work" className="h-[420px] w-full object-cover md:h-[510px]" />
          <div className="absolute -bottom-1 right-0 max-w-[225px] bg-orange-500 p-6 text-white shadow-xl">
            <Award size={32} />
            <h3 className="mt-3 text-xl font-extrabold">Quality First</h3>
            <p className="mt-2 text-sm leading-6 text-white/85">Committed to precision, quality and reliable execution.</p>
          </div>
          <div className="absolute -left-3 -top-3 -z-10 h-24 w-24 border-4 border-orange-500" />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
          <span className="text-xs font-extrabold uppercase tracking-[3px] text-orange-500">About Our Company</span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#101c32] md:text-5xl">Engineering Solutions <span className="text-orange-500">Built on Trust.</span></h2>
          <p className="mt-7 leading-8 text-slate-500">Maa Tarini Engineering & Construction is focused on delivering dependable engineering, fabrication and construction solutions. We aim to combine practical expertise, quality workmanship and professional execution to meet our clients' requirements.</p>
          <p className="mt-4 leading-8 text-slate-500">Our approach is built around understanding project requirements, maintaining quality standards and delivering solutions with attention to every detail.</p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="flex gap-3"><Target className="shrink-0 text-orange-500" size={29} /><div><h3 className="font-bold text-[#101c32]">Our Mission</h3><p className="mt-2 text-sm leading-6 text-slate-500">Deliver quality solutions with reliability and precision.</p></div></div>
            <div className="flex gap-3"><Eye className="shrink-0 text-orange-500" size={29} /><div><h3 className="font-bold text-[#101c32]">Our Vision</h3><p className="mt-2 text-sm leading-6 text-slate-500">Build lasting relationships through excellence.</p></div></div>
          </div>

          <div className="mt-8 space-y-3 border-t border-slate-200 pt-6">
            {points.map(point => <div key={point} className="flex items-center gap-3 text-sm font-semibold text-slate-700"><CheckCircle2 size={19} className="text-orange-500" />{point}</div>)}
          </div>
          <a href="#contact" className="mt-8 inline-flex items-center gap-3 bg-[#101c32] px-7 py-4 font-bold text-white transition hover:bg-orange-500">Work With Us <ArrowUpRight size={19} /></a>
        </motion.div>
      </div>
    </section>
  )
}
