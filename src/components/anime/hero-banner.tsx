'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, Volume2, VolumeX, Star, Calendar, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Anime } from '@/types/anime';

interface HeroBannerProps {
  anime: Anime;
}

export default function HeroBanner({ anime }: HeroBannerProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
      {/* Background Video/Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <Image
          src={anime.banner}
          alt={anime.title}
          fill
          className="object-cover"
          priority
          quality={90}
        />

        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-end pb-16 md:pb-20 px-4 md:px-12">
        <div className="max-w-3xl w-full">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3 mb-4"
          >
            {anime.isNew && (
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
                NEW EPISODE
              </span>
            )}
            {anime.isTrending && (
              <span className="bg-zinc-800/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded">
                🔥 TRENDING
              </span>
            )}
            {anime.status === 'Ongoing' && (
              <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded">
                ONGOING
              </span>
            )}
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {anime.title}
          </motion.h1>

          {/* Japanese Title */}
          <motion.p
            className="text-lg md:text-xl text-zinc-300 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {anime.title_japanese}
          </motion.p>

          {/* Meta Info */}
          <motion.div
            className="flex flex-wrap items-center gap-4 mb-4 text-sm text-zinc-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-yellow-400" />
              <span className="font-bold text-white">{anime.rating}</span>
            </div>
            <span>{anime.releaseYear}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {anime.duration}m
            </span>
            <span>{anime.totalEpisodes} Episodes</span>
            <span className="text-zinc-400">|</span>
            <span className="text-zinc-400">{anime.studio}</span>
          </motion.div>

          {/* Genres */}
          <motion.div
            className="flex flex-wrap gap-2 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {anime.genres.map((genre, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-sm rounded-full border border-white/20"
              >
                {genre}
              </span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-zinc-300 text-sm md:text-base line-clamp-3 mb-8 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            {anime.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Link
              href={`/watch/${anime.slug}/1`}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 md:px-10 md:py-4 rounded-lg font-bold transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-600/30"
            >
              <Play className="w-5 h-5 md:w-6 md:h-6 fill-current" />
              <span className="text-base md:text-lg">Watch Now</span>
            </Link>

            <Link
              href={`/anime/${anime.slug}`}
              className="flex items-center gap-2 bg-zinc-700/80 hover:bg-zinc-600/80 backdrop-blur-sm text-white px-8 py-3 md:px-10 md:py-4 rounded-lg font-bold transition-all duration-300 hover:scale-105"
            >
              <Info className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg">More Info</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Volume Toggle (for background video) */}
      {false && (
        <motion.button
          onClick={() => setIsMuted(!isMuted)}
          className="absolute top-24 right-4 md:top-8 md:right-12 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </motion.button>
      )}

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}