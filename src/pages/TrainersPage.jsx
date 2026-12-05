import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import TrainerCard from '../components/TrainerCard';
import { TRAINERS } from '../data/gymData';

const SPECIALTY_FILTERS = ['All', 'Strength', 'Conditioning', 'Hypertrophy', 'Yoga'];

export default function TrainersPage() {
  const [filter, setFilter] = useState('All');

  const filteredTrainers = useMemo(() => {
    if (filter === 'All') return TRAINERS;
    const key = filter.toLowerCase();
    return TRAINERS.filter(
      (t) =>
        t.role.toLowerCase().includes(key) ||
        t.specializations.some((s) => s.toLowerCase().includes(key))
    );
  }, [filter]);

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-[#0A0B0D]/45 backdrop-blur-[2px] bg-arch-grid border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B]">
            <span className="w-6 h-px bg-[#E5FF3B]" />
            <span>Coaching Roster</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase text-white leading-[0.92]">
            Meet Our Performance Coaches
          </h1>
          <p className="text-base sm:text-xl text-[#9CA3AF] max-w-3xl leading-relaxed">
            Accredited strength, conditioning, physique, and mobility specialists committed to
            measurable technique, injury prevention, and long-term progress.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {SPECIALTY_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  filter === item
                    ? 'bg-[#E5FF3B] text-[#0A0B0D]'
                    : 'bg-[#13161B] border border-white/10 text-[#D1D5DB] hover:border-white/30'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-16 sm:py-20 bg-[#0A0B0D]/55 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTrainers.map((trainer, idx) => (
              <TrainerCard key={trainer.id} trainer={trainer} index={idx} />
            ))}
          </div>

          {/* 1-on-1 Coaching CTA */}
          <div className="rounded-3xl bg-[#13161B] border border-white/10 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5FF3B]">
                1-On-1 Assessment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                Not Sure Which Coach Fits Your Goals?
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF]">
                Book a complimentary movement & strength consultation—we match you with the coach
                whose specialty aligns with your schedule and targets.
              </p>
            </div>
            <Link
              to="/contact?program=Personal%20Training"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-sm hover:bg-[#d6f51b] transition-colors shrink-0"
            >
              <span>Book Coach Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
