'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimeCard from './anime-card';
import { Anime } from '@/types/anime';

interface AnimeRowProps {
  title: string;
  animeList: Anime[];
  showViewAll?: boolean;
}

export default function AnimeRow({ title, animeList, showViewAll = false }: AnimeRowProps) {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useState<HTMLDivElement>(null)[0];

  useEffect(() => {
    if (scrollContainerRef) {
      checkScroll();
    }
  }, [scrollContainerRef, animeList]);

  const checkScroll = () => {
    if (!scrollContainerRef) return;
    setCanScrollLeft(scrollContainerRef.scrollLeft > 0);
    setCanScrollRight(
      scrollContainerRef.scrollLeft <
        scrollContainerRef.scrollWidth - scrollContainerRef.clientWidth
    );
  };

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef) return;
    const scrollAmount = scrollContainerRef.clientWidth * 0.75;
    const newScrollLeft =
      direction === 'left'
        ? scrollContainerRef.scrollLeft - scrollAmount
        : scrollContainerRef.scrollLeft + scrollAmount;

    scrollContainerRef.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth'
    });
  };

  if (animeList.length === 0) return null;

  return (
    <section className="mb-8 md:mb-12">
      {/* Row Header */}
      <div className="flex items-center justify-between mb-4 px-4 md:px-12">
        <motion.h2
          className="text-xl md:text-2xl font-bold text-white flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="w-1 h-6 bg-red-600 rounded-full"></span>
          {title}
        </motion.h2>
        {showViewAll && (
          <button className="text-zinc-400 hover:text-red-500 text-sm font-medium transition-colors">
            View All →
          </button>
        )}
      </div>

      {/* Scroll Container */}
      <div className="relative group/row">
        {/* Left Scroll Button */}
        {canScrollLeft && (
          <motion.button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-red-600 text-white p-3 rounded-full opacity-0 group-hover/row:opacity-100 transition-all duration-300 hover:scale-110 shadow-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: canScrollLeft ? 0 : 0 }}
            whileHover={{ scale: 1.1 }}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
        )}

        {/* Anime Cards */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-3 md:gap-4 overflow-x-auto px-4 md:px-12 pb-4 scrollbar-hide scroll-smooth"
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollSnapType: 'x mandatory'
          }}
        >
          {animeList.map((anime, index) => (
            <motion.div
              key={anime.id}
              className="flex-shrink-0 w-36 md:w-48 lg:w-56 scroll-snap-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <AnimeCard anime={anime} priority={index < 3} />
            </motion.div>
          ))}
        </div>

        {/* Right Scroll Button */}
        {canScrollRight && (
          <motion.button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-red-600 text-white p-3 rounded-full opacity-0 group-hover/row:opacity-100 transition-all duration-300 hover:scale-110 shadow-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: canScrollRight ? 0 : 0 }}
            whileHover={{ scale: 1.1 }}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        )}
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}