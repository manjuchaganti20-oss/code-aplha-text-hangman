const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
] as const;

interface OnScreenKeyboardProps {
  correctLetters: string[];
  incorrectLetters: string[];
  disabled: boolean;
  onGuess: (letter: string) => void;
}

export function OnScreenKeyboard({
  correctLetters,
  incorrectLetters,
  disabled,
  onGuess,
}: OnScreenKeyboardProps) {
  return (
    <div
      aria-label="On-Screen Keyboard"
      className="border-b border-slate-200 pb-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-500">
        <span>Letter Board</span>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-emerald-700">Correct</span>
          <span aria-hidden="true">·</span>
          <span className="text-rose-700 line-through">Incorrect</span>
          <span aria-hidden="true">·</span>
          <span className="text-slate-600">Available</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5" role="group" aria-label="Alphabet keys">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center justify-center gap-1.5">
            {row.map((letter) => {
              const isCorrect = correctLetters.includes(letter);
              const isIncorrect = incorrectLetters.includes(letter);
              const isGuessed = isCorrect || isIncorrect;
              const upper = letter.toUpperCase();

              let keyClasses =
                'bg-white border-slate-300 text-slate-900 hover:bg-slate-100 hover:border-slate-400 cursor-pointer';
              let statusText = 'available';

              if (isCorrect) {
                keyClasses =
                  'bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold cursor-default';
                statusText = 'correct';
              } else if (isIncorrect) {
                keyClasses =
                  'bg-rose-50 border-rose-300 text-rose-700 line-through cursor-default opacity-80';
                statusText = 'incorrect';
              } else if (disabled) {
                keyClasses =
                  'bg-slate-50 border-slate-200 text-slate-400 cursor-default';
              }

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={isGuessed || disabled}
                  onClick={() => onGuess(letter)}
                  aria-label={`Letter ${upper}, ${statusText}`}
                  aria-pressed={isGuessed}
                  className={`flex-1 max-w-[44px] min-h-[40px] rounded-md border font-mono text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 select-none ${keyClasses}`}
                >
                  {upper}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
