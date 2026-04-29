import Link from 'next/link';
import { Users } from 'lucide-react';
import { Tournament } from '@/lib/mockData';
import Image from 'next/image';
import tournamentBanner from '@/public/images/tournament.jpg'

interface TournamentCardProps {
  tournament: Tournament;
}

const gameColors: Record<string, { from: string; to: string }> = {
  BGMI: { from: '#1e1b4b', to: '#312e81' },
  FREEFIRE: { from: '#431407', to: '#7c2d12' },
  VALORANT: { from: '#450a0a', to: '#7f1d1d' },
  COD: { from: '#1a2e1a', to: '#14532d' },
};

export default function TournamentCard({ tournament }: TournamentCardProps) {
  const colors = gameColors[tournament.game] || { from: '#1e1b4b', to: '#312e81' };

  return (
    <Link href={`/tournament/${tournament.id}`}>
      <div
        className="rounded-xl overflow-hidden cursor-pointer group transition-transform hover:scale-[1.02] duration-200"
        style={{
          backgroundColor: 'transparent',
          border: '1px solid #0a2d14',
          minWidth: '220px',
        }}
      >
        {/* Banner image area */}
        <div
          className="relative h-32 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${colors.from}, ${colors.to})`,
          }}
        >
          {/* Add this — image fills the banner */}
          <Image
            src={tournamentBanner}
            alt="Tournament Banner"
            fill
            className="object-cover"
          />

          {/* Dark overlay so badges remain readable */}
          <div className="absolute inset-0 bg-black/40" />
          {/* Decorative overlay elements to mimic game banner */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
            }}
          />

          {/* Status badge - top left */}
          <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-md px-2 py-1">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: '#0CF285' }}
            />
            <span className="text-white text-[10px] font-semibold">{tournament.status}</span>
          </div>

          {/* Participants badge - top right */}
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-md px-2 py-1">
            <Users size={10} className="text-white/70" />
            <span className="text-white text-[10px] font-medium">
              {tournament.participants.current}/{tournament.participants.max}
            </span>
          </div>

          {/* Game organiser badge - bottom right */}
          <div
            className="absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-black text-white"
            style={{ background: 'linear-gradient(135deg, #4C1D95, #7C3AED)' }}
          >
            GS
          </div>
        </div>

        {/* Card content */}
        <div className="p-3">
          <h3 className="text-white font-bold text-sm mb-1.5">{tournament.name}</h3>

          {/* Tags */}
          <div className="flex items-center gap-1.5 flex-wrap mb-2">
            {tournament.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'transparent',
                  color: '#9ca3af',
                  border: '1px solid #0f3d1a',
                }}
              >
                {tag === 'Entry-Free' ? (
                  <span className="flex items-center gap-1">
                    {tag}
                    <span style={{ color: '#0CF285' }}>●</span>
                  </span>
                ) : (
                  tag
                )}
              </span>
            ))}
          </div>

          {/* Prize pool */}
          <div className="flex items-center gap-1">
            <span className="text-white/50 text-[11px]">Prize Pool:</span>
            <span className="font-bold text-[11px]" style={{ color: '#0CF285' }}>
              {tournament.prizePool.toLocaleString()}
            </span>
            <span className="text-xs">🪙</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
