import { motion } from 'framer-motion'
import { Factory, HardHat, Building2, Wrench, Settings, Ruler, ArrowUpRight } from 'lucide-react'

const services = [
  { number: '01', icon: Factory, title: 'Industrial Fabrication', description: 'Fabrication solutions designed for industrial requirements, with attention to quality and precision.' },
  { number: '02', icon: Building2, title: 'Civil Construction', description: 'Construction services focused on structural quality, reliable execution and project requirements.' },
  { number: '03', icon: Wrench, title: 'Structural Fabrication', description: 'Structural fabrication solutions for industrial and commercial applications.' },
  { number: '04', icon: Settings, title: 'Engineering Works', description: 'Practical engineering solutions supported by technical planning and professional workmanship.' },
  { number: '05', icon: HardHat, title: 'Project Execution', description: 'Organized project execution with attention to quality, coordination and timely delivery.' },
  { number: '06', icon: Ruler, title: 'Technical Support', description: 'Project planning and technical assistance based on individual project requirements.' },
]

export default function Services() {
  return (
    <section id="services" className="overflow-hidden bg-[#f5f7fa] py-24 md:py-28">
      <div className="site-container">
        <div className="mb-14 grid items-end gap-7 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-3"><span className="h-[3px] w-10 bg-orange-500" /><span className="text-xs font-extrabold uppercase tracking-[3px] text-orange-500">What We Do</span></div>
            <h2 className="text-4xl font-extrabold leading-tight text-[#101c32] md:text-5xl lg:text-[58px]">Our Engineering<br /><span className="text-orange-500">Services.</span></h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-slate-500 md:text-lg">We focus on delivering practical engineering, fabrication and construction solutions designed around project requirements.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article key={service.number} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .07 }} className="group relative flex min-h-[290px] flex-col border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-orange-300 hover:shadow-xl hover:shadow-slate-900/10 md:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center bg-orange-50 transition group-hover:bg-orange-500"><Icon size={27} className="text-orange-500 transition group-hover:text-white" /></div>
                  <span className="text-4xl font-extrabold text-slate-100 transition group-hover:text-orange-100">{service.number}</span>
                </div>
                <div className="mt-8 flex-1">
                  <h3 className="text-xl font-extrabold text-[#101c32]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{service.description}</p>
                </div>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#101c32] transition hover:text-orange-500">Enquire Now <ArrowUpRight size={17} /></a>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />
              </motion.article>
            )
          })}
        </div>

        <div className="relative mt-16 flex flex-col items-start justify-between gap-7 overflow-hidden bg-[#101c32] px-8 py-10 md:px-12 md:py-12 lg:flex-row lg:items-center">
          <div className="absolute -right-16 -top-28 h-64 w-64 rounded-full border border-white/10" />
          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-[3px] text-orange-500">Let's Build Together</span>
            <h3 className="mt-4 text-2xl font-extrabold text-white md:text-4xl">Have a Project in Mind?</h3>
            <p className="mt-4 max-w-xl leading-7 text-slate-400">Tell us about your requirements. Let's discuss your next engineering and construction project.</p>
          </div>
          <a href="#contact" className="relative z-10 inline-flex shrink-0 items-center gap-3 bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#101c32]">Discuss Your Project <ArrowUpRight size={19} /></a>
        </div>
      </div>
    </section>
  )
}
