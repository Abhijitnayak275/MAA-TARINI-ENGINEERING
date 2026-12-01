import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  { title: 'Industrial Engineering', category: 'Engineering', image: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?q=85&w=1000&auto=format&fit=crop' },
  { title: 'Structural Fabrication', category: 'Fabrication', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=85&w=1000&auto=format&fit=crop' },
  { title: 'Construction Works', category: 'Construction', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=85&w=1000&auto=format&fit=crop' },
]

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-24 md:py-28">
      <div className="site-container">
        <div className="mb-14 grid items-end gap-7 lg:grid-cols-2">
          <div>
            <div className="mb-5 flex items-center gap-3"><span className="h-[3px] w-10 bg-orange-500" /><span className="text-xs font-extrabold uppercase tracking-[3px] text-orange-500">Our Portfolio</span></div>
            <h2 className="text-4xl font-extrabold leading-tight text-[#101c32] md:text-5xl">Our Recent <span className="text-orange-500">Work.</span></h2>
          </div>
          <p className="max-w-xl leading-8 text-slate-500">Explore our engineering, fabrication and construction capabilities. Each project should reflect a commitment to quality and dependable execution.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: index * .08 }} className="group overflow-hidden border border-slate-200 bg-white">
              <div className="relative h-[270px] overflow-hidden bg-slate-100">
                <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101c32]/70 to-transparent" />
                <span className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[2px] text-white">{project.category}</span>
              </div>
              <div className="flex items-center justify-between gap-4 p-6">
                <h3 className="text-xl font-extrabold text-[#101c32]">{project.title}</h3>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-orange-500 text-white transition group-hover:bg-[#101c32]"><ArrowUpRight size={19} /></span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-slate-200 bg-[#f5f7fa] p-8 md:flex-row md:items-center md:p-10">
          <div><h3 className="text-2xl font-extrabold text-[#101c32] md:text-3xl">Have a Project in Mind?</h3><p className="mt-3 text-slate-500">Talk to us about your next project.</p></div>
          <a href="#contact" className="inline-flex items-center gap-3 bg-[#101c32] px-7 py-4 font-bold text-white transition hover:bg-orange-500">Discuss Your Project <ArrowUpRight size={19} /></a>
        </div>
      </div>
    </section>
  )
}
