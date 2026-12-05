import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Flame, Calendar, Dumbbell, UserCheck, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function ProgramModal({ program, onClose }) {
  useEffect(() => {
    if (!program) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [program, onClose]);

  return (
    <AnimatePresence>
      {program && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#13161B] border border-white/15 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close program details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-[#E5FF3B] hover:text-[#0A0B0D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] bg-[#0A0B0D]">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13161B] via-[#13161B]/30 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <span className="inline-block px-3 py-1 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-mono text-xs font-bold uppercase tracking-wider mb-2">
                  {program.category}
                </span>
                <h3
                  id="program-modal-title"
                  className="font-display text-4xl font-extrabold uppercase text-white tracking-tight"
                >
                  {program.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#0A0B0D] border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#9CA3AF]">
                    <Clock className="w-3.5 h-3.5 text-[#E5FF3B]" />
                    <span>Duration</span>
                  </div>
                  <p className="text-sm font-semibold text-white mt-1">{program.duration}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#0A0B0D] border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#9CA3AF]">
                    <Flame className="w-3.5 h-3.5 text-[#FF5A2C]" />
                    <span>Intensity</span>
                  </div>
                  <p className="text-sm font-semibold text-white mt-1">{program.intensity}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#0A0B0D] border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#9CA3AF]">
                    <Calendar className="w-3.5 h-3.5 text-[#E5FF3B]" />
                    <span>Cadence</span>
                  </div>
                  <p className="text-sm font-semibold text-white mt-1">{program.frequency}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#0A0B0D] border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#9CA3AF]">
                    <UserCheck className="w-3.5 h-3.5 text-[#E5FF3B]" />
                    <span>Lead Coach</span>
                  </div>
                  <p className="text-sm font-semibold text-white mt-1 truncate">{program.coach}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5FF3B]">
                  Program Structure
                </h4>
                <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                  {program.details}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5FF3B]">
                  Key Outcomes & Included Coaching
                </h4>
                <ul className="space-y-2">
                  {program.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#E5E7EB]">
                      <CheckCircle2 className="w-4 h-4 text-[#E5FF3B] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#0A0B0D] border border-white/10 flex items-start gap-3">
                <Dumbbell className="w-5 h-5 text-[#E5FF3B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                    Dedicated Equipment
                  </p>
                  <p className="text-sm text-white mt-0.5">{program.equipment}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to={`/contact?program=${encodeURIComponent(program.title)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-sm hover:bg-[#d6f51b] transition-colors"
                >
                  <span>Book a Trial Session</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/plans"
                  className="inline-flex items-center justify-center py-3.5 px-6 rounded-full border border-white/15 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                >
                  View Membership Tiers
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
