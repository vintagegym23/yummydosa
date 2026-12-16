import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { DishImage } from './DishImage';
import { Reveal } from './motion/Reveal';
import { SPRING_SNAPPY } from './motion/variants';

export const FeaturedDish: React.FC = () => {
  return (
    <Reveal direction="scale" duration={0.55}>
      <div
        id="featured-dish-highlight"
        className="mt-12 bg-white rounded-3xl p-6 lg:p-8 border border-[#F3E5C8] flex flex-col md:flex-row items-center gap-8 shadow-sm hover:shadow-md transition-shadow"
      >
        {/* Left Food Image - large editorial crop, not a small thumbnail */}
        <div className="w-full md:w-1/2 overflow-hidden rounded-2xl aspect-video lg:aspect-[16/10]">
          <DishImage
            imageId="butter-masala-dosa"
            alt="Slow-roasted butter masala dosa on a banana leaf"
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 space-y-4">
          <span className="inline-block px-3 py-1 bg-amber-100 text-[#BC3908] text-xs font-bold uppercase rounded-full">
            Chef Signature
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            Slow-Roasted Butter Masala Dosa
          </h3>
          <p className="text-stone-600 text-sm leading-relaxed">
            Crafted over seasoned cast iron tavas with natural stone-ground batter fermented for 18 hours.
            Served traditionally on fresh green banana leaf with three signature chutneys and freshly boiled
            drumstick sambar.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <span className="text-2xl font-bold text-[#1b4332]">£8.95</span>
            <motion.div whileTap={{ scale: 0.95 }} transition={SPRING_SNAPPY}>
              <Link
                to="/order-online"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EA262A] hover:bg-[#C81E22] text-white font-bold text-sm transition-colors shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Online</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </Reveal>
  );
};
