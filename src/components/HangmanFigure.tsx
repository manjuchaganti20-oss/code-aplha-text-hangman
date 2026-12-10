import { GameStatus, MAX_INCORRECT_GUESSES } from '../game/hangman';

interface HangmanFigureProps {
  incorrectCount: number;
  status: GameStatus;
}

const PART_LABELS = [
  'Empty gallows',
  'Head drawn',
  'Head and torso drawn',
  'Head, torso, and left arm drawn',
  'Head, torso, and both arms drawn',
  'Head, torso, both arms, and left leg drawn',
  'Complete stick figure drawn',
] as const;

export function HangmanFigure({ incorrectCount, status }: HangmanFigureProps) {
  const clampedCount = Math.max(0, Math.min(MAX_INCORRECT_GUESSES, incorrectCount));
  const figureStroke = status === 'LOST' ? '#be123c' : '#0f172a';
  const gallowsStroke = '#64748b';
  const stageLabel = PART_LABELS[clampedCount];

  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
        <span>Hangman Figure</span>
        <span className="tabular-nums">
          {clampedCount} / {MAX_INCORRECT_GUESSES}
        </span>
      </div>

      <div className="flex-1 min-h-[220px] md:h-80 bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col items-center justify-between">
        <svg
          viewBox="0 0 200 220"
          role="img"
          aria-label={`Hangman stick figure: ${stageLabel} (${clampedCount} of ${MAX_INCORRECT_GUESSES} incorrect guesses)`}
          className="w-full max-w-[180px] h-auto max-h-[235px]"
        >
          {/* Gallows structure */}
          <g
            stroke={gallowsStroke}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <line x1="24" y1="202" x2="116" y2="202" />
            <line x1="56" y1="202" x2="56" y2="22" />
            <line x1="56" y1="22" x2="140" y2="22" />
            <line x1="56" y1="50" x2="84" y2="22" />
            <line x1="140" y1="22" x2="140" y2="48" />
          </g>

          {/* Stick figure parts (1 through 6) */}
          <g
            stroke={figureStroke}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <circle
              cx="140"
              cy="66"
              r="18"
              className={`transition-opacity duration-200 ${
                clampedCount >= 1 ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <line
              x1="140"
              y1="84"
              x2="140"
              y2="138"
              className={`transition-opacity duration-200 ${
                clampedCount >= 2 ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <line
              x1="140"
              y1="98"
              x2="114"
              y2="122"
              className={`transition-opacity duration-200 ${
                clampedCount >= 3 ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <line
              x1="140"
              y1="98"
              x2="166"
              y2="122"
              className={`transition-opacity duration-200 ${
                clampedCount >= 4 ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <line
              x1="140"
              y1="138"
              x2="118"
              y2="176"
              className={`transition-opacity duration-200 ${
                clampedCount >= 5 ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <line
              x1="140"
              y1="138"
              x2="162"
              y2="176"
              className={`transition-opacity duration-200 ${
                clampedCount >= 6 ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </g>
        </svg>

        <p className="text-xs text-slate-500 text-center">{stageLabel}</p>
      </div>
    </div>
  );
}
