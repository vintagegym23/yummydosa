import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, SquareParking } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { BUSINESS } from '../data/content';
import { SPRING_SNAPPY, EASE_OUT } from './motion/variants';

const ROTATE_MS = 4000;

/** Slide-up swap used by the rotating messages. */
const swap = {
  initial: { y: 14, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -14, opacity: 0 },
  transition: { duration: 0.35, ease: EASE_OUT },
};

const ParkingIcon = () => <SquareParking className="w-4 h-4 text-amber-400 shrink-0" />;

export const AnnouncementBar: React.FC = () => {
  // Alternates the rotating slot: 0 = usual message, 1 = free-parking offer.
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setSlide((s) => (s + 1) % 2), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, []);

  const orderDirect = (
    <>
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400">
        <MessageCircle className="w-3.5 h-3.5 fill-current" />
      </span>
      <span className="text-stone-300">Order Direct:</span>
      <a
        href={`tel:${RESTAURANT_INFO.displayPhone.replace(/\s+/g, '')}`}
        className="font-bold text-white hover:text-emerald-300 transition-colors tracking-wide"
      >
        {RESTAURANT_INFO.displayPhone}
      </a>
    </>
  );

  return (
    <motion.aside
      id="top-announcement-bar"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="bg-[#286432] text-white text-xs sm:text-sm font-medium border-b border-white/10 select-none overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Phone. On small screens (no middle slot) it takes turns with the parking offer. */}
        <div className="hidden md:flex items-center gap-2">{orderDirect}</div>
        <div className="md:hidden relative h-6 flex-1 min-w-0 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={slide} {...swap} className="absolute inset-0 flex items-center gap-2 whitespace-nowrap">
              {slide === 0 ? (
                orderDirect
              ) : (
                <>
                  <ParkingIcon />
                  <span className="font-bold text-amber-300">Free dine-in parking</span>
                  <span className="text-stone-200">over £30</span>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Opening hours, taking turns with the free-parking offer */}
        <div className="hidden md:block relative h-6 flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={slide} {...swap} className="absolute inset-0 flex items-center justify-center gap-2 whitespace-nowrap">
              {slide === 0 ? (
                <>
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-stone-300">Open Today:</span>
                  <span className="font-bold text-white tracking-wide">{RESTAURANT_INFO.hoursShort}</span>
                </>
              ) : (
                <>
                  <ParkingIcon />
                  <span className="font-bold text-amber-300">{BUSINESS.parkingOffer.headline}</span>
                  <span className="text-stone-200">{BUSINESS.parkingOffer.detail}</span>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Location CTA button */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.div whileTap={{ scale: 0.94 }} transition={SPRING_SNAPPY}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#D9531E] hover:bg-[#BC3908] text-white text-xs font-bold transition-colors shadow-sm"
            >
              <MapPin className="w-3.5 h-3.5 text-white" />
              <span>Find Us in Ilford</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.aside>
  );
};
