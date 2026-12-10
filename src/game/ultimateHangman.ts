import {
  CATEGORIES,
  DifficultyLevel,
  WORD_BANK,
  WordCategory,
  WordEntry,
} from '../data/wordBank';
import { CategoryChoice, GameMode, PersistedProfile } from '../services/storage';

export interface DifficultyConfig {
  label: string;
  maxIncorrect: number;
  maxHints: number;
  timeLimitSeconds: number;
  multiplier: number;
  hardCompletionBonus: number;
  description: string;
}

export const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  easy: {
    label: 'Easy',
    maxIncorrect: 8,
    maxHints: 3,
    timeLimitSeconds: 90,
    multiplier: 1,
    hardCompletionBonus: 0,
    description: 'Simple words, 8 stages, 3 hints, and 90s timed rounds.',
  },
  medium: {
    label: 'Medium',
    maxIncorrect: 6,
    maxHints: 2,
    timeLimitSeconds: 60,
    multiplier: 1.25,
    hardCompletionBonus: 0,
    description: 'Moderate vocabulary, 6 attempts, 2 hints, and 60s timed rounds.',
  },
  hard: {
    label: 'Hard',
    maxIncorrect: 6,
    maxHints: 1,
    timeLimitSeconds: 45,
    multiplier: 1.75,
    hardCompletionBonus: 75,
    description: 'Challenging words, 6 attempts, 1 hint, 45s timer, and +75 bonus.',
  },
};

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xpLabel: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_win',
    title: 'First Victory',
    description: 'Win your very first Hangman round.',
    xpLabel: 'Milestone',
  },
  {
    id: 'untouched',
    title: 'Flawless Solve',
    description: 'Win a round with zero incorrect guesses.',
    xpLabel: 'Precision',
  },
  {
    id: 'no_hints',
    title: 'Pure Deduction',
    description: 'Complete a word without using any hints.',
    xpLabel: 'Skill',
  },
  {
    id: 'streak_3',
    title: 'Hot Streak',
    description: 'Achieve a winning streak of 3 rounds in a row.',
    xpLabel: 'Streak',
  },
  {
    id: 'hard_hero',
    title: 'Hard Mode Hero',
    description: 'Solve a word on Hard difficulty.',
    xpLabel: 'Challenge',
  },
  {
    id: 'speed_solver',
    title: 'Beat the Clock',
    description: 'Win a round in Timed Challenge mode.',
    xpLabel: 'Speed',
  },
  {
    id: 'daily_champ',
    title: 'Daily Challenger',
    description: 'Complete today’s Daily Challenge word.',
    xpLabel: 'Daily',
  },
  {
    id: 'veteran_10',
    title: 'Lexicon Scholar',
    description: 'Reach 10 total victories across all modes.',
    xpLabel: 'Mastery',
  },
];

export interface PlayerLevelInfo {
  level: number;
  title: string;
  currentXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

const LEVEL_TITLES = [
  'Apprentice',
  'Wordsmith',
  'Decoder',
  'Linguist',
  'Lexicographer',
  'Grand Master',
];

/**
 * Computes player level and progress percentage from cumulative totalScore.
 */
export function getPlayerLevel(totalScore: number): PlayerLevelInfo {
  const safeScore = Math.max(0, totalScore);
  const xpPerLevel = 450;
  const level = Math.floor(safeScore / xpPerLevel) + 1;
  const currentXp = safeScore % xpPerLevel;
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];

  return {
    level,
    title,
    currentXp,
    nextLevelXp: xpPerLevel,
    progressPercent: Math.round((currentXp / xpPerLevel) * 100),
  };
}

/**
 * Returns today's local date key in YYYY-MM-DD format for Daily Challenge seeding.
 */
export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Deterministically picks a word for the Daily Challenge using today's date string.
 */
export function getDailyWordEntry(): WordEntry {
  const dateKey = getTodayDateKey();
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return WORD_BANK[hash % WORD_BANK.length];
}

/**
 * Selects a random word filtered by category choice and difficulty level.
 */
export function selectWordEntry(
  categoryChoice: CategoryChoice,
  difficulty: DifficultyLevel,
  excludeWord?: string
): WordEntry {
  const resolvedCategory: WordCategory =
    categoryChoice === 'Random'
      ? CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]
      : categoryChoice;

  let pool = WORD_BANK.filter(
    (item) => item.category === resolvedCategory && item.difficulty === difficulty
  );

  if (pool.length === 0) {
    pool = WORD_BANK.filter((item) => item.category === resolvedCategory);
  }

  const filtered =
    excludeWord && pool.length > 1
      ? pool.filter((item) => item.word.toLowerCase() !== excludeWord.toLowerCase())
      : pool;

  return filtered[Math.floor(Math.random() * filtered.length)];
}

/**
 * Computes the final round score breakdown on win or current points on loss.
 */
export function calculateRoundBonus(params: {
  difficulty: DifficultyLevel;
  mode: GameMode;
  remainingAttempts: number;
  hintsUsed: number;
  newStreak: number;
  timeRemainingSeconds: number;
}): {
  completionBonus: number;
  noHintBonus: number;
  streakBonus: number;
  hardBonus: number;
  timeBonus: number;
  totalBonus: number;
} {
  const cfg = DIFFICULTY_CONFIGS[params.difficulty];
  const completionBonus = Math.round(100 * cfg.multiplier + params.remainingAttempts * 15);
  const noHintBonus = params.hintsUsed === 0 ? 50 : 0;
  const streakBonus = params.newStreak > 1 ? (params.newStreak - 1) * 25 : 0;
  const hardBonus = cfg.hardCompletionBonus;
  const timeBonus =
    params.mode === 'timed' ? Math.max(0, Math.round(params.timeRemainingSeconds * 1.5)) : 0;

  return {
    completionBonus,
    noHintBonus,
    streakBonus,
    hardBonus,
    timeBonus,
    totalBonus: completionBonus + noHintBonus + streakBonus + hardBonus + timeBonus,
  };
}

/**
 * Evaluates newly unlocked achievement IDs given the latest round outcome and updated profile.
 */
export function evaluateNewAchievements(params: {
  profile: PersistedProfile;
  won: boolean;
  incorrectCount: number;
  hintsUsed: number;
  difficulty: DifficultyLevel;
  mode: GameMode;
}): string[] {
  if (!params.won) {
    return [];
  }

  const already = new Set(params.profile.unlockedAchievements);
  const unlockedNow: string[] = [];

  const maybeUnlock = (id: string, condition: boolean) => {
    if (condition && !already.has(id)) {
      unlockedNow.push(id);
    }
  };

  maybeUnlock('first_win', params.profile.wins >= 1);
  maybeUnlock('untouched', params.incorrectCount === 0);
  maybeUnlock('no_hints', params.hintsUsed === 0);
  maybeUnlock('streak_3', params.profile.currentStreak >= 3);
  maybeUnlock('hard_hero', params.difficulty === 'hard');
  maybeUnlock('speed_solver', params.mode === 'timed');
  maybeUnlock('daily_champ', params.mode === 'daily');
  maybeUnlock('veteran_10', params.profile.wins >= 10);

  return unlockedNow;
}
