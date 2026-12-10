import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LetterFrequency } from '../game/hangman';

interface LetterFrequencyChartProps {
  frequencies: Record<string, LetterFrequency>;
}

interface ChartDatum {
  letter: string;
  guesses: number;
  hits: number;
  misses: number;
}

const MAX_DISPLAYED_LETTERS = 10;

export function LetterFrequencyChart({ frequencies }: LetterFrequencyChartProps) {
  const entries = Object.entries(frequencies);

  const sortedData: ChartDatum[] = entries
    .map(([letter, stat]) => ({
      letter: letter.toUpperCase(),
      guesses: stat.guesses,
      hits: stat.hits,
      misses: stat.misses,
    }))
    .sort((a, b) => {
      if (b.guesses !== a.guesses) {
        return b.guesses - a.guesses;
      }
      if (b.hits !== a.hits) {
        return b.hits - a.hits;
      }
      return a.letter.localeCompare(b.letter);
    });

  const displayedData = sortedData.slice(0, MAX_DISPLAYED_LETTERS);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-display text-base font-semibold text-slate-900">
          Guess Frequency
        </h2>
        {entries.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
            <span className="text-emerald-700 font-medium">Hits</span>
            <span aria-hidden="true">·</span>
            <span className="text-rose-700 font-medium">Misses</span>
          </div>
        )}
      </div>

      {displayedData.length === 0 ? (
        <p className="text-sm text-slate-500 leading-relaxed">
          Guess a letter to view frequency counts for your session.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="w-full h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={displayedData}
                margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
                barCategoryGap="22%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="letter"
                  tick={{
                    fontSize: 11,
                    fill: '#334155',
                    fontFamily: 'IBM Plex Mono, monospace',
                  }}
                  tickLine={false}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#0f172a',
                    boxShadow: 'none',
                  }}
                  labelStyle={{
                    fontWeight: 600,
                    fontFamily: 'IBM Plex Mono, monospace',
                    marginBottom: '2px',
                  }}
                />
                <Bar
                  dataKey="hits"
                  stackId="freq"
                  fill="#047857"
                  name="Hits"
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="misses"
                  stackId="freq"
                  fill="#be123c"
                  name="Misses"
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {sortedData.length > MAX_DISPLAYED_LETTERS && (
            <p className="text-xs text-slate-500 tabular-nums">
              Showing top {MAX_DISPLAYED_LETTERS} of {sortedData.length} guessed letters
            </p>
          )}
        </div>
      )}
    </div>
  );
}
