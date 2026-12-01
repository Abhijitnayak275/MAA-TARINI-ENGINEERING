import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ShieldCheck, HardHat, Building2 } from 'lucide-react'

export default function Home() {
  return (
    <section id="home" className="relative flex min-h-[760px] items-center overflow-hidden bg-[#101c32] pt-20">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=85&w=2000&auto=format&fit=crop')" }} />
      <div className="absolute inset-0 bg-[#101c32]/85" />
      <div className="site-container relative z-10 py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="mb-7 inline-flex items-center gap-3 border border-white/20 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-white/80">Engineering Excellence & Innovation</span>
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[64px]">
              Building Strong.<br /><span className="text-orange-500">Building Better.</span><br />Building Future.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Delivering reliable engineering, fabrication and construction solutions with a commitment to quality, precision and excellence.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#services" className="inline-flex items-center gap-3 bg-orange-500 px-6 py-4 font-bold text-white transition hover:bg-white hover:text-[#101c32]">Explore Our Services <ArrowRight size={19} /></a>
              <a href="#contact" className="inline-flex items-center gap-3 border border-white/40 px-6 py-4 font-bold text-white transition hover:bg-white hover:text-[#101c32]">Contact Us <ArrowUpRight size={19} /></a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              <div className="flex items-center gap-3 text-sm font-semibold text-white"><ShieldCheck className="text-orange-500" size={25} /> Quality Focused</div>
              <div className="flex items-center gap-3 text-sm font-semibold text-white"><HardHat className="text-orange-500" size={25} /> Professional Team</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }} className="relative mx-auto hidden w-full max-w-[500px] lg:block">
            <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=85&w=1000&auto=format&fit=crop" alt="Engineering and industrial work" className="h-[470px] w-full border-[10px] border-white/10 object-cover" />
            <div className="absolute -bottom-7 -left-7 max-w-[260px] bg-orange-500 p-6 text-white shadow-2xl">
              <Building2 size={32} className="mb-4" />
              <h2 className="text-xl font-bold">Engineering & Construction</h2>
              <p className="mt-2 text-sm leading-6 text-white/80">Reliable solutions built around your requirements.</p>
            </div>
            <div className="absolute -right-4 -top-4 -z-10 h-28 w-28 border-4 border-orange-500" />
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-full bg-orange-500" />
    </section>
  )
}
