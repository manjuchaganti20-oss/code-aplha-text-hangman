import { useState } from 'react';
import {
  Award,
  Calendar,
  Clock,
  HelpCircle,
  Lock,
  Moon,
  PenLine,
  Play,
  RotateCcw,
  Settings,
  Shuffle,
  Sun,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CATEGORIES, DifficultyLevel, WORD_BANK } from '../data/wordBank';
import {
  ACHIEVEMENTS,
  DIFFICULTY_CONFIGS,
  getPlayerLevel,
  getTodayDateKey,
} from '../game/ultimateHangman';
import { CategoryChoice, GameSettings, PersistedProfile } from '../services/storage';
import { RippleButton } from './RippleButton';

interface HomeViewProps {
  profile: PersistedProfile;
  difficulty: DifficultyLevel;
  categoryChoice: CategoryChoice;
  onChangeDifficulty: (level: DifficultyLevel) => void;
  onChangeCategory: (category: CategoryChoice) => void;
  onPlayClassic: () => void;
  onPlayDaily: () => void;
  onPlayTimed: () => void;
  onOpenCustom: () => void;
  onOpenMultiplayer: () => void;
  onNavigate: (
    tab: 'leaderboard' | 'achievements' | 'howToPlay' | 'settings'
  ) => void;
}

export function HomeView({
  profile,
  difficulty,
  categoryChoice,
  onChangeDifficulty,
  onChangeCategory,
  onPlayClassic,
  onPlayDaily,
  onPlayTimed,
  onOpenCustom,
  onOpenMultiplayer,
  onNavigate,
}: HomeViewProps) {
  const levelInfo = getPlayerLevel(profile.totalScore);
  const todayKey = getTodayDateKey();
  const dailyDone = profile.dailyCompletedDate === todayKey;

  return (
    <div className="flex flex-col gap-8 animate-page-enter">
      {/* Hero Banner */}
      <section className="rounded-3xl p-6 sm:p-8 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-xl shadow-indigo-950/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-cyan-300">
            <span>Level {levelInfo.level} · {levelInfo.title}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{WORD_BANK.length} Curated Words</span>
            <span aria-hidden="true">·</span>
            <span>{CATEGORIES.length} Categories</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance leading-tight">
            Guess the Hidden Word Before the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-300 dark:via-cyan-300 dark:to-pink-300">
              Final Stroke
            </span>
          </h2>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Master classic, daily, timed, custom, and pass-and-play Hangman modes with
            progressive vector animations, smart hints, synthesized sound effects, and local
            leaderboards.
          </p>

          {/* Level XP Progress */}
          <div className="max-w-md flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
              <span>Level {levelInfo.level} Progress</span>
              <span>
                {levelInfo.currentXp} / {levelInfo.nextLevelXp} pts
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
              <div
                style={{ width: `${levelInfo.progressPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 transition-all duration-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <RippleButton
              type="button"
              onClick={onPlayClassic}
              className="px-7 py-3.5 min-h-[48px] rounded-2xl text-base font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
            >
              <Play className="w-5 h-5" aria-hidden="true" />
              <span>Play Now</span>
            </RippleButton>

            <RippleButton
              type="button"
              onClick={onPlayDaily}
              className="px-5 py-3.5 min-h-[48px] rounded-2xl text-sm font-semibold bg-white/85 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:border-cyan-400 transition-all cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-pink-500" aria-hidden="true" />
              <span>{dailyDone ? 'Daily Challenge (Solved)' : 'Daily Challenge'}</span>
            </RippleButton>
          </div>
        </div>

        {/* Hero Animated Illustration & Quick Stats */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl p-5 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border border-white/60 dark:border-white/15 flex items-center justify-between gap-4">
            <svg
              viewBox="0 0 120 120"
              className="w-24 h-24 shrink-0"
              aria-hidden="true"
            >
              <g
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-indigo-600 dark:stroke-cyan-300"
              >
                <line x1="16" y1="106" x2="72" y2="106" />
                <line x1="34" y1="106" x2="34" y2="16" />
                <line x1="34" y1="16" x2="84" y2="16" />
                <line x1="84" y1="16" x2="84" y2="32" className="stroke-pink-500" />
                <circle cx="84" cy="44" r="11" className="stroke-slate-800 dark:stroke-white" />
                <line x1="84" y1="55" x2="84" y2="82" className="stroke-slate-800 dark:stroke-white" />
                <line x1="84" y1="62" x2="68" y2="74" className="stroke-slate-800 dark:stroke-white" />
                <line x1="84" y1="62" x2="100" y2="74" className="stroke-slate-800 dark:stroke-white" />
                <line x1="84" y1="82" x2="72" y2="99" className="stroke-slate-800 dark:stroke-white" />
                <line x1="84" y1="82" x2="96" y2="99" className="stroke-slate-800 dark:stroke-white" />
              </g>
            </svg>

            <div className="grid grid-cols-2 gap-3 flex-1 text-left">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">
                  Best Score
                </span>
                <span className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {profile.bestScore}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">
                  Win Streak
                </span>
                <span className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {profile.currentStreak}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">
                  Wins / Played
                </span>
                <span className="font-mono text-base font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {profile.wins} / {profile.gamesPlayed}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">
                  Badges
                </span>
                <span className="font-mono text-base font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {profile.unlockedAchievements.length} / {ACHIEVEMENTS.length}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <RippleButton
              type="button"
              onClick={onPlayTimed}
              className="p-3 rounded-xl bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 hover:border-cyan-400 text-xs font-semibold text-slate-800 dark:text-slate-100 flex-col gap-1.5 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-cyan-500 mx-auto" aria-hidden="true" />
              <span className="whitespace-nowrap">Timed Mode</span>
            </RippleButton>
            <RippleButton
              type="button"
              onClick={onOpenMultiplayer}
              className="p-3 rounded-xl bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 hover:border-purple-400 text-xs font-semibold text-slate-800 dark:text-slate-100 flex-col gap-1.5 cursor-pointer"
            >
              <Users className="w-4 h-4 text-purple-500 mx-auto" aria-hidden="true" />
              <span className="whitespace-nowrap">Pass &amp; Play</span>
            </RippleButton>
            <RippleButton
              type="button"
              onClick={onOpenCustom}
              className="p-3 rounded-xl bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 hover:border-pink-400 text-xs font-semibold text-slate-800 dark:text-slate-100 flex-col gap-1.5 cursor-pointer"
            >
              <PenLine className="w-4 h-4 text-pink-500 mx-auto" aria-hidden="true" />
              <span className="whitespace-nowrap">Custom Word</span>
            </RippleButton>
          </div>
        </div>
      </section>

      {/* Difficulty & Category Configuration */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-2xl p-6 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg shadow-indigo-950/5 flex flex-col gap-4">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Difficulty Level
          </h3>
          <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Difficulty level">
            {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((level) => {
              const cfg = DIFFICULTY_CONFIGS[level];
              const active = difficulty === level;
              return (
                <button
                  key={level}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChangeDifficulty(level)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-1 ${
                    active
                      ? 'bg-gradient-to-r from-purple-600/90 via-blue-600/90 to-cyan-600/90 border-transparent text-white shadow-md'
                      : 'bg-white/70 dark:bg-white/6 border-slate-200/80 dark:border-white/12 text-slate-800 dark:text-slate-100 hover:border-cyan-400'
                  }`}
                >
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>{cfg.label}</span>
                    <span className="font-mono text-xs">{cfg.multiplier}x Score</span>
                  </div>
                  <span
                    className={`text-xs ${
                      active ? 'text-slate-100' : 'text-slate-500 dark:text-slate-300'
                    }`}
                  >
                    {cfg.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl p-6 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg shadow-indigo-950/5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Word Category
            </h3>
            <button
              type="button"
              onClick={() => {
                const picked = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
                onChangeCategory(picked);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-cyan-300 hover:underline cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pick Random Topic</span>
            </button>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
            role="radiogroup"
            aria-label="Word category"
          >
            <button
              type="button"
              role="radio"
              aria-checked={categoryChoice === 'Random'}
              onClick={() => onChangeCategory('Random')}
              className={`sm:col-span-3 p-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                categoryChoice === 'Random'
                  ? 'bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 border-transparent shadow-md'
                  : 'bg-white/70 dark:bg-white/6 border-slate-200/80 dark:border-white/12 text-slate-800 dark:text-slate-100 hover:border-cyan-400'
              }`}
            >
              <span>Random Category (Auto-pick every round)</span>
              <span className="font-mono text-xs opacity-80">{WORD_BANK.length} words</span>
            </button>

            {CATEGORIES.map((category) => {
              const active = categoryChoice === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChangeCategory(category)}
                  className={`p-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer text-left truncate ${
                    active
                      ? 'bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 border-transparent shadow-md'
                      : 'bg-white/70 dark:bg-white/6 border-slate-200/80 dark:border-white/12 text-slate-800 dark:text-slate-100 hover:border-cyan-400'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Access Footer Cards: High Scores, How to Play, Settings */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          type="button"
          onClick={() => onNavigate('leaderboard')}
          className="text-left rounded-2xl p-5 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl hover:-translate-y-0.5 hover:border-amber-400/60 transition-all cursor-pointer flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-base font-bold text-slate-900 dark:text-white">
              High Scores
            </span>
            <Trophy className="w-5 h-5 text-amber-500" aria-hidden="true" />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Personal Best: <span className="font-mono font-bold">{profile.bestScore}</span> pts
            · {profile.leaderboard.length} saved runs
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('howToPlay')}
          className="text-left rounded-2xl p-5 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl hover:-translate-y-0.5 hover:border-cyan-400/60 transition-all cursor-pointer flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-base font-bold text-slate-900 dark:text-white">
              How to Play
            </span>
            <HelpCircle className="w-5 h-5 text-cyan-500" aria-hidden="true" />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Learn scoring multipliers, streak bonuses, hints, and challenge modes.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="text-left rounded-2xl p-5 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl hover:-translate-y-0.5 hover:border-purple-400/60 transition-all cursor-pointer flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-base font-bold text-slate-900 dark:text-white">
              Settings
            </span>
            <Settings className="w-5 h-5 text-purple-500" aria-hidden="true" />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Theme, sound effects, reduced-motion accessibility, and player profile.
          </p>
        </button>
      </section>
    </div>
  );
}

export function LeaderboardView({ profile }: { profile: PersistedProfile }) {
  return (
    <div className="flex flex-col gap-6 animate-page-enter">
      <div className="rounded-2xl p-6 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Local Leaderboard
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Top winning rounds stored locally in your browser.
            </p>
          </div>
          <div className="text-sm font-mono tabular-nums text-slate-700 dark:text-slate-200">
            Best: {profile.bestScore} · Win Rate:{' '}
            {profile.gamesPlayed > 0
              ? Math.round((profile.wins / profile.gamesPlayed) * 100)
              : 0}
            %
          </div>
        </div>

        {profile.leaderboard.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-300 py-6 text-center">
            No high scores recorded yet. Win a round to claim the top spot!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/15 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4">Rank</th>
                  <th className="py-2.5 pr-4">Player</th>
                  <th className="py-2.5 pr-4">Word</th>
                  <th className="py-2.5 pr-4">Category</th>
                  <th className="py-2.5 pr-4">Difficulty</th>
                  <th className="py-2.5 pr-4">Mode</th>
                  <th className="py-2.5 text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10 tabular-nums">
                {profile.leaderboard.map((entry, idx) => (
                  <tr key={entry.id} className="text-slate-800 dark:text-slate-200">
                    <td className="py-3 pr-4 font-mono font-bold">#{idx + 1}</td>
                    <td className="py-3 pr-4 font-medium">{entry.playerName}</td>
                    <td className="py-3 pr-4 font-mono font-semibold">
                      {entry.word.toUpperCase()}
                    </td>
                    <td className="py-3 pr-4">{entry.category}</td>
                    <td className="py-3 pr-4 capitalize">{entry.difficulty}</td>
                    <td className="py-3 pr-4 capitalize">{entry.mode}</td>
                    <td className="py-3 text-right font-mono font-bold text-indigo-600 dark:text-cyan-300">
                      {entry.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Game History */}
      <div className="rounded-2xl p-6 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
          Recent Game History
        </h3>
        {profile.history.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Completed games will appear here.
          </p>
        ) : (
          <ul className="divide-y divide-slate-200/70 dark:divide-white/10 text-sm">
            {profile.history.slice(0, 12).map((item) => (
              <li
                key={item.id}
                className="py-3 flex flex-wrap items-center justify-between gap-3 tabular-nums"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {item.word.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {item.category} · {item.difficulty} · {item.mode}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Mistakes: {item.incorrectCount}/{item.maxIncorrect}
                  </span>
                  <span
                    className={`font-semibold ${
                      item.outcome === 'won'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {item.outcome === 'won' ? `Won (+${item.score})` : 'Lost'}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function AchievementsView({ profile }: { profile: PersistedProfile }) {
  const unlockedSet = new Set(profile.unlockedAchievements);
  const levelInfo = getPlayerLevel(profile.totalScore);

  return (
    <div className="flex flex-col gap-6 animate-page-enter">
      <div className="rounded-2xl p-6 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Achievements Dashboard
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Level {levelInfo.level} ({levelInfo.title}) · {profile.unlockedAchievements.length}{' '}
            of {ACHIEVEMENTS.length} badges unlocked
          </p>
        </div>
        <div className="font-mono text-sm font-semibold text-indigo-600 dark:text-cyan-300 tabular-nums">
          Total Score: {profile.totalScore} pts
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ACHIEVEMENTS.map((badge) => {
          const unlocked = unlockedSet.has(badge.id);
          return (
            <div
              key={badge.id}
              className={`rounded-2xl p-5 border backdrop-blur-xl transition-all flex flex-col gap-3 ${
                unlocked
                  ? 'bg-gradient-to-br from-amber-500/15 via-purple-500/10 to-cyan-500/15 border-amber-400/50 shadow-lg'
                  : 'bg-white/60 dark:bg-white/5 border-slate-200/70 dark:border-white/10 opacity-75'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`p-2.5 rounded-xl ${
                    unlocked
                      ? 'bg-amber-400/20 text-amber-600 dark:text-amber-300'
                      : 'bg-slate-200/80 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {unlocked ? (
                    <Award className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {badge.xpLabel}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {badge.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {badge.description}
                </p>
              </div>
              <span
                className={`text-xs font-semibold mt-auto ${
                  unlocked
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {unlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HowToPlayView({ onPlayNow }: { onPlayNow: () => void }) {
  return (
    <div className="rounded-2xl p-6 sm:p-8 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg flex flex-col gap-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 dark:border-white/15 pb-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            How to Play Ultimate Hangman
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Guess the hidden word letter by letter using your keyboard or on-screen keys.
          </p>
        </div>
        <RippleButton
          type="button"
          onClick={onPlayNow}
          className="px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white cursor-pointer whitespace-nowrap"
        >
          <Play className="w-4 h-4" aria-hidden="true" />
          <span>Start Playing</span>
        </RippleButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Core Rules &amp; Controls
          </h3>
          <ul className="list-disc pl-5 flex flex-col gap-1.5">
            <li>Type any letter A–Z on your physical keyboard or tap the virtual keyboard.</li>
            <li>Correct guesses reveal all matching positions and earn points.</li>
            <li>Incorrect guesses draw the next Hangman stage and shake the board.</li>
            <li>Normal (Medium) and Hard modes allow 6 mistakes; Easy allows 8 stages.</li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Intelligent Hints &amp; Scoring
          </h3>
          <ul className="list-disc pl-5 flex flex-col gap-1.5">
            <li>Reveal a short word description (-15 pts) or reveal a random hidden letter (-25 pts).</li>
            <li>Hints are limited by difficulty: Easy (3), Medium (2), Hard (1).</li>
            <li>Earn +50 No-Hint Bonus, consecutive streak bonuses, and difficulty multipliers.</li>
            <li>Try Daily Challenge, Timed Challenge, Custom Word, or Pass &amp; Play modes.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

interface SettingsViewProps {
  settings: GameSettings;
  onUpdateSettings: (partial: Partial<GameSettings>) => void;
  onResetAllData: () => void;
}

export function SettingsView({
  settings,
  onUpdateSettings,
  onResetAllData,
}: SettingsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="max-w-2xl mx-auto rounded-2xl p-6 sm:p-8 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg flex flex-col gap-6 animate-page-enter">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Settings &amp; Accessibility
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Preferences and statistics are saved automatically in localStorage.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="player-name-input"
          className="text-sm font-semibold text-slate-800 dark:text-slate-100"
        >
          Player Display Name (for Leaderboard)
        </label>
        <input
          id="player-name-input"
          type="text"
          value={settings.playerName}
          maxLength={24}
          onChange={(e) => onUpdateSettings({ playerName: e.target.value })}
          className="px-4 py-2.5 rounded-xl bg-white/80 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
      </div>

      <div className="divide-y divide-slate-200/70 dark:divide-white/10">
        <div className="py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Color Theme</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Switch between vibrant dark mode and frosted light mode.
            </p>
          </div>
          <RippleButton
            type="button"
            onClick={() =>
              onUpdateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
            }
            className="px-4 py-2 min-h-[40px] rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 cursor-pointer whitespace-nowrap"
          >
            {settings.theme === 'dark' ? (
              <>
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            )}
          </RippleButton>
        </div>

        <div className="py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Sound Effects
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Web Audio tones for clicks, hints, guesses, wins, and losses.
            </p>
          </div>
          <RippleButton
            type="button"
            onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
            className="px-4 py-2 min-h-[40px] rounded-xl text-sm font-semibold bg-slate-100 dark:bg-white/15 text-slate-900 dark:text-white cursor-pointer whitespace-nowrap"
          >
            {settings.soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Sound Off</span>
              </>
            )}
          </RippleButton>
        </div>

        <div className="py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Reduced Motion
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Disables floating particles, confetti, shake, and decorative motion.
            </p>
          </div>
          <RippleButton
            type="button"
            onClick={() => onUpdateSettings({ reducedMotion: !settings.reducedMotion })}
            className={`px-4 py-2 min-h-[40px] rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap ${
              settings.reducedMotion
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-100 dark:bg-white/15 text-slate-900 dark:text-white'
            }`}
          >
            {settings.reducedMotion ? 'Enabled' : 'Disabled'}
          </RippleButton>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/70 dark:border-white/15 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Resetting clears scores, streaks, history, and achievements.
        </span>
        {confirmReset ? (
          <div className="flex items-center gap-2">
            <RippleButton
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              Cancel
            </RippleButton>
            <RippleButton
              type="button"
              onClick={() => {
                onResetAllData();
                setConfirmReset(false);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white cursor-pointer"
            >
              Confirm Reset
            </RippleButton>
          </div>
        ) : (
          <RippleButton
            type="button"
            onClick={() => setConfirmReset(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-500/25 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Saved Progress</span>
          </RippleButton>
        )}
      </div>
    </div>
  );
}
