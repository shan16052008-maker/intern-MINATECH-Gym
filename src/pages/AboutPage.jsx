import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Eye, Trophy, CheckCircle2, ArrowUpRight, Shield, Users, Sparkles, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import {
  CLUB_INFO,
  ABOUT_MILESTONES,
  REASONS_TO_CHOOSE,
  FACILITY_HIGHLIGHTS,
  HERO_METRICS,
} from '../data/gymData';

const REASON_ICONS = [Shield, Sparkles, Clock, Users];

export default function AboutPage() {
  const [activeZoneId, setActiveZoneId] = useState(FACILITY_HIGHLIGHTS[0].id);
  const activeZone =
    FACILITY_HIGHLIGHTS.find((z) => z.id === activeZoneId) || FACILITY_HIGHLIGHTS[0];

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#0A0B0D]/45 backdrop-blur-[2px] bg-arch-grid border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B]">
            <span className="w-6 h-px bg-[#E5FF3B]" />
            <span>About {CLUB_INFO.name}</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase text-white leading-[0.92] max-w-4xl">
            Engineered For Longevity, Strength & Measurable Discipline.
          </h1>
          <p className="text-base sm:text-xl text-[#9CA3AF] max-w-3xl leading-relaxed">
            Since {CLUB_INFO.foundedYear}, {CLUB_INFO.fullName} has challenged the standard commercial
            gym model—replacing overcrowded floor plans and guesswork with precision equipment,
            evidence-led coaching, and restorative recovery.
          </p>
        </div>
      </section>

      {/* Achievements Strip */}
      <section className="py-12 bg-[#13161B]/75 backdrop-blur-md border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ...HERO_METRICS,
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#E5FF3B]">
                  {stat.value}
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-white">
                  {stat.label}
                </p>
                <p className="font-mono text-[11px] text-[#9CA3AF]">{stat.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0A0B0D]/45 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Purpose & Direction"
            title="Mission & Vision"
            subtitle="Every coaching system and facility upgrade starts with two core commitments."
          />

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="p-8 rounded-3xl bg-[#13161B] border border-white/10 space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E5FF3B]/15 border border-[#E5FF3B]/35 flex items-center justify-center text-[#E5FF3B]">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                To empower everyday professionals and competitive athletes alike with structured
                strength training, intelligent metabolic conditioning, and attentive coaching inside an
                uncluttered, architectural environment where progress is tracked—not guessed.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              className="p-8 rounded-3xl bg-[#13161B] border border-white/10 space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FF5A2C]/15 border border-[#FF5A2C]/35 flex items-center justify-center text-[#FF7D57]">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                To set India’s benchmark for modern athletic clubs—proving that high-performance
                strength culture, restorative mobility, and warm hospitality belong under the same
                roof for lifelong physical resilience.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* History & Milestones */}
      <section className="py-20 bg-[#0D0F13]/65 backdrop-blur-[2px] border-y border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Our Evolution"
            title="From 6 Racks To 18,500 Sq Ft"
            subtitle="Key milestones that shaped the ForgeHouse ecosystem between 2019 and 2026."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_MILESTONES.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.07 }}
                className="p-6 rounded-3xl bg-[#13161B] border border-white/10 space-y-3 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-[#E5FF3B]">
                    {item.year}
                  </span>
                  <Trophy className="w-5 h-5 text-white/25" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons to Choose */}
      <section className="py-20 bg-[#0A0B0D]/45 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="The Difference"
            title="Why Athletes Choose ForgeHouse"
            subtitle="Thoughtful operational details that remove friction from your daily training habit."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REASONS_TO_CHOOSE.map((reason, idx) => {
              const Icon = REASON_ICONS[idx % REASON_ICONS.length];
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.06 }}
                  className="p-6 rounded-3xl bg-[#13161B] border border-white/10 hover:border-[#E5FF3B]/40 transition-colors space-y-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E5FF3B]/15 text-[#E5FF3B] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{reason.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Facilities & Equipment Overview */}
      <section className="py-20 bg-[#0D0F13]/65 backdrop-blur-[2px] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Equipment Inventory"
            title="Interactive Facility Overview"
            subtitle="Select a training zone below to inspect calibrated equipment and floor capabilities."
          />

          <div className="flex flex-wrap gap-2.5">
            {FACILITY_HIGHLIGHTS.map((zone) => {
              const active = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E5FF3B] text-[#0A0B0D]'
                      : 'bg-[#13161B] border border-white/10 text-[#D1D5DB] hover:border-white/30'
                  }`}
                >
                  {zone.title}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeZone.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#13161B] border border-white/10 p-6 sm:p-8"
          >
            <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A0B0D]">
              <img
                src={activeZone.image}
                alt={activeZone.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5FF3B]">
                {activeZone.tag}
              </span>
              <h3 className="font-display text-4xl font-extrabold uppercase text-white">
                {activeZone.title}
              </h3>
              <p className="text-base text-[#D1D5DB] leading-relaxed">{activeZone.description}</p>
              <ul className="space-y-2.5 pt-1">
                {activeZone.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5 text-sm text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#E5FF3B]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-sm hover:bg-[#d6f51b] transition-colors"
                >
                  <span>Schedule A Tour</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                >
                  <span>See Related Programs</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
