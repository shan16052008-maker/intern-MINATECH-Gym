import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Briefcase, ArrowUpRight } from 'lucide-react';

export default function TrainerCard({ trainer, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.3) }}
      className="group flex flex-col rounded-3xl bg-[#13161B]/82 backdrop-blur-md border border-white/15 overflow-hidden hover:border-[#E5FF3B]/45 transition-all duration-300"
    >
      {/* Portrait Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#0A0B0D]">
        <img
          src={trainer.image}
          alt={trainer.name}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13161B] via-[#13161B]/20 to-transparent" />

        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0A0B0D]/80 backdrop-blur-md border border-white/15 font-mono text-xs text-[#E5FF3B] flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5" />
          <span>{trainer.experience}</span>
        </div>

        <div className="absolute bottom-4 left-5 right-5">
          <h3 className="font-display text-3xl font-extrabold uppercase text-white tracking-tight">
            {trainer.name}
          </h3>
          <p className="text-xs font-mono uppercase tracking-wider text-[#E5FF3B] mt-0.5">
            {trainer.role}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="flex-1 p-6 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {trainer.specializations.map((spec) => (
              <span
                key={spec}
                className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-[#E5E7EB]"
              >
                {spec}
              </span>
            ))}
          </div>

          <p className="text-sm text-[#9CA3AF] leading-relaxed">{trainer.bio}</p>
        </div>

        <div className="space-y-4 pt-4 border-t border-white/10">
          <div className="flex items-start gap-2 text-xs text-[#D1D5DB]">
            <Award className="w-4 h-4 text-[#E5FF3B] shrink-0 mt-0.5" />
            <span className="font-mono">{trainer.certifications}</span>
          </div>

          <Link
            to={`/contact?trainer=${encodeURIComponent(trainer.name)}`}
            className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-white group-hover:bg-[#E5FF3B] group-hover:text-[#0A0B0D] group-hover:border-[#E5FF3B] transition-all"
          >
            <span>Train With {trainer.name.split(' ')[0]}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
