'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';
import SocialStarBanner from '@/components/SocialStarBanner';
import TournamentCard from '@/components/TournamentCard';
import GameCategoryCard from '@/components/GameCategoryCard';
import ScrimCard from '@/components/ScrimCard';
import GameHighlightItem from '@/components/GameHighlightItem';
import BouncyBirdCard from '@/components/BouncyBirdCard';
import { tournaments, games, scrims, highlights } from '@/lib/mockData';

function SectionHeader({
  title,
  viewAllHref = '#',
}: {
  title: string;
  viewAllHref?: string;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-white font-bold text-base">{title}</h2>
      <Link
        href=''
        className="text-xs font-semibold uppercase tracking-wide hover:opacity-80 transition-opacity"
        style={{ color: '#0CF285' }}
      >
        View All
      </Link>
    </div>
  );
}

export default function HomePage() {
  const [gameIndex, setGameIndex] = useState(0);
  const visibleGames = 3;

  const prevGame = () => setGameIndex((i) => Math.max(0, i - 1));
  const nextGame = () =>
    setGameIndex((i) => Math.min(games.length - visibleGames, i + 1));

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#001208' }}>
      <Header />

      <div className="flex pt-14">
        {/* Left Sidebar - desktop only */}
        <Sidebar />

        {/* Main content area */}
        <main className="w-full lg:ml-64 lg:mr-[422px] min-w-0">
          <div className="px-4 py-4 lg:px-6 lg:py-5 pb-24 lg:pb-6 space-y-5 max-w-full">
            {/* Social Star Banner */}
            <SocialStarBanner />

            {/* Featured Tournaments */}
            <section>
              <SectionHeader title="Featured Tournaments" viewAllHref="/tournaments" />
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {tournaments.slice(0, 4).map((t) => (
                  <TournamentCard key={t.id} tournament={t} />
                ))}
              </div>
            </section>

            {/* Bouncy Bird — mobile only */}
            <BouncyBirdCard />

            {/* Play Tournaments by Games */}
            <section>
              <SectionHeader title="Play Tournaments by Games" />
              <div className="relative">
                {/* Carousel container */}
                <div className="flex gap-3 overflow-hidden">
                  <div
                    className="flex gap-3 transition-transform duration-300"
                    style={{ transform: `translateX(-${gameIndex * (160 + 12)}px)` }}
                  >
                    {games.map((game) => (
                      <GameCategoryCard key={game.id} game={game} />
                    ))}
                  </div>
                </div>

                {/* Prev button */}
                {gameIndex > 0 && (
                  <button
                    onClick={prevGame}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-7 h-7 rounded-full flex items-center justify-center z-10 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: '#00A155' }}
                  >
                    <ChevronLeft size={16} className="text-white" />
                  </button>
                )}

                {/* Next button */}
                {gameIndex < games.length - visibleGames && (
                  <button
                    onClick={nextGame}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-7 h-7 rounded-full flex items-center justify-center z-10 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: '#00A155' }}
                  >
                    <ChevronRight size={16} className="text-white" />
                  </button>
                )}
              </div>

              {/* Mobile: full scrollable row */}
              {/* <div className="lg:hidden flex gap-3 overflow-x-auto no-scrollbar pt-3 -mx-4 px-4">
                {games.map((game) => (
                  <GameCategoryCard key={game.id} game={game} />
                ))}
              </div> */}
            </section>

            {/* Compete in Battles */}
            <section>
              <SectionHeader title="Compete in Battles" viewAllHref="/battles" />
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {scrims.map((scrim) => (
                  <ScrimCard key={scrim.id} scrim={scrim} />
                ))}
              </div>
            </section>

            {/* Game Highlights - visible on mobile only (desktop shows in right panel) */}
            <section className="lg:hidden">
              <SectionHeader title="Game Highlights" viewAllHref="/highlights" />
              <div className="space-y-3">
                {highlights.slice(0, 4).map((h) => (
                  <GameHighlightItem key={h.id} highlight={h} />
                ))}
              </div>
            </section>
          </div>
        </main>

        {/* Right panel — Game Highlights (desktop only) */}
        <aside
          className="hidden lg:flex flex-col fixed right-0 top-14 bottom-0 w-[422px] overflow-y-auto pt-5 pb-6 px-4"
          style={{
            backgroundColor: '#001208',
            borderLeft: '1px solid #0a2d14',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-sm">Game Highlights</h2>
            <Link
              href=""
              className="text-xs font-semibold hover:opacity-80 transition-opacity"
              style={{ color: '#0CF285' }}
            >
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {highlights.map((h) => (
              <GameHighlightItem key={h.id} highlight={h} />
            ))}
          </div>
        </aside>
      </div>

      {/* Mobile bottom nav */}
      <BottomNav />
    </div>
  );
}
