import { useState } from 'react'
import { MapPin, Mail, Phone, Send, MessageSquare } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const phone = String(data.get('phone') || '')
    const service = String(data.get('service') || '')
    const message = String(data.get('message') || '')
    const subject = encodeURIComponent(`Website enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message}`)
    // Replace with the company's real email address.
    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-[#f5f7fa] py-24 md:py-28">
      <div className="site-container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[3px] text-orange-500">Get In Touch</span>
          <h2 className="mt-5 text-3xl font-extrabold text-[#101c32] md:text-5xl">Let's Discuss Your <span className="text-orange-500">Project.</span></h2>
          <p className="mt-5 leading-8 text-slate-500">Contact our team to discuss your engineering, fabrication or construction requirements.</p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[.85fr_1.35fr]">
          <aside className="bg-[#101c32] p-8 text-white md:p-10">
            <div className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center bg-orange-500"><MessageSquare size={22} /></span><h3 className="text-2xl font-extrabold">Contact Information</h3></div>
            <p className="mt-6 leading-7 text-slate-300">We'd be happy to hear about your project. Reach out using the details below.</p>
            <div className="mt-8 space-y-6">
              <div className="flex gap-4 border-b border-white/10 pb-5"><MapPin className="shrink-0 text-orange-500" /><div><h4 className="font-bold">Address</h4><p className="mt-1 text-sm text-slate-300">Add company address here</p></div></div>
              <div className="flex gap-4 border-b border-white/10 pb-5"><Phone className="shrink-0 text-orange-500" /><div><h4 className="font-bold">Phone</h4><p className="mt-1 text-sm text-slate-300">Add company phone number</p></div></div>
              <div className="flex gap-4"><Mail className="shrink-0 text-orange-500" /><div><h4 className="font-bold">Email</h4><p className="mt-1 break-all text-sm text-slate-300">Add official email address</p></div></div>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <h3 className="text-2xl font-extrabold text-[#101c32]">Send an Enquiry</h3>
            <p className="mt-2 text-sm leading-7 text-slate-500">Fill in the form and we'll get back to you.</p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="form-group">Full Name<input name="name" required placeholder="Your name" /></label>
              <label className="form-group">Email Address<input name="email" type="email" required placeholder="you@example.com" /></label>
              <label className="form-group">Phone Number<input name="phone" type="tel" placeholder="Your phone number" /></label>
              <label className="form-group">Service Required<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Industrial Fabrication</option><option>Civil Construction</option><option>Structural Fabrication</option><option>Engineering Works</option><option>Project Execution</option><option>Technical Support</option><option>Other</option></select></label>
            </div>
            <label className="form-group mt-5">Project Details<textarea name="message" required rows={5} placeholder="Tell us about your project..." /></label>
            <button type="submit" className="mt-6 inline-flex min-h-12 items-center gap-3 bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-[#101c32]">Send Enquiry <Send size={17} /></button>
            {submitted && <p className="mt-3 text-sm text-slate-500">Your email app should open with the enquiry details. Please send the email to complete your enquiry.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
