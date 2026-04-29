'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, Users, Clock, Sword, Calendar, Mail, Share2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';
import { tournamentDetail } from '@/lib/mockData';
import { Trophy } from 'lucide-react'

type Tab = 'overview' | 'participants' | 'lobbies' | 'leaderboard' | 'rules';

// ─── Detail Chip ──────────────────────────────────────────
function DetailChip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: '#0a2d14' }}>
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-[10px] uppercase tracking-wider font-medium leading-none mb-0.5">
          {label}
        </p>
        <p className="text-white text-xs font-bold leading-tight">{value}</p>
      </div>
    </div>
  );
}

// ─── Overview Tab ─────────────────────────────────────────
function OverviewTab() {
  const { mode, format, startDate, checkIn, prizePool, rounds, howToJoin, organiser } =
    tournamentDetail;

  return (
    <div className="flex flex-col lg:flex-row gap-5">
      {/* Left column */}
      <div className="flex-1 space-y-5 min-w-0">
        {/* Details */}
        <section>
          <h3 className="text-white font-bold text-base mb-4">Details</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-5">
            <DetailChip
              icon={<Users size={15} style={{ color: '#0CF285' }} />}
              label="Team Size"
              value={mode}
            />
            <DetailChip
              icon={<Calendar size={15} style={{ color: '#0CF285' }} />}
              label="Tournament Starts"
              value={startDate}
            />
            <DetailChip
              icon={<Sword size={15} style={{ color: '#0CF285' }} />}
              label="Format"
              value={format}
            />
            <DetailChip
              icon={<Clock size={15} style={{ color: '#0CF285' }} />}
              label="Check-In"
              value={checkIn}
            />
          </div>
        </section>

        {/* Prize pool — mobile only */}
        <section className="lg:hidden">
          <PrizePoolCard prizePool={prizePool} />
        </section>

        {/* Rounds & Schedule */}
        <section>
          <h3 className="text-white font-bold text-base mb-4">Rounds and Schedule</h3>
          <div className="space-y-3">
            {rounds.map((round, i) => (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{ backgroundColor: 'transparent', border: '1px solid #0a2d14' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-white text-xs font-bold">
                    {round.name}
                  </p>
                  <span
                    className="text-[10px] font-semibold px-2.5 py-0.5 rounded"
                    style={{
                      background: 'linear-gradient(135deg, #311A61, #1C192E)',
                      color: '#ffffff'
                    }}                  >
                    {round.format}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 text-[11px]">{round.details}</p>
                  <p className="text-gray-500 text-[10px]">{round.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to Join */}
        <section>
          <h3 className="text-white font-bold text-base mb-3">How to Join a Match</h3>
          <ul className="space-y-2">
            {howToJoin.map((step, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 text-[8px]" style={{ color: '#0CF285' }}>●</span>
                <p className="text-gray-400 text-xs leading-relaxed">{step}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Organiser — mobile only */}
        <section className="lg:hidden">
          <OrganiserCard organiser={organiser} />
        </section>
      </div>

      {/* Right column — desktop only */}
      <div className="hidden lg:flex flex-col gap-5 w-72 flex-shrink-0">
        <div>
          <h3 className="text-white font-bold text-base mb-4">Prize pool</h3>
          <PrizePoolCard prizePool={prizePool} />
        </div>
        <div>
          <h3 className="text-white font-bold text-base mb-4">Organiser</h3>
          <OrganiserCard organiser={organiser} />
        </div>
      </div>
    </div>
  );
}

function PrizePoolCard({ prizePool }: { prizePool: typeof tournamentDetail.prizePool }) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ backgroundColor: '#021a0d', border: '1px solid #0a2d14' }}
    >
      {/* Total */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ backgroundColor: '#0a2d14', background: 'linear-gradient(135deg, #4D5A53, #182920)', }}
      >
        <span
          className="text-xs font-semibold text-white"
        >
          Total Tournament Prize
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-white font-bold text-sm">
            {prizePool.total.toLocaleString()}
          </span>
          <span>🪙</span>
        </div>
      </div>

      {/* Prizes */}
      <div>
        {prizePool.prizes.map(({ position, amount, color }) => (
          <div
            key={position}
            className="flex items-center justify-between px-4"
            style={{
              height: '45px',
              backgroundColor: 'rgba(255, 255, 255, 0.10)',
              borderBottom: '1px solid #001208',
            }}
          >
            <div className="flex items-center gap-2">
              <Trophy size={14} className="text-gray-400" />
              <span className="text-gray-300 text-xs">{position}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm" style={{ color }}>
                {amount.toLocaleString()}
              </span>
              <span>🪙</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function OrganiserCard({ organiser }: { organiser: typeof tournamentDetail.organiser }) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ backgroundColor: '#021a0d', border: '1px solid #0a2d14' }}
    >
      {/* Header row */}
      <div
        className="px-4"
        style={{
          height: '45px',
          backgroundColor: 'rgba(255, 255, 255, 0.10)',
          borderBottom: '1px solid #001208',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #4D5A53, #182920)',

        }}
      >
        <p className="text-xs text-white">
          Organiser's Details and contact
        </p>
      </div>

      {/* Organiser info */}
      <div className="flex items-center gap-3 px-4 py-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-black flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #4C1D95, #7C3AED)' }}
        >
          GS
        </div>
        <div>
          <p className="text-white text-xs font-bold">{organiser.name}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Mail size={10} className="text-gray-500" />
            <p className="text-gray-400 text-[11px]">{organiser.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}// ─── Lobbies Tab ──────────────────────────────────────────
function LobbiesTab() {
  const [activeRound, setActiveRound] = useState('Round 1');
  const rounds = ['Round 1', 'Round2', 'Round 3'];
  const { lobbies } = tournamentDetail;

  return (
    <div className="space-y-4">
      {/* Round selector */}
      <div className="flex gap-2">
        {rounds.map((round) => (
          <button
            key={round}
            onClick={() => setActiveRound(round)}
            className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={{
              backgroundColor: activeRound === round ? '#003B1F' : 'transparent',
              color: activeRound === round ? '#0CF285' : '#6b7280',
              border: `1px solid ${activeRound === round ? '#0CF285' : '#1f4d2a'}`,
            }}
          >
            {round}
          </button>
        ))}
      </div>

      {/* Lobbies grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {lobbies.map((lobby) => (
          <div
            key={lobby.id}
            className="p-4 rounded-xl"
            style={{ backgroundColor: '#021a0d', border: '1px solid #0a2d14' }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white text-sm font-bold mb-2">{lobby.name}</p>
                <div className="flex items-center gap-1.5">
                  <Clock size={11} className="text-gray-500" />
                  <p className="text-gray-500 text-[11px]">{lobby.status}</p>
                </div>
              </div>
              <button
                className="text-[11px] font-bold uppercase tracking-wide hover:opacity-80 transition-opacity whitespace-nowrap"
                style={{ color: '#0CF285' }}
              >
                View Participants
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Participants Tab ─────────────────────────────────────
function ParticipantsTab() {
  const participants = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: ['AlphaWolf', 'ShadowBlade', 'NightHunter', 'ThunderStrike', 'DarkPhoenix', 'FirestormX', 'BladeRunner', 'NeonFox', 'SilverArrow', 'GhostRider', 'IronClad', 'CrimsonHawk'][i],
    uid: `GH${100000 + i * 12847}`,
    rank: i + 1,
  }));

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: '1px solid #0a2d14' }}
    >
      {participants.map((p, i) => (
        <div
          key={p.id}
          className="flex items-center gap-3 px-4 py-3"
          style={{
            backgroundColor: '#021a0d',
            borderBottom: i < participants.length - 1 ? '1px solid #0a2d14' : 'none',
          }}
        >
          <span className="text-gray-500 text-xs font-bold w-6 text-center">#{p.rank}</span>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ backgroundColor: '#0a2d14' }}
          >
            {p.name[0]}
          </div>
          <div>
            <p className="text-white text-xs font-semibold">{p.name}</p>
            <p className="text-gray-500 text-[10px]">{p.uid}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Rules Tab ────────────────────────────────────────────
function RulesTab() {
  return (
    <div className="space-y-5">
      {[
        { title: 'Fair Play', desc: 'All participants must adhere to fair play standards. Any use of cheats, hacks, or exploits will result in immediate disqualification.' },
        { title: 'Punctuality', desc: 'Players must check in 10 minutes before their match. Failure to check in on time may result in a forfeit.' },
        { title: 'Communication', desc: 'Players must be reachable via the in-game lobby system. Ensure notifications are enabled.' },
        { title: 'Conduct', desc: 'Respectful behaviour is mandatory. Toxic behaviour, harassment, or abuse toward other players or staff will not be tolerated.' },
        { title: 'Disputes', desc: 'Any disputes must be reported within 15 minutes of match completion with supporting evidence (screenshots/video).' },
      ].map(({ title, desc }) => (
        <div key={title}>
          <p className="text-sm font-bold mb-1" style={{ color: '#0CF285' }}>{title}</p>
          <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────
export default function TournamentDetailPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const detail = tournamentDetail;

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'participants', label: 'Participants' },
    { key: 'lobbies', label: 'Lobbies' },
    { key: 'leaderboard', label: 'Leaderboard' },
    { key: 'rules', label: 'Rules' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#001208' }}>
      <Header />

      <div className="flex pt-14">
        <Sidebar />

        <main className="flex-1 lg:ml-52 min-w-0">
          <div className="px-6 py-4 lg:px-16 lg:py-6 pb-36 lg:pb-28 max-w-5xl">
            {/* Back + Share */}
            <div className="flex items-center justify-between mb-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-gray-400 text-xs hover:text-white transition-colors"
              >
                <ChevronLeft size={14} />
                Back
              </Link>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Share2 size={16} />
              </button>
            </div>

            {/* ── Banner ── */}
            <div className="relative rounded-2xl overflow-hidden mb-5" style={{ height: '200px' }}>
              <Image
                src="/images/tournament.jpg"
                alt="Tournament Banner"
                fill
                className="object-cover object-top"
                priority
              />
              {/* dark overlay */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />

              {/* Status badge — top left */}
              <div
                className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md px-2.5 py-1"
                style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                <span className="text-orange-300 text-[10px] font-semibold">
                  {detail.status}
                </span>
              </div>

              {/* Participant count — top right */}
              <div
                className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md px-2.5 py-1"
                style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
              >
                <Users size={10} className="text-white/70" />
                <span className="text-white text-[10px] font-medium">
                  {detail.participants.current}/{detail.participants.max}
                </span>
              </div>
            </div>

            {/* ── Title row ── */}
            <div className="flex items-start justify-between mb-2">
              <div>
                <h1 className="text-white font-black text-xl leading-tight mb-0.5">
                  {detail.name}
                </h1>
                <p className="text-gray-400 text-xs tracking-wide">BY {detail.organiser.name}</p>
              </div>
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white text-xs font-black flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #4C1D95, #7C3AED)', border: '2px solid #3b0764' }}
              >
                GS
              </div>
            </div>

            {/* ── Tags ── */}
            <div className="flex items-center gap-2 mb-5">
              {[detail.game, `Entry-${detail.entryFee}`].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-3 py-1 rounded-md"
                  style={{ backgroundColor: '#0a2d14', color: '#fffff', border: '1px solid #0f3d1a' }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* ── Tabs ── */}
            <div
              className="flex mb-6 overflow-x-auto no-scrollbar"
              style={{ borderBottom: '1px solid #0a2d14' }}
            >
              {tabs.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className="flex-shrink-0 px-4 py-2.5 text-xs font-semibold transition-all relative whitespace-nowrap"
                  style={{
                    color: activeTab === key ? '#0CF285' : '#6b7280',
                    borderBottom: activeTab === key ? '2px solid #0CF285' : '2px solid transparent',
                    marginBottom: '-1px',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* ── Tab content ── */}
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'lobbies' && <LobbiesTab />}
            {activeTab === 'participants' && <ParticipantsTab />}
            {activeTab === 'rules' && <RulesTab />}
            {activeTab === 'leaderboard' && (
              <div className="text-center py-16">
                <p className="text-gray-500 text-sm">Leaderboard will be available after the tournament begins.</p>
              </div>
            )}

            {/* ── More tournaments — mobile only ── */}
            <section className="mt-8 lg:hidden">
              <h3 className="text-white font-bold text-sm mb-3">More tournaments for you</h3>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {detail.moreTournaments.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl overflow-hidden flex-shrink-0"
                    style={{ width: '160px', backgroundColor: '#021a0d', border: '1px solid #0a2d14' }}
                  >
                    <div
                      className="h-20 relative"
                      style={{ background: 'linear-gradient(135deg, #1e3a5f, #0c1f3a)' }}
                    >
                      <div className="absolute top-2 left-2">
                        <span
                          className="text-[9px] font-semibold px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: 'rgba(12,242,133,0.2)', color: '#0CF285' }}
                        >
                          Registration Open
                        </span>
                      </div>
                      <div className="absolute top-2 right-2 flex items-center gap-0.5">
                        <Users size={8} className="text-white/60" />
                        <span className="text-white text-[9px]">
                          {t.participants.current}/{t.participants.max}
                        </span>
                      </div>
                    </div>
                    <div className="p-2.5">
                      <p className="text-white text-xs font-bold truncate">{t.name}</p>
                      <p className="text-gray-500 text-[10px]">By {t.organizer}</p>
                      <div className="flex gap-1 mt-1.5 flex-wrap">
                        {[t.game, t.mode, `Entry-${t.entryFee}`].map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: '#0a2d14', color: '#9ca3af' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-gray-500 text-[10px] mt-1.5">{t.startDate}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-gray-400 text-[10px]">Prize Pool:</span>
                        <span className="text-[10px] font-bold" style={{ color: '#0CF285' }}>
                          {t.prizePool}
                        </span>
                        <span className="text-[10px]">🪙</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* ── Sticky JOIN button ── */}
      {/* Mobile — full width sticky bar */}
      <div
        className="fixed bottom-16 left-0 right-0 px-4 py-3 lg:hidden z-40"
        style={{ backgroundColor: '#001208', borderTop: '1px solid #0a2d14' }}
      >
        <button
          className="w-full py-3.5 rounded-xl font-black text-sm text-white tracking-widest uppercase transition-all hover:opacity-90 active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #00C853, #00A155)',
            boxShadow: '0 4px 24px rgba(0,161,85,0.4)',
          }}
        >
          Join Tournament
        </button>
      </div>

      {/* Desktop — floating bottom right */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-40">
        <button
          className="py-3.5 px-8 rounded-xl font-black text-sm text-white tracking-widest uppercase transition-all hover:opacity-90 active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #00C853, #00A155)',
            boxShadow: '0 4px 24px rgba(0,161,85,0.4)',
          }}
        >
          Join Tournament
        </button>
      </div>

      <BottomNav />
    </div>
  );
}