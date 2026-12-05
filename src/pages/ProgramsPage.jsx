import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProgramCard from '../components/ProgramCard';
import ProgramModal from '../components/ProgramModal';
import { FITNESS_PROGRAMS } from '../data/gymData';

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProgram, setActiveProgram] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(FITNESS_PROGRAMS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredPrograms = useMemo(() => {
    return FITNESS_PROGRAMS.filter((program) => {
      const matchesCat =
        selectedCategory === 'All' || program.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        program.title.toLowerCase().includes(q) ||
        program.shortDescription.toLowerCase().includes(q) ||
        program.coach.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-[#0A0B0D]/45 backdrop-blur-[2px] bg-arch-grid border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B]">
            <span className="w-6 h-px bg-[#E5FF3B]" />
            <span>Training Disciplines</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase text-white leading-[0.92]">
            Fitness Programs Built For Every Goal
          </h1>
          <p className="text-base sm:text-xl text-[#9CA3AF] max-w-3xl leading-relaxed">
            Explore Weight Training, Strength Training, Cardio Conditioning, Personal Training,
            Weight Loss, Muscle Building, Yoga, and HIIT Turf tracks—all led by certified coaches.
          </p>

          {/* Filter + Search Bar */}
          <div className="pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#E5FF3B] text-[#0A0B0D]'
                      : 'bg-[#13161B] border border-white/10 text-[#D1D5DB] hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programs or coaches..."
                aria-label="Search fitness programs"
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#13161B] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 sm:py-20 bg-[#0A0B0D]/55 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPrograms.length === 0 ? (
            <div className="p-12 rounded-3xl bg-[#13161B] border border-white/10 text-center space-y-3">
              <p className="font-display text-3xl font-bold uppercase text-white">
                No Matching Programs Found
              </p>
              <p className="text-sm text-[#9CA3AF]">
                Try clearing your search filter or selecting “All” categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-[#E5FF3B] text-[#0A0B0D] text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPrograms.map((program, idx) => (
                <ProgramCard
                  key={program.id}
                  program={program}
                  index={idx}
                  onSelect={setActiveProgram}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ProgramModal program={activeProgram} onClose={() => setActiveProgram(null)} />
    </PageTransition>
  );
}
