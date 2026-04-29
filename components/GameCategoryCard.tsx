import { Game } from '@/lib/mockData';
import Image from 'next/image';
import valorantImage from '@/public/images/valorant.png';
import bgmiImage from '@/public/images/bgmi.png';
import codImage from '@/public/images/callOfDuty.png';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import freeFireImage from '@/public/images/freeFire.png';


interface GameCategoryCardProps {
  game: Game;
}

const gameImages: Record<string, StaticImport> = {
  BGMI: bgmiImage,
  'CALL OF DUTY': codImage,
  FREEFIRE:freeFireImage,
  VALORANT:valorantImage,
};

const gameGradients: Record<string, string> = {
  VALORANT: 'linear-gradient(160deg, #7f1d1d 0%, #1a0505 100%)',
  FREEFIRE: 'linear-gradient(160deg, #92400e 0%, #1a0a00 100%)',
  'CALL OF DUTY': 'linear-gradient(160deg, #1c2b1c 0%, #030a03 100%)',
  BGMI: 'linear-gradient(160deg, #1e3a5f 0%, #050d18 100%)',
  'PUBG MOBILE': 'linear-gradient(160deg, #78350f 0%, #1a0900 100%)',
};

const gameEmojis: Record<string, string> = {
  VALORANT: '🎯',
  FREEFIRE: '🔥',
  'PUBG MOBILE': '🎽',
};

export default function GameCategoryCard({ game }: GameCategoryCardProps) {
  const gradient = gameGradients[game.name] || 'linear-gradient(160deg, #1a2e1a 0%, #050d05 100%)';
  const image = gameImages[game.name];         // will be undefined for VALORANT, FREEFIRE etc.
  const emoji = gameEmojis[game.name] || '🎮'; // fallback for games without images

  return (
    <div
      className="relative rounded-xl overflow-hidden cursor-pointer group transition-transform hover:scale-[1.03] duration-200 flex-shrink-0"
      style={{
        background: gradient,
        border: `1px solid ${game.color}33`,
        width: '213px',
        height: '171px',
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity"
        style={{
          background: `radial-gradient(ellipse at 50% 30%, ${game.color} 0%, transparent 70%)`,
        }}
      />

      {/* Decorative line pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${game.color} 0px, ${game.color} 1px, transparent 1px, transparent 10px)`,
        }}
      />

      {/* Image or emoji */}
      <div className="absolute inset-0 flex items-center justify-center">
        {image ? (
          <Image
            src={image}
            alt={game.name}
            fill
            className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
          />
        ) : (
          <span className="text-4xl opacity-60 group-hover:opacity-80 transition-opacity select-none">
            {emoji}
          </span>
        )}
      </div>

      {/* Bottom gradient overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 h-12"
        style={{
          background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
        }}
      />

      {/* Game name */}
      <div className="absolute bottom-0 left-0 right-0 p-2.5">
        <p
          className="text-center font-black text-xs tracking-wider"
          style={{ color: 'white', textShadow: `0 0 10px ${game.color}` }}
        >
          {game.name}
        </p>
      </div>
    </div>
  );
}