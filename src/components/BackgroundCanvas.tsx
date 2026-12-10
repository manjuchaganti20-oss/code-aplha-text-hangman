const FLOATING_LETTERS = [
  { char: 'A', left: '6%', top: '14%', delay: '0s', duration: '11s', size: 'text-3xl' },
  { char: 'Q', left: '16%', top: '72%', delay: '1.5s', duration: '13s', size: 'text-2xl' },
  { char: 'Z', left: '28%', top: '26%', delay: '3s', duration: '10s', size: 'text-4xl' },
  { char: 'M', left: '44%', top: '82%', delay: '0.8s', duration: '14s', size: 'text-3xl' },
  { char: 'K', left: '62%', top: '12%', delay: '2.2s', duration: '12s', size: 'text-2xl' },
  { char: 'X', left: '76%', top: '64%', delay: '4s', duration: '11s', size: 'text-4xl' },
  { char: 'E', left: '88%', top: '24%', delay: '1.2s', duration: '13s', size: 'text-3xl' },
  { char: 'W', left: '92%', top: '78%', delay: '2.8s', duration: '10s', size: 'text-2xl' },
];

const PARTICLES = [
  { left: '10%', top: '35%', size: 'w-2 h-2', delay: '0s', color: 'bg-cyan-400/40' },
  { left: '22%', top: '58%', size: 'w-2.5 h-2.5', delay: '1.4s', color: 'bg-purple-400/40' },
  { left: '38%', top: '18%', size: 'w-1.5 h-1.5', delay: '2.6s', color: 'bg-pink-400/40' },
  { left: '54%', top: '48%', size: 'w-2 h-2', delay: '0.7s', color: 'bg-blue-400/40' },
  { left: '69%', top: '78%', size: 'w-2.5 h-2.5', delay: '3.1s', color: 'bg-cyan-400/40' },
  { left: '83%', top: '42%', size: 'w-2 h-2', delay: '1.9s', color: 'bg-pink-400/40' },
  { left: '48%', top: '10%', size: 'w-1.5 h-1.5', delay: '2.2s', color: 'bg-purple-400/40' },
  { left: '7%', top: '86%', size: 'w-2 h-2', delay: '0.4s', color: 'bg-blue-400/40' },
];

interface BackgroundCanvasProps {
  reducedMotion: boolean;
}

export function BackgroundCanvas({ reducedMotion }: BackgroundCanvasProps) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      {/* Animated gradient mesh canvas */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-indigo-100 via-sky-50 to-pink-100 dark:from-[#0a061e] dark:via-[#0d1638] dark:to-[#1d0b2f] ${
          reducedMotion ? '' : 'animate-gradient-shift'
        }`}
      />

      {/* Soft ambient gradient orbs */}
      <div className="absolute -top-36 -left-32 w-[480px] h-[480px] rounded-full bg-purple-400/25 dark:bg-purple-600/25 blur-3xl" />
      <div className="absolute top-1/3 -right-28 w-[440px] h-[440px] rounded-full bg-cyan-400/25 dark:bg-cyan-500/20 blur-3xl" />
      <div className="absolute -bottom-36 left-1/3 w-[460px] h-[460px] rounded-full bg-pink-400/20 dark:bg-pink-600/20 blur-3xl" />

      {/* Floating decorative alphabet letters & glowing particles */}
      {!reducedMotion && (
        <>
          {FLOATING_LETTERS.map((item) => (
            <span
              key={item.char}
              style={{
                left: item.left,
                top: item.top,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
              className={`absolute font-mono font-bold ${item.size} text-indigo-500/20 dark:text-cyan-300/20 animate-float-letter`}
            >
              {item.char}
            </span>
          ))}

          {PARTICLES.map((particle, idx) => (
            <span
              key={idx}
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
              }}
              className={`absolute rounded-full ${particle.size} ${particle.color} animate-float-particle`}
            />
          ))}
        </>
      )}
    </div>
  );
}
