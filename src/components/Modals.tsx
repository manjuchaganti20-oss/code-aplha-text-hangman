import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Eye,
  EyeOff,
  Home,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../game/ultimateHangman';
import { GameMode } from '../services/storage';
import { RippleButton } from './RippleButton';

interface GiveUpModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function GiveUpModal({ open, onCancel, onConfirm }: GiveUpModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="giveup-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-page-enter"
    >
      <div className="w-full max-w-md rounded-2xl p-6 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow-2xl flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 shrink-0">
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h2
              id="giveup-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              Give Up This Round?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              The secret word will be revealed and this round will count as a loss, resetting
              your current winning streak.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <RippleButton
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 min-h-[42px] rounded-xl text-sm font-medium bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap"
          >
            Keep Playing
          </RippleButton>
          <RippleButton
            type="button"
            onClick={onConfirm}
            className="px-4 py-2.5 min-h-[42px] rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer whitespace-nowrap"
          >
            Confirm Give Up
          </RippleButton>
        </div>
      </div>
    </div>
  );
}

interface PauseModalProps {
  open: boolean;
  onResume: () => void;
  onExitHome: () => void;
}

export function PauseModal({ open, onResume, onExitHome }: PauseModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-page-enter"
    >
      <div className="w-full max-w-sm rounded-2xl p-6 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow-2xl text-center flex flex-col items-center gap-4">
        <div className="p-3 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-cyan-300">
          <Pause className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <h2
            id="pause-title"
            className="font-display text-xl font-bold text-slate-900 dark:text-white"
          >
            Game Paused
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            The board is hidden and any active timer is paused until you resume.
          </p>
        </div>
        <div className="w-full flex flex-col sm:flex-row gap-3 pt-2">
          <RippleButton
            type="button"
            onClick={onResume}
            className="flex-1 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white hover:opacity-95 cursor-pointer whitespace-nowrap"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </RippleButton>
          <RippleButton
            type="button"
            onClick={onExitHome}
            className="flex-1 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </RippleButton>
        </div>
      </div>
    </div>
  );
}

interface CustomWordModalProps {
  open: boolean;
  mode: 'custom' | 'multiplayer';
  onCancel: () => void;
  onStart: (payload: { word: string; categoryLabel: string; description: string }) => void;
}

export function CustomWordModal({ open, mode, onCancel, onStart }: CustomWordModalProps) {
  const [word, setWord] = useState('');
  const [categoryLabel, setCategoryLabel] = useState(
    mode === 'multiplayer' ? 'Pass & Play' : 'Custom Word'
  );
  const [description, setDescription] = useState('');
  const [showWord, setShowWord] = useState(false);
  const [error, setError] = useState('');

  if (!open) {
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = word.trim().toLowerCase();
    if (cleaned.length < 3 || cleaned.length > 18) {
      setError('Please enter a word between 3 and 18 letters.');
      return;
    }
    if (!/^[a-z]+$/.test(cleaned)) {
      setError('Word must contain only alphabetical letters (A–Z) with no spaces.');
      return;
    }
    setError('');
    onStart({
      word: cleaned,
      categoryLabel: categoryLabel.trim() || (mode === 'multiplayer' ? 'Pass & Play' : 'Custom'),
      description:
        description.trim() || 'A secret word entered directly by a player on this device.',
    });
    setWord('');
    setDescription('');
    setShowWord(false);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-word-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-page-enter"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl p-6 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow-2xl flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1">
          <h2
            id="custom-word-title"
            className="font-display text-xl font-bold text-slate-900 dark:text-white"
          >
            {mode === 'multiplayer'
              ? 'Pass & Play — Set Secret Word'
              : 'Create Custom Word Challenge'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {mode === 'multiplayer'
              ? 'Player 1 enters a secret word secretly, then hands the device to Player 2 to solve it.'
              : 'Enter any alphabetical word and an optional clue to play right away.'}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-secret-word"
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Secret Word (A–Z, 3–18 letters)
          </label>
          <div className="relative flex items-center">
            <input
              id="custom-secret-word"
              type={showWord ? 'text' : 'password'}
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="e.g. telescope"
              autoComplete="off"
              className="w-full pr-11 pl-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <button
              type="button"
              onClick={() => setShowWord((prev) => !prev)}
              aria-label={showWord ? 'Hide secret word' : 'Show secret word'}
              className="absolute right-2.5 p-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              {showWord ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-category-label"
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Category Label (Optional)
          </label>
          <input
            id="custom-category-label"
            type="text"
            value={categoryLabel}
            onChange={(e) => setCategoryLabel(e.target.value)}
            maxLength={28}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-hint-desc"
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Hint Description (Optional)
          </label>
          <input
            id="custom-hint-desc"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short clue shown if a hint is used"
            maxLength={90}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <RippleButton
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 min-h-[42px] rounded-xl text-sm font-medium bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap"
          >
            Cancel
          </RippleButton>
          <RippleButton
            type="submit"
            className="px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white hover:opacity-95 cursor-pointer whitespace-nowrap"
          >
            Start Challenge
          </RippleButton>
        </div>
      </form>
    </div>
  );
}

interface GameCompletionModalProps {
  open: boolean;
  won: boolean;
  secretWord: string;
  roundScore: number;
  streak: number;
  mode: GameMode;
  newlyUnlockedIds: string[];
  lossReason?: 'mistakes' | 'timeout' | 'giveup';
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export function GameCompletionModal({
  open,
  won,
  secretWord,
  roundScore,
  streak,
  mode,
  newlyUnlockedIds,
  lossReason = 'mistakes',
  onPlayAgain,
  onGoHome,
}: GameCompletionModalProps) {
  if (!open) {
    return null;
  }

  const unlockedBadges = ACHIEVEMENTS.filter((item) => newlyUnlockedIds.includes(item.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="completion-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-page-enter"
    >
      <div className="w-full max-w-md rounded-2xl p-6 sm:p-7 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow-2xl text-center flex flex-col items-center gap-5">
        {won ? (
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-400/20 via-purple-500/20 to-cyan-400/20 border border-amber-400/40 text-amber-500 dark:text-amber-300 animate-trophy">
            <Trophy className="w-10 h-10" aria-hidden="true" />
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-400/40 text-rose-600 dark:text-rose-400">
            <XCircle className="w-10 h-10" aria-hidden="true" />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <h2
            id="completion-title"
            className="font-display text-2xl font-extrabold text-slate-900 dark:text-white text-balance"
          >
            {won
              ? 'Congratulations! Word Solved'
              : lossReason === 'timeout'
              ? 'Time Expired — Game Over'
              : lossReason === 'giveup'
              ? 'Round Forfeited'
              : 'Game Over — Out of Guesses'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {won ? 'You uncovered the secret word:' : 'The correct word was:'}
          </p>
          <p className="font-mono text-2xl font-bold tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-300 dark:via-cyan-300 dark:to-pink-300 pt-1">
            {secretWord.toUpperCase()}
          </p>
        </div>

        <div className="w-full grid grid-cols-2 gap-3 text-left">
          <div className="rounded-xl p-3.5 bg-slate-100/80 dark:bg-white/8 border border-slate-200/80 dark:border-white/10">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">
              {won ? 'Earned Points' : 'Round Score'}
            </span>
            <span className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
              +{roundScore}
            </span>
          </div>
          <div className="rounded-xl p-3.5 bg-slate-100/80 dark:bg-white/8 border border-slate-200/80 dark:border-white/10">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">
              Winning Streak
            </span>
            <span className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
              {streak}
            </span>
          </div>
        </div>

        {unlockedBadges.length > 0 && (
          <div className="w-full rounded-xl p-3.5 bg-amber-500/10 border border-amber-400/35 text-left flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Achievement Unlocked!</span>
            </div>
            {unlockedBadges.map((badge) => (
              <div key={badge.id} className="text-xs text-slate-700 dark:text-slate-200">
                <span className="font-semibold">{badge.title}</span> — {badge.description}
              </div>
            ))}
          </div>
        )}

        <div className="w-full flex flex-col sm:flex-row gap-3 pt-1">
          <RippleButton
            type="button"
            onClick={onPlayAgain}
            className="flex-1 px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white hover:opacity-95 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>
              {won
                ? mode === 'daily'
                  ? 'Play Classic'
                  : 'Play Again'
                : mode === 'daily'
                ? 'Try Classic'
                : 'Try Again'}
            </span>
          </RippleButton>
          <RippleButton
            type="button"
            onClick={onGoHome}
            className="flex-1 px-5 py-3 min-h-[44px] rounded-xl text-sm font-medium bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </RippleButton>
        </div>
      </div>
    </div>
  );
}
