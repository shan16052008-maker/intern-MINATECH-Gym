import { motion } from 'framer-motion';
import { Clock, Flame, ArrowUpRight, UserCheck } from 'lucide-react';

export default function ProgramCard({ program, onSelect, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group relative flex flex-col rounded-2xl bg-[#13161B]/82 backdrop-blur-md border border-white/15 overflow-hidden hover:border-[#E5FF3B]/45 transition-all duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
    >
      {/* Image Header */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0B0D]">
        <img
          src={program.image}
          alt={program.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13161B] via-[#13161B]/25 to-transparent" />

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#0A0B0D]/80 backdrop-blur-md border border-white/15 font-mono text-[11px] uppercase tracking-wider text-[#E5FF3B]">
            {program.category}
          </span>
          {program.popular && (
            <span className="px-2.5 py-1 rounded-full bg-[#FF5A2C]/90 text-white font-mono text-[10px] font-semibold uppercase tracking-wider">
              Popular
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white group-hover:text-[#E5FF3B] transition-colors">
            {program.title}
          </h3>
          <p className="text-sm text-[#9CA3AF] leading-relaxed line-clamp-3">
            {program.shortDescription}
          </p>
        </div>

        {/* Metadata + Action */}
        <div className="space-y-4 pt-4 border-t border-white/10">
          <div className="grid grid-cols-3 gap-2 text-xs font-mono text-[#D1D5DB]">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E5FF3B] shrink-0" />
              <span className="truncate">{program.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#FF5A2C] shrink-0" />
              <span className="truncate">{program.intensity}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#E5FF3B] shrink-0" />
              <span className="truncate">{program.coach.split(' ')[0]}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelect?.(program)}
            className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-white group-hover:bg-[#E5FF3B] group-hover:text-[#0A0B0D] group-hover:border-[#E5FF3B] transition-all cursor-pointer"
          >
            <span>Explore Program Details</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
