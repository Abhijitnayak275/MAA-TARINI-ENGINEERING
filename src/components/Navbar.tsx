import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="site-container flex h-full items-center justify-between">
        <a href="#home" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-12 w-12 items-center justify-center bg-[#101c32] text-xl font-extrabold text-white">MT</span>
          <span>
            <strong className="block text-base font-extrabold leading-tight text-[#101c32]">MAA TARINI</strong>
            <small className="mt-1 block text-[9px] font-bold tracking-[1.5px] text-slate-500 sm:text-[10px]">ENGINEERING & CONSTRUCTION</small>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map(link => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-orange-500">{link.name}</a>
          ))}
        </div>

        <a href="#contact" className="hidden items-center gap-2 bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#101c32] lg:flex">
          Get a Quote <ArrowUpRight size={17} />
        </a>

        <button className="flex h-11 w-11 items-center justify-center text-[#101c32] lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="absolute left-0 top-full w-full border-t border-slate-200 bg-white shadow-xl lg:hidden">
          <div className="site-container py-4">
            {links.map(link => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block border-b border-slate-100 py-4 text-sm font-bold text-[#101c32]">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-4 flex items-center justify-center gap-2 bg-orange-500 p-4 font-bold text-white">
              Get a Quote <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
