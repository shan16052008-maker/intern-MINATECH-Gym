import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import LightboxModal from '../components/LightboxModal';
import { GALLERY_ITEMS } from '../data/gymData';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(GALLERY_ITEMS.map((item) => item.category)));
    return ['All', ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-[#0A0B0D]/45 backdrop-blur-[2px] bg-arch-grid border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B]">
            <span className="w-6 h-px bg-[#E5FF3B]" />
            <span>Inside ForgeHouse</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase text-white leading-[0.92]">
            Space, Iron & Training In Motion
          </h1>
          <p className="text-base sm:text-xl text-[#9CA3AF] max-w-3xl leading-relaxed">
            Explore our training decks, calibrated equipment bays, live coaching sessions, and
            recovery sanctuary. Click any photograph for high-resolution preview.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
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
        </div>
      </section>

      {/* Responsive Gallery Grid */}
      <section className="py-16 sm:py-20 bg-[#0A0B0D]/55 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#13161B] border border-white/10 hover:border-[#E5FF3B]/50 transition-all text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E5FF3B]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-[#E5FF3B] group-hover:text-[#0A0B0D] transition-all">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5FF3B]">
                    {item.category}
                  </span>
                  <h2 className="font-display text-2xl font-bold uppercase text-white leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#D1D5DB] line-clamp-1">{item.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PageTransition>
  );
}
