import React, { useId } from 'react';

interface HoneyBeeSpriteProps {
  className?: string;
  flipX?: boolean;
}

/**
 * Detailed vector honey bee with animated translucent wings.
 */
export const HoneyBeeSprite: React.FC<HoneyBeeSpriteProps> = ({
  className = 'w-11 h-11',
  flipX = false,
}) => {
  const uid = useId();
  const abdomenGradId = `beeAbdomen-${uid}`;
  const wingGradId = `beeWing-${uid}`;

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flipX ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={abdomenGradId} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F5C451" />
          <stop offset="65%" stopColor="#D99B26" />
          <stop offset="100%" stopColor="#8C5308" />
        </radialGradient>
        <radialGradient id={wingGradId} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="70%" stopColor="#F3EFE4" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#D9E8EE" stopOpacity="0.4" />
        </radialGradient>
      </defs>

      {/* Soft drop shadow */}
      <ellipse cx="42" cy="54" rx="16" ry="5" fill="#162B1F" fillOpacity="0.16" />

      {/* Back legs */}
      <path
        d="M36 46L30 55L26 57M42 47L40 57L37 59M47 45L51 54L55 55"
        stroke="#23180F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left fluttering wing */}
      <g className="bee-wing-left">
        <ellipse
          cx="31"
          cy="24"
          rx="13"
          ry="7.5"
          transform="rotate(-28 31 24)"
          fill={`url(#${wingGradId})`}
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1"
        />
        <path
          d="M25 22C29 24 33 26 37 28"
          stroke="#1F3A2B"
          strokeOpacity="0.22"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      {/* Right fluttering wing */}
      <g className="bee-wing-right">
        <ellipse
          cx="46"
          cy="23"
          rx="14"
          ry="8"
          transform="rotate(24 46 23)"
          fill={`url(#${wingGradId})`}
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1"
        />
        <path
          d="M40 27C44 25 49 23 53 21"
          stroke="#1F3A2B"
          strokeOpacity="0.22"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      {/* Abdomen (striped honey-gold body) */}
      <ellipse cx="46" cy="40" rx="14" ry="9.5" fill={`url(#${abdomenGradId})`} />
      <path
        d="M39 32.2C37.2 36.8 37.2 43.2 39 47.8"
        stroke="#23180F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M45.5 30.8C43.8 36.4 43.8 43.6 45.5 49.2"
        stroke="#23180F"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M52 32.4C50.6 37 50.6 43 52 47.6"
        stroke="#23180F"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Stinger tip */}
      <path d="M59.5 40L63.5 40.5L59.5 42Z" fill="#23180F" />

      {/* Fuzzy Thorax */}
      <ellipse cx="32" cy="39" rx="7.5" ry="7.2" fill="#3B2918" />
      <ellipse cx="32" cy="37.5" rx="5.5" ry="4.6" fill="#C98A1C" fillOpacity="0.55" />

      {/* Head */}
      <circle cx="23.5" cy="39" r="5.2" fill="#23180F" />
      <ellipse cx="22.5" cy="37.5" rx="1.6" ry="2.2" fill="#4A392B" />

      {/* Antennae */}
      <path
        d="M21 35C18 30 14.5 29 12.5 30.5M23.5 34.2C22 29 20 26.5 17.5 26.5"
        stroke="#23180F"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Animated honey bees flying across the Hero apiary scene.
 */
export const HeroFlyingBees: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    aria-hidden="true"
  >
    {/* Bee 1: Gliding near upper-right sunlit area */}
    <div className="absolute top-[16%] right-[12%] sm:right-[18%] bee-flight-a">
      <div className="bee-hover">
        <HoneyBeeSprite className="w-11 h-11 sm:w-14 sm:h-14 drop-shadow-md" />
      </div>
    </div>

    {/* Bee 2: Flying across mid-right near the honey dipper photo */}
    <div className="absolute top-[46%] right-[6%] sm:right-[24%] bee-flight-b">
      <div className="bee-hover">
        <HoneyBeeSprite className="w-9 h-9 sm:w-12 sm:h-12 drop-shadow-md" flipX />
      </div>
    </div>

    {/* Bee 3: Smaller distant bee near top-center */}
    <div className="hidden sm:block absolute top-[24%] left-[52%] bee-flight-c">
      <HoneyBeeSprite className="w-8 h-8 opacity-90 drop-shadow-sm" flipX />
    </div>

    {/* Bee 4: Gentle lower-right bee */}
    <div className="hidden md:block absolute bottom-[18%] right-[14%] bee-flight-a">
      <HoneyBeeSprite className="w-10 h-10 opacity-95 drop-shadow-md" />
    </div>
  </div>
);

/**
 * Compact animated bee overlay for product and farm photos.
 */
export const PhotoFlyingBees: React.FC<{ variant?: 'product' | 'farm' }> = ({
  variant = 'product',
}) => (
  <div
    className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    aria-hidden="true"
  >
    <div
      className={
        variant === 'product'
          ? 'absolute top-4 right-6 bee-flight-c'
          : 'absolute top-8 right-10 bee-flight-b'
      }
    >
      <div className="bee-hover">
        <HoneyBeeSprite
          className={variant === 'product' ? 'w-9 h-9 drop-shadow-md' : 'w-11 h-11 drop-shadow-md'}
        />
      </div>
    </div>

    <div
      className={
        variant === 'product'
          ? 'absolute bottom-6 left-5 bee-flight-a'
          : 'absolute bottom-14 left-8 bee-flight-c'
      }
    >
      <HoneyBeeSprite
        className={variant === 'product' ? 'w-8 h-8 opacity-95 drop-shadow-sm' : 'w-10 h-10 drop-shadow-md'}
        flipX
      />
    </div>
  </div>
);
