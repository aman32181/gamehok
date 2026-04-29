import { ArrowRight } from 'lucide-react';
import { Scrim } from '@/lib/mockData';

interface ScrimCardProps {
  scrim: Scrim;
}

export default function ScrimCard({ scrim }: ScrimCardProps) {
  return (
    <div
      className="rounded-xl p-4 flex flex-col gap-3 flex-1 min-w-[160px] max-w-[240px]"
      style={{
        background: 'linear-gradient(180deg, #4D5A53 0%, #182920 100%)',
        border: '1px solid #002E14',
      }}
    >
      {/* Logo */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden text-white text-xs font-black"
        style={{ backgroundColor: scrim.logoImage ? 'transparent' : scrim.logoBg }}
      >
        {scrim.logoImage ? (
          <img
            src={scrim.logoImage}
            alt={`${scrim.organizer} logo`}
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          scrim.logoChar
        )}
      </div>

      {/* Name + Organizer */}
      <div>
        <h4 className="text-white font-bold text-sm leading-tight">{scrim.name}</h4>
        <p className="text-gray-500 text-[11px] mt-0.5">By {scrim.organizer}</p>
      </div>

      {/* Description */}
      <p className="text-gray-400 text-[11px] leading-relaxed flex-1">
        {scrim.description}
      </p>

      {/* CTA */}
      <button
        className="flex items-center gap-1 text-xs font-semibold transition-colors hover:gap-2 duration-200"
        style={{ color: '#0CF285' }}
      >
        Explore scrims
        <ArrowRight size={12} />
      </button>
    </div>
  );
}