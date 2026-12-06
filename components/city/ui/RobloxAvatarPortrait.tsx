"use client";

export function RobloxAvatarPortrait({ size = 44 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative rounded-xl overflow-hidden border border-sky-400/40 bg-gradient-to-b from-slate-800 to-slate-950 shrink-0 shadow-md flex items-center justify-center"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <defs>
          <linearGradient id="avatar-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e2d5c" />
            <stop offset="100%" stopColor="#0b1124" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="url(#avatar-bg)" />

        {/* Hoodie Shoulders */}
        <path
          d="M10 64 C10 48, 20 44, 32 44 C44 44, 54 48, 54 64 Z"
          fill="#141b2d"
        />
        {/* Cyan Chest Emblem */}
        <polygon
          points="42,50 46,52.5 46,57 42,59.5 38,57 38,52.5"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.6"
        />
        {/* Neck */}
        <rect x="27" y="38" width="10" height="8" rx="3" fill="#df9e74" />
        {/* Blocky Rounded Roblox Head */}
        <rect x="17" y="14" width="30" height="28" rx="6" fill="#df9e74" />
        {/* Expressive Roblox Eyes */}
        <ellipse cx="26" cy="27" rx="2.3" ry="3.1" fill="#0f172a" />
        <ellipse cx="38" cy="27" rx="2.3" ry="3.1" fill="#0f172a" />
        <circle cx="26.8" cy="25.8" r="0.9" fill="#ffffff" />
        <circle cx="38.8" cy="25.8" r="0.9" fill="#ffffff" />
        {/* Eyebrows */}
        <path
          d="M22.5 22 Q26 20.5 29.5 22 M34.5 22 Q38 20.5 41.5 22"
          stroke="#18181b"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Smile */}
        <path
          d="M26 33.5 Q32 38.5 38 33.5"
          stroke="#18181b"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Spiky Tousled Black Roblox Hair */}
        <path
          d="M15 22 C15 11, 22 7, 32 7 C42 7, 49 11, 49 22 L46 19 L42 15 L37 18 L32 13 L26 18 L21 15 L17 19 Z"
          fill="#141418"
        />
        <polygon points="22,10 26,3 31,10" fill="#141418" />
        <polygon points="30,9 35,2 39,10" fill="#141418" />
        <polygon points="38,11 44,5 46,13" fill="#141418" />
      </svg>
    </div>
  );
}
