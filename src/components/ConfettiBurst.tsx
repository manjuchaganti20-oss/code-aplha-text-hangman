import { useMemo } from 'react';

interface ConfettiBurstProps {
  active: boolean;
  reducedMotion: boolean;
}

const CONFETTI_COLORS = [
  '#a855f7',
  '#3b82f6',
  '#06b6d4',
  '#ec4899',
  '#10b981',
  '#f59e0b',
];

export function ConfettiBurst({ active, reducedMotion }: ConfettiBurstProps) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 42 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 2.38 + (idx % 5) * 1.3) % 98}%`,
        delay: `${(idx % 9) * 0.08}s`,
        duration: `${2.2 + (idx % 6) * 0.35}s`,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        drift: `${((idx % 2 === 0 ? 1 : -1) * (20 + (idx % 4) * 18))}px`,
        size: idx % 3 === 0 ? 'w-2.5 h-3.5' : 'w-2 h-2',
      })),
    []
  );

  if (!active || reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
    >
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={
            {
              left: piece.left,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              '--confetti-drift': piece.drift,
            } as React.CSSProperties
          }
          className={`absolute top-0 rounded-xs ${piece.size} animate-confetti`}
        />
      ))}
    </div>
  );
}
