import { MessageCircle } from 'lucide-react';
import { CLUB_INFO } from '../data/gymData';

export default function FloatingWhatsApp() {
  const url = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello ForgeHouse Athletic Club! I would like to know more about memberships and trial passes.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ForgeHouse on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-[#052E16] font-bold text-sm shadow-[0_10px_30px_rgba(37,211,102,0.35)] hover:scale-105 active:scale-95 transition-transform"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
