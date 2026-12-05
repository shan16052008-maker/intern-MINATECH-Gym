import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action = null,
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`flex flex-col ${
        isCenter
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end justify-between gap-6'
      }`}
    >
      <div className={isCenter ? 'space-y-3' : 'space-y-3 max-w-2xl'}>
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B] ${
              isCenter ? 'justify-center' : ''
            }`}
          >
            <span className="w-6 h-px bg-[#E5FF3B]" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-[0.95]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
