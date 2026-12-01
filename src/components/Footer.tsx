import { ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0b1425] text-white">
      <div className="site-container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center bg-orange-500 text-xl font-extrabold">MT</span>
            <span>
              <strong className="block font-extrabold">MAA TARINI</strong>
              <small className="text-[9px] tracking-[1.5px] text-slate-400">ENGINEERING & CONSTRUCTION</small>
            </span>
          </a>
          <p className="mt-5 text-sm leading-7 text-slate-400">
            Engineering, fabrication and construction solutions shaped around your project requirements.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            {['Home', 'About Us', 'Services', 'Projects', 'Contact'].map((item, i) => (
              <a key={item} href={['#home', '#about', '#services', '#projects', '#contact'][i]} className="transition hover:text-orange-500">{item}</a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">Our Services</h3>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <span>Industrial Fabrication</span>
            <span>Civil Construction</span>
            <span>Structural Fabrication</span>
            <span>Engineering Works</span>
            <span>Project Execution</span>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">Contact Information</h3>
          <div className="space-y-4 text-sm text-slate-400">
            <p className="flex gap-3"><MapPin className="shrink-0 text-orange-500" size={18} /> Add company address here</p>
            <p className="flex gap-3"><Phone className="shrink-0 text-orange-500" size={18} /> Add phone number here</p>
            <p className="flex gap-3"><Mail className="shrink-0 text-orange-500" size={18} /> Add official email here</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="site-container flex flex-col justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Maa Tarini Engineering & Construction. All rights reserved.</p>
          <a href="#home" className="inline-flex items-center gap-1 transition hover:text-orange-500">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
