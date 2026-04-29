'use client';

export default function BouncyBirdCard() {
  return (
    <div
      className="lg:hidden rounded-xl overflow-hidden relative"
      style={{
        background: 'linear-gradient(135deg, #065f46 0%, #047857 50%, #10b981 100%)',
        border: '1px solid #059669',
      }}
    >
      <div className="flex items-center justify-between p-4">
        {/* Left content */}
        <div className="flex-1">
          <p className="text-white/70 text-[10px] font-medium uppercase tracking-wider mb-1">
            Introducing
          </p>
          <h3 className="text-white font-black text-lg leading-tight mb-0.5">
            BOUNCY
          </h3>
          <h3
            className="font-black text-lg leading-tight mb-1"
            style={{ color: '#FFD700', textShadow: '0 0 10px rgba(255,215,0,0.5)' }}
          >
            BIRD
          </h3>
          <p className="text-white/80 text-xs mb-1">A game for everyone</p>
          <p className="text-white/60 text-[11px] flex items-center gap-1">
            Play daily, win weekly 🏆
          </p>
        </div>

        {/* Center: Bird mascot */}
        <div className="flex flex-col items-center mx-4">
          <div className="relative">
            {/* Bird body */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-4xl"
              style={{
                background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                boxShadow: '0 0 20px rgba(255,215,0,0.4)',
              }}
            >
              🐦
            </div>
            {/* Bounce animation dots */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              <div className="w-1 h-1 rounded-full bg-white/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <div className="w-1 h-1 rounded-full bg-white/40" />
            </div>
          </div>
        </div>

        {/* Play button */}
        <button
          className="flex-shrink-0 px-5 py-2.5 rounded-full font-bold text-sm text-white transition-transform hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #00A155, #007a3d)',
            boxShadow: '0 4px 15px rgba(0,161,85,0.4)',
          }}
        >
          Play
        </button>
      </div>
    </div>
  );
}
