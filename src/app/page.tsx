'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/layout/navbar';
import BottomNavigation from '@/components/layout/bottom-navigation';
import HeroBanner from '@/components/anime/hero-banner';
import AnimeRow from '@/components/anime/anime-row';
import {
  getAllAnime,
  getTrendingAnime,
  getPopularAnime,
  getNewAnime,
  getTopRatedAnime,
  getContinueWatching
} from '@/lib/anime-data';
import { Anime } from '@/types/anime';

export default function HomePage() {
  const [allAnime, setAllAnime] = useState<Anime[]>([]);
  const [featuredAnime, setFeaturedAnime] = useState<Anime | null>(null);
  const [trendingAnime, setTrendingAnime] = useState<Anime[]>([]);
  const [popularAnime, setPopularAnime] = useState<Anime[]>([]);
  const [newAnime, setNewAnime] = useState<Anime[]>([]);
  const [topRatedAnime, setTopRatedAnime] = useState<Anime[]>([]);
  const [continueWatching, setContinueWatching] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const animeList = getAllAnime();
      setAllAnime(animeList);
      setFeaturedAnime(animeList[0] || null);
      setTrendingAnime(getTrendingAnime());
      setPopularAnime(getPopularAnime());
      setNewAnime(getNewAnime());
      setTopRatedAnime(getTopRatedAnime());
      setContinueWatching(getContinueWatching());
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <div className="h-[70vh] md:h-[85vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-red-600"></div>
        </div>
        <BottomNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-safe">
      <Navbar />

      {/* Hero Banner */}
      <AnimatePresence mode="wait">
        {featuredAnime && (
          <motion.div
            key={featuredAnime.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HeroBanner anime={featuredAnime} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="-mt-32 relative z-10">
        {/* Continue Watching */}
        {continueWatching.length > 0 && (
          <AnimeRow
            title="Continue Watching"
            animeList={continueWatching}
            showViewAll={false}
          />
        )}

        {/* Trending Now */}
        <AnimeRow
          title="🔥 Trending Now"
          animeList={trendingAnime}
          showViewAll={true}
        />

        {/* New Episodes */}
        <AnimeRow
          title="✨ New Episodes"
          animeList={newAnime}
          showViewAll={true}
        />

        {/* Popular on Lenzyii */}
        <AnimeRow
          title="⭐ Popular on Lenzyii"
          animeList={popularAnime}
          showViewAll={true}
        />

        {/* Top Rated */}
        <AnimeRow
          title="🏆 Top Rated"
          animeList={topRatedAnime}
          showViewAll={true}
        />

        {/* All Anime */}
        <AnimeRow
          title="All Anime"
          animeList={allAnime}
          showViewAll={false}
        />
      </main>

      {/* Spacing for bottom nav */}
      <div className="h-24 md:h-12" />

      {/* Bottom Navigation (Mobile) */}
      <BottomNavigation />

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 py-12 px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo */}
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-500 to-purple-600 bg-clip-text text-transparent">
              LENZYII ANIME
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-400">
              <a href="#" className="hover:text-white transition-colors">About</a>
              <a href="#" className="hover:text-white transition-colors">Help</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>

            {/* Social */}
            <div className="text-zinc-400 text-sm">
              © 2024 Lenzyii Anime
            </div>
          </div>

          {/* Description */}
          <div className="mt-8 text-center text-zinc-500 text-sm">
            <p>Your ultimate destination for anime streaming. Watch your favorite anime in HD quality.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}