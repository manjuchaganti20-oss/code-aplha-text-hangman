import { RippleButton } from './RippleButton';

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
] as const;

interface VirtualKeyboardProps {
  correctLetters: string[];
  incorrectLetters: string[];
  disabled: boolean;
  onGuess: (letter: string) => void;
}

export function VirtualKeyboard({
  correctLetters,
  incorrectLetters,
  disabled,
  onGuess,
}: VirtualKeyboardProps) {
  return (
    <div
      aria-label="Virtual Keyboard"
      className="rounded-2xl p-4 sm:p-5 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg shadow-indigo-950/5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
        <span>Interactive Keyboard (or type A–Z)</span>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-emerald-700 dark:text-emerald-300">Correct</span>
          <span aria-hidden="true">·</span>
          <span className="text-rose-700 dark:text-rose-300 line-through">Missed</span>
        </div>
      </div>

      <div className="flex flex-col gap-2" role="group" aria-label="Alphabet keyboard">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center justify-center gap-1.5 sm:gap-2">
            {row.map((letter) => {
              const isCorrect = correctLetters.includes(letter);
              const isIncorrect = incorrectLetters.includes(letter);
              const isGuessed = isCorrect || isIncorrect;
              const upper = letter.toUpperCase();

              let keyStyle =
                'bg-white/90 dark:bg-white/12 border-slate-300/80 dark:border-white/20 text-slate-900 dark:text-white hover:border-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-500/20 hover:-translate-y-0.5 active:scale-95 cursor-pointer shadow-sm';
              let statusText = 'available';

              if (isCorrect) {
                keyStyle =
                  'bg-emerald-500/20 dark:bg-emerald-500/25 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold cursor-default shadow-[0_0_12px_rgba(16,185,129,0.25)]';
                statusText = 'correct';
              } else if (isIncorrect) {
                keyStyle =
                  'bg-rose-500/15 dark:bg-rose-500/20 border-rose-400/60 text-rose-700 dark:text-rose-300 line-through opacity-65 cursor-default';
                statusText = 'incorrect';
              } else if (disabled) {
                keyStyle =
                  'bg-slate-200/60 dark:bg-white/5 border-slate-300/40 dark:border-white/10 text-slate-400 dark:text-slate-500 cursor-default';
              }

              return (
                <RippleButton
                  key={letter}
                  type="button"
                  silent
                  disabled={isGuessed || disabled}
                  onClick={() => onGuess(letter)}
                  aria-label={`Letter ${upper}, ${statusText}`}
                  aria-pressed={isGuessed}
                  className={`flex-1 max-w-[46px] min-h-[44px] rounded-xl border font-mono text-sm sm:text-base font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 select-none ${keyStyle}`}
                >
                  {upper}
                </RippleButton>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
