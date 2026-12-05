import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';
import { CLUB_INFO } from '../data/gymData';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hi ForgeHouse team, I would like to enquire about gym membership and a trial pass.'
  )}`;

  return (
    <footer className="bg-[#090B0E]/82 backdrop-blur-md border-t border-white/15 text-[#9CA3AF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E5FF3B] text-[#0A0B0D] flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
                  <path d="M6 6H26V11H12V14.5H23V19.5H12V26H6V6Z" fill="currentColor" />
                  <path d="M19 21H26V26H19V21Z" fill="#FF5A2C" />
                </svg>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-wider text-white leading-none">
                  {CLUB_INFO.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF] mt-1">
                  Athletic Club
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#9CA3AF] max-w-sm">
              {CLUB_INFO.subTagline}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366]/15 text-[#4ADE80] border border-[#25D366]/30 text-sm font-semibold hover:bg-[#25D366]/25 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Fitness Programs', to: '/programs' },
                { label: 'Membership Plans', to: '/plans' },
                { label: 'Trainers', to: '/trainers' },
                { label: 'Gallery', to: '/gallery' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#E5FF3B] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Quick List */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white">
              Training Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                'Weight & Strength Training',
                'Cardio & Metabolic Turf',
                '1-on-1 Personal Coaching',
                'Weight Loss & Recomposition',
                'Hypertrophy & Muscle Building',
                'Yoga & Sports Recovery',
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/programs"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5FF3B]/70" />
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white">
              Visit & Hours
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5FF3B] shrink-0 mt-0.5" />
                <span>{CLUB_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E5FF3B] shrink-0" />
                <a
                  href={`tel:${CLUB_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {CLUB_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E5FF3B] shrink-0" />
                <a
                  href={`mailto:${CLUB_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {CLUB_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E5FF3B] shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs">
                  <p className="text-white/90">{CLUB_INFO.hours.weekdays}</p>
                  <p>{CLUB_INFO.hours.sunday}</p>
                </div>
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#E5FF3B] hover:underline pt-1"
            >
              <span>Get Directions & Enquire</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>
            © {new Date().getFullYear()} {CLUB_INFO.fullName}. All rights reserved.
          </p>
          <p className="font-mono">
            Engineered with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
