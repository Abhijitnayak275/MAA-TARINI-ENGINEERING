import { MessageCircle } from 'lucide-react'

// Replace this placeholder with the company's WhatsApp number,
// including country code and digits only. Example: 919876543210.
const WHATSAPP_NUMBER = '91XXXXXXXXXX'

export default function WhatsAppButton() {
  const message = encodeURIComponent('Hello, I would like to enquire about your engineering and construction services.')
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
    >
      <MessageCircle size={27} />
    </a>
  )
}
