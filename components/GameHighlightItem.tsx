import { Play } from 'lucide-react';
import { Highlight } from '@/lib/mockData';
import Image from 'next/image';
import codImage from '@/public/images/cod.png';
import bgmiImage from '@/public/images/bgmi.png';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';

interface GameHighlightItemProps {
  highlight: Highlight;
}

const highlightImages: Record<string, StaticImport> = {
  'Call of Duty': codImage,
  'BGMI Tournaments': bgmiImage,
};

const highlightColors: Record<string, { bg: string; accent: string }> = {
  'Call of Duty': { bg: '#1c2b1c', accent: '#2D7D46' },
  'BGMI Tournaments': { bg: '#1e3a5f', accent: '#1D4ED8' },
};

export default function GameHighlightItem({ highlight }: GameHighlightItemProps) {
  const colors = highlightColors[highlight.title] || { bg: '#1a2a1a', accent: '#00A155' };
  const image = highlightImages[highlight.title];

  return (
    <div className="px-10 flex flex-col gap-2 group cursor-pointer">
      {/* Thumbnail */}
      <div className="relative w-full h-[150px] rounded-lg overflow-hidden">

        {/* Gradient fallback background */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${colors.bg}, ${colors.accent}33)`,
          }}
        />

        {/* Image or emoji */}
        {image ? (
          <Image
            src={image}
            alt={highlight.title}
            fill
            className="object-cover opacity-70 group-hover:opacity-90 transition-opacity"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div className="text-2xl select-none">
              {highlight.title === 'Call of Duty' ? '💣' : '🎮'}
            </div>
          </div>
        )}

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#00A155' }}
          >
            <Play size={10} fill="white" className="text-white ml-0.5" />
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-1 right-1 bg-black/70 rounded px-1 py-0.5">
          <span className="text-white text-[9px] font-medium">{highlight.duration}</span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col justify-center gap-0.5 min-w-0">
        <p className="text-white text-xs font-semibold truncate leading-tight">
          {highlight.title}
        </p>
        <p className="text-gray-500 text-[10px] leading-tight line-clamp-2">
          {highlight.category}
        </p>
      </div>
    </div>
  );
}