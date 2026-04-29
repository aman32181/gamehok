import Image from 'next/image';
import { user } from '@/lib/mockData';
import starImage from '@/public/images/star.webp';

export default function SocialStarBanner() {
  const stats = [
    { label: 'Posts', icon: '📝' },
    { label: 'Followers', icon: '👥' },
    { label: 'Likes', icon: '❤️' },
  ];

  return (
    <div
      className="relative rounded-xl overflow-hidden p-4 lg:p-5"
      style={{
        background: 'linear-gradient(135deg, #00A155 0%, #007a3d 40%, #003B1F 100%)',
      }}
    >
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #ffffff 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative flex items-center justify-between">
        {/* Text content */}
        <div className="flex-1">
          <h2
            className="text-white font-bold leading-8"
            style={{ fontSize: '24px', fontFamily: 'Inter' }}
          >
            Be the Gamehok's <span className="text-orange-500">Social Star</span>
          </h2>
          <p
            className="text-white/70 mt-1 mb-4"
            style={{ fontSize: '14px', fontFamily: 'Inter', fontWeight: 600, lineHeight: '20px' }}
          >
            Earn rewards by levelling up your social game
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-4">
            {stats.map(({ label, icon }) => (
              <div key={label} className="flex flex-col items-center">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center mb-1"
                  style={{ backgroundColor: 'rgba(0,0,0,0.25)' }}
                >
                  <span className="text-sm">{icon}</span>
                </div>
                <span className="text-white/60 text-[10px]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Star icon */}
        <div className="flex-shrink-0">
          <Image
            src={starImage}
            alt="Social Star"
            width={100}
            height={100}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}