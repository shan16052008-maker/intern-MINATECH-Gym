import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-[#E5FF3B] hover:text-[#0A0B0D] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:bg-[#E5FF3B] hover:text-[#0A0B0D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex + 1) % items.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:bg-[#E5FF3B] hover:text-[#0A0B0D] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Content Frame */}
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <div className="w-full max-h-[75vh] overflow-hidden rounded-2xl border border-white/15 bg-[#0A0B0D] flex items-center justify-center">
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="w-full max-h-[75vh] object-contain"
              />
            </div>

            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-left">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#E5FF3B]">
                  {currentItem.category}
                </span>
                <h4 className="font-display text-2xl font-bold uppercase text-white mt-0.5">
                  {currentItem.title}
                </h4>
                <p className="text-sm text-[#9CA3AF]">{currentItem.caption}</p>
              </div>
              <span className="font-mono text-xs text-[#9CA3AF] shrink-0">
                {currentIndex + 1} / {items.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
