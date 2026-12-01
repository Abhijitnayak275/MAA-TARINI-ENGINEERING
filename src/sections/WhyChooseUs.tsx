import { motion } from 'framer-motion'
import { ShieldCheck, Clock, Award, Users, CheckCircle2, Settings } from 'lucide-react'

const features = [
  { icon: ShieldCheck, title: 'Quality Commitment', description: 'We focus on maintaining quality standards and delivering dependable workmanship.' },
  { icon: Clock, title: 'Timely Execution', description: 'Organized planning and coordination to keep projects moving efficiently.' },
  { icon: Award, title: 'Professional Approach', description: 'A commitment to professional service and attention to every project detail.' },
  { icon: Users, title: 'Client Satisfaction', description: 'We prioritize understanding client requirements and building lasting relationships.' },
  { icon: Settings, title: 'Technical Expertise', description: 'Practical engineering solutions designed around project requirements.' },
  { icon: CheckCircle2, title: 'Reliable Solutions', description: 'Dependable engineering and construction support for different project needs.' },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-[#101c32] py-24 md:py-28">
      <div className="site-container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[3px] text-orange-500">Why Choose Us</span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">The Right Partner for <span className="text-orange-500">Your Projects.</span></h2>
          <p className="mt-6 leading-8 text-slate-400">We believe in quality workmanship, professional execution and building strong relationships with our clients.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article key={item.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: index * .07 }} className="border border-white/10 p-7 transition duration-300 hover:border-orange-500/50 hover:bg-white/[.04] md:p-8">
                <div className="flex h-14 w-14 items-center justify-center bg-orange-500/10"><Icon size={27} className="text-orange-500" /></div>
                <h3 className="mt-7 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
