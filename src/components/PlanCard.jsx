import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function PlanCard({
  plan,
  isSelected = false,
  onSelectPlan,
  onJoinPlan,
  index = 0,
}) {
  const highlighted = isSelected || plan.recommended;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.32) }}
      onClick={() => onSelectPlan?.(plan)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectPlan?.(plan);
        }
      }}
      aria-pressed={isSelected}
      className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 backdrop-blur-md transition-all duration-300 cursor-pointer text-left ${
        isSelected
          ? 'bg-gradient-to-b from-[#1A2014]/92 to-[#13161B]/88 border-2 border-[#E5FF3B] shadow-[0_0_40px_rgba(229,255,59,0.18)] -translate-y-1'
          : plan.recommended
            ? 'bg-gradient-to-b from-[#1B1F27]/88 to-[#13161B]/84 border border-[#E5FF3B]/50 hover:border-[#E5FF3B]'
            : 'bg-[#13161B]/82 border border-white/15 hover:border-white/30'
      }`}
    >
      {/* Top Badge Row */}
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold ${
              isSelected
                ? 'bg-[#E5FF3B] text-[#0A0B0D]'
                : plan.recommended
                  ? 'bg-[#E5FF3B]/15 text-[#E5FF3B] border border-[#E5FF3B]/40'
                  : 'bg-white/5 text-[#D1D5DB] border border-white/10'
            }`}
          >
            {plan.recommended && <Sparkles className="w-3 h-3" />}
            <span>{isSelected ? 'Selected Plan' : plan.badge}</span>
          </span>

          {plan.savings && (
            <span className="px-2.5 py-1 rounded-full bg-[#FF5A2C]/15 border border-[#FF5A2C]/40 font-mono text-[11px] font-semibold text-[#FF7D57]">
              {plan.savings}
            </span>
          )}
        </div>

        {/* Name & Duration */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
            {plan.duration}
          </p>
          <h3 className="font-display text-3xl font-extrabold uppercase text-white tracking-tight mt-1">
            {plan.name}
          </h3>
        </div>

        {/* Pricing */}
        <div className="pb-5 border-b border-white/10">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-extrabold text-white tracking-tight">
              {plan.price}
            </span>
            <span className="font-mono text-xs text-[#9CA3AF]">/ {plan.duration}</span>
          </div>
          <p className="font-mono text-xs text-[#E5FF3B] mt-1">{plan.perMonth}</p>
          <p className="text-sm text-[#9CA3AF] leading-relaxed mt-3">{plan.description}</p>
        </div>

        {/* Included Facilities */}
        <div className="space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]">
            Included Facilities
          </p>
          <ul className="space-y-2">
            {plan.facilities.map((fac) => (
              <li key={fac} className="flex items-start gap-2.5 text-sm text-[#E5E7EB]">
                <Check className="w-4 h-4 text-[#E5FF3B] shrink-0 mt-0.5" />
                <span>{fac}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Member Benefits */}
        <div className="space-y-2.5 pt-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]">
            Key Benefits
          </p>
          <ul className="space-y-2">
            {plan.benefits.map((ben) => (
              <li key={ben} className="flex items-start gap-2.5 text-xs text-[#9CA3AF]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 mt-0.5" />
                <span>{ben}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA Button */}
      <div className="pt-7">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectPlan?.(plan);
            onJoinPlan?.(plan);
          }}
          className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-sm font-bold transition-all cursor-pointer ${
            highlighted
              ? 'bg-[#E5FF3B] text-[#0A0B0D] hover:bg-[#d6f51b] shadow-[0_0_24px_rgba(229,255,59,0.28)]'
              : 'bg-white/10 text-white hover:bg-[#E5FF3B] hover:text-[#0A0B0D]'
          }`}
        >
          <span>{isSelected ? 'Continue with Plan' : 'Join Now'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
