interface UltimateHangmanFigureProps {
  incorrectCount: number;
  maxIncorrect: number;
  status: 'playing' | 'won' | 'lost';
  shakeKey: number;
  glowKey: number;
}

/**
 * Progressive 8-stage animated SVG Hangman drawing:
 * 1. Gallows, 2. Rope, 3. Head, 4. Body, 5. Left Arm, 6. Right Arm, 7. Left Leg, 8. Right Leg.
 * In 8-attempt Easy mode, stages 1..8 reveal one per mistake.
 * In 6-attempt Medium/Hard mode, gallows & rope draw at start and mistakes 1..6 draw stages 3..8.
 */
export function UltimateHangmanFigure({
  incorrectCount,
  maxIncorrect,
  status,
  shakeKey,
  glowKey,
}: UltimateHangmanFigureProps) {
  // Map mistakes to the 8 progressive stages
  const stage =
    maxIncorrect === 8
      ? Math.min(8, incorrectCount)
      : Math.min(8, incorrectCount + 2);

  const stageLabels = [
    'Ready to start',
    'Stage 1: Gallows drawn',
    'Stage 2: Rope drawn',
    'Stage 3: Head drawn',
    'Stage 4: Body drawn',
    'Stage 5: Left arm drawn',
    'Stage 6: Right arm drawn',
    'Stage 7: Left leg drawn',
    'Stage 8: Full figure complete',
  ];

  const gallowsColor =
    status === 'lost'
      ? 'stroke-rose-500 dark:stroke-rose-400'
      : 'stroke-indigo-700 dark:stroke-cyan-300';

  const bodyColor =
    status === 'lost'
      ? 'stroke-rose-600 dark:stroke-rose-400'
      : status === 'won'
      ? 'stroke-emerald-600 dark:stroke-emerald-400'
      : 'stroke-slate-900 dark:stroke-white';

  const strokeAnim = (visible: boolean, length: number) => ({
    strokeDasharray: length,
    strokeDashoffset: visible ? 0 : length,
    opacity: visible ? 1 : 0,
    transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease',
  });

  return (
    <div
      key={`fig-${shakeKey}`}
      className={`relative flex flex-col items-center justify-between rounded-2xl p-5 border backdrop-blur-xl transition-all duration-300 ${
        status === 'won'
          ? 'bg-emerald-500/10 border-emerald-400/50 shadow-[0_0_32px_rgba(16,185,129,0.28)]'
          : status === 'lost'
          ? 'bg-rose-500/10 border-rose-400/50 shadow-[0_0_28px_rgba(244,63,94,0.22)]'
          : glowKey > 0
          ? 'bg-white/75 dark:bg-white/8 border-cyan-400/50 dark:border-cyan-400/40 shadow-[0_0_26px_rgba(6,182,212,0.22)]'
          : 'bg-white/75 dark:bg-white/8 border-white/70 dark:border-white/15 shadow-lg shadow-indigo-950/5'
      } ${shakeKey > 0 ? 'animate-shake' : ''}`}
    >
      <div className="w-full flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
        <span>Hangman Figure</span>
        <span className="font-mono tabular-nums">
          Mistakes: {incorrectCount} / {maxIncorrect}
        </span>
      </div>

      <svg
        viewBox="0 0 220 230"
        role="img"
        aria-label={`Hangman illustration: ${stageLabels[stage]} (${incorrectCount} of ${maxIncorrect} incorrect guesses)`}
        className="w-full max-w-[215px] h-auto"
      >
        {/* Stage 1: Gallows (base, vertical post, top beam, diagonal brace) */}
        <g
          fill="none"
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={gallowsColor}
        >
          <line x1="26" y1="210" x2="122" y2="210" style={strokeAnim(stage >= 1, 100)} />
          <line x1="60" y1="210" x2="60" y2="24" style={strokeAnim(stage >= 1, 190)} />
          <line x1="60" y1="24" x2="152" y2="24" style={strokeAnim(stage >= 1, 96)} />
          <line x1="60" y1="54" x2="90" y2="24" style={strokeAnim(stage >= 1, 45)} />
        </g>

        {/* Stage 2: Rope */}
        <line
          x1="152"
          y1="24"
          x2="152"
          y2="52"
          fill="none"
          strokeWidth={3.5}
          strokeLinecap="round"
          className="stroke-amber-500 dark:stroke-amber-400"
          style={strokeAnim(stage >= 2, 32)}
        />

        {/* Stages 3–8: Stick figure */}
        <g
          fill="none"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={bodyColor}
        >
          {/* Stage 3: Head */}
          <circle
            cx="152"
            cy="72"
            r="20"
            style={strokeAnim(stage >= 3, 130)}
          />
          {/* Stage 4: Body */}
          <line
            x1="152"
            y1="92"
            x2="152"
            y2="148"
            style={strokeAnim(stage >= 4, 60)}
          />
          {/* Stage 5: Left Arm */}
          <line
            x1="152"
            y1="106"
            x2="124"
            y2="132"
            style={strokeAnim(stage >= 5, 42)}
          />
          {/* Stage 6: Right Arm */}
          <line
            x1="152"
            y1="106"
            x2="180"
            y2="132"
            style={strokeAnim(stage >= 6, 42)}
          />
          {/* Stage 7: Left Leg */}
          <line
            x1="152"
            y1="148"
            x2="128"
            y2="188"
            style={strokeAnim(stage >= 7, 50)}
          />
          {/* Stage 8: Right Leg */}
          <line
            x1="152"
            y1="148"
            x2="176"
            y2="188"
            style={strokeAnim(stage >= 8, 50)}
          />
        </g>
      </svg>

      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 text-center">
        {status === 'won'
          ? 'Word solved safely!'
          : status === 'lost'
          ? 'Game over — figure completed'
          : stageLabels[stage]}
      </p>
    </div>
  );
}
