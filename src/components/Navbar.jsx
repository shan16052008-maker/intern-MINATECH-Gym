import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { CLUB_INFO } from '../data/gymData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/programs', label: 'Programs' },
  { to: '/plans', label: 'Membership' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0B0D]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0A0B0D]/90 via-[#0A0B0D]/60 to-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="ForgeHouse Athletic Club Home"
          >
            <div className="w-10 h-10 rounded-xl bg-[#E5FF3B] text-[#0A0B0D] flex items-center justify-center shadow-[0_0_24px_rgba(229,255,59,0.28)] group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
                <path d="M6 6H26V11H12V14.5H23V19.5H12V26H6V6Z" fill="currentColor" />
                <path d="M19 21H26V26H19V21Z" fill="#FF5A2C" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-extrabold tracking-wider text-white">
                {CLUB_INFO.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                Athletic Club
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isActive ? 'text-[#E5FF3B]' : 'text-[#D1D5DB] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-[#E5FF3B] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${CLUB_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono text-[#9CA3AF] hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5FF3B]" />
              <span>{CLUB_INFO.phone}</span>
            </a>
            <Link
              to="/plans"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E5FF3B] text-[#0A0B0D] text-sm font-bold tracking-tight hover:bg-[#d6f51b] hover:shadow-[0_0_24px_rgba(229,255,59,0.35)] transition-all"
            >
              <span>Join Club</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-white hover:border-[#E5FF3B]/50 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#0E1014]/98 backdrop-blur-2xl border-b border-white/10"
          >
            <nav
              className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1.5"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E5FF3B]/15 text-[#E5FF3B] border border-[#E5FF3B]/30'
                        : 'text-[#E5E7EB] hover:bg-white/5'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10 grid grid-cols-2 gap-3">
                <Link
                  to="/contact"
                  className="flex items-center justify-center py-3 px-4 rounded-xl border border-white/15 text-sm font-semibold text-white hover:bg-white/5"
                >
                  Book Trial
                </Link>
                <Link
                  to="/plans"
                  className="flex items-center justify-center py-3 px-4 rounded-xl bg-[#E5FF3B] text-[#0A0B0D] text-sm font-bold"
                >
                  View Plans
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
