import { DifficultyLevel, WordCategory } from '../data/wordBank';

export type GameMode = 'classic' | 'daily' | 'timed' | 'multiplayer' | 'custom';

export interface GameSettings {
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  reducedMotion: boolean;
  playerName: string;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  word: string;
  category: string;
  difficulty: DifficultyLevel;
  mode: GameMode;
  date: string;
}

export interface HistoryRecord {
  id: string;
  word: string;
  category: string;
  difficulty: DifficultyLevel;
  mode: GameMode;
  outcome: 'won' | 'lost';
  score: number;
  incorrectCount: number;
  maxIncorrect: number;
  hintsUsed: number;
  timestamp: string;
}

export interface PersistedProfile {
  settings: GameSettings;
  totalScore: number;
  bestScore: number;
  gamesPlayed: number;
  wins: number;
  losses: number;
  currentStreak: number;
  bestStreak: number;
  dailyCompletedDate: string | null;
  dailyStreak: number;
  unlockedAchievements: string[];
  leaderboard: LeaderboardEntry[];
  history: HistoryRecord[];
}

const STORAGE_KEY = 'ultimate_hangman_profile_v1';
const LIGHT_MIGRATION_KEY = 'ultimate_hangman_light_default_v1';

export const DEFAULT_PROFILE: PersistedProfile = {
  settings: {
    theme: 'light',
    soundEnabled: true,
    reducedMotion: false,
    playerName: 'Player 1',
  },
  totalScore: 0,
  bestScore: 0,
  gamesPlayed: 0,
  wins: 0,
  losses: 0,
  currentStreak: 0,
  bestStreak: 0,
  dailyCompletedDate: null,
  dailyStreak: 0,
  unlockedAchievements: [],
  leaderboard: [],
  history: [],
};

/**
 * Loads the persisted player profile from browser localStorage safely.
 */
export function loadProfile(): PersistedProfile {
  if (typeof window === 'undefined') {
    return DEFAULT_PROFILE;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROFILE;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedProfile>;
    const hasMigratedLight =
      window.localStorage.getItem(LIGHT_MIGRATION_KEY) === '1';

    const merged: PersistedProfile = {
      ...DEFAULT_PROFILE,
      ...parsed,
      settings: {
        ...DEFAULT_PROFILE.settings,
        ...(parsed.settings ?? {}),
      },
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
      leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };

    if (!hasMigratedLight) {
      merged.settings.theme = 'light';
      window.localStorage.setItem(LIGHT_MIGRATION_KEY, '1');
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    }

    return merged;
  } catch {
    return DEFAULT_PROFILE;
  }
}

/**
 * Saves the player profile into browser localStorage.
 */
export function saveProfile(profile: PersistedProfile): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

/**
 * Clears all saved gameplay stats and resets back to defaults while preserving theme if desired.
 */
export function resetProfileData(keepSettings = true): PersistedProfile {
  const current = loadProfile();
  const next: PersistedProfile = {
    ...DEFAULT_PROFILE,
    settings: keepSettings ? current.settings : DEFAULT_PROFILE.settings,
  };
  saveProfile(next);
  return next;
}

export type CategoryChoice = WordCategory | 'Random';
