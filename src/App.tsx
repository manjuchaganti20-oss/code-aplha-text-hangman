import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Flag,
  HelpCircle,
  Lightbulb,
  Moon,
  Pause,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Sun,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { ConfettiBurst } from './components/ConfettiBurst';
import {
  CustomWordModal,
  GameCompletionModal,
  GiveUpModal,
  PauseModal,
} from './components/Modals';
import { RippleButton } from './components/RippleButton';
import {
  AchievementsView,
  HomeView,
  HowToPlayView,
  LeaderboardView,
  SettingsView,
} from './components/SubViews';
import { UltimateHangmanFigure } from './components/UltimateHangmanFigure';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { DifficultyLevel } from './data/wordBank';
import {
  DIFFICULTY_CONFIGS,
  calculateRoundBonus,
  evaluateNewAchievements,
  getDailyWordEntry,
  getTodayDateKey,
  selectWordEntry,
} from './game/ultimateHangman';
import { soundEffects } from './services/soundEffects';
import {
  CategoryChoice,
  GameMode,
  GameSettings,
  PersistedProfile,
  loadProfile,
  resetProfileData,
  saveProfile,
} from './services/storage';

type ActiveView = 'home' | 'play' | 'leaderboard' | 'achievements' | 'howToPlay' | 'settings';

interface ActiveRound {
  mode: GameMode;
  difficulty: DifficultyLevel;
  word: string;
  category: string;
  description: string;
  guessedLetters: string[];
  correctLetters: string[];
  incorrectLetters: string[];
  incorrectCount: number;
  maxIncorrect: number;
  roundScore: number;
  comboCount: number;
  hintsUsed: number;
  maxHints: number;
  descriptionRevealed: boolean;
  status: 'playing' | 'won' | 'lost';
  lossReason?: 'mistakes' | 'timeout' | 'giveup';
  timeRemaining: number;
  isPaused: boolean;
  newlyUnlockedIds: string[];
  finalScoreEarned: number;
  committed: boolean;
}

function buildRound(params: {
  mode: GameMode;
  difficulty: DifficultyLevel;
  categoryChoice: CategoryChoice;
  excludeWord?: string;
  customPayload?: { word: string; categoryLabel: string; description: string };
}): ActiveRound {
  const cfg = DIFFICULTY_CONFIGS[params.difficulty];

  let word = '';
  let category = '';
  let description = '';

  if ((params.mode === 'custom' || params.mode === 'multiplayer') && params.customPayload) {
    word = params.customPayload.word.toLowerCase();
    category = params.customPayload.categoryLabel;
    description = params.customPayload.description;
  } else if (params.mode === 'daily') {
    const daily = getDailyWordEntry();
    word = daily.word.toLowerCase();
    category = daily.category;
    description = daily.description;
  } else {
    const picked = selectWordEntry(
      params.categoryChoice,
      params.difficulty,
      params.excludeWord
    );
    word = picked.word.toLowerCase();
    category = picked.category;
    description = picked.description;
  }

  return {
    mode: params.mode,
    difficulty: params.difficulty,
    word,
    category,
    description,
    guessedLetters: [],
    correctLetters: [],
    incorrectLetters: [],
    incorrectCount: 0,
    maxIncorrect: cfg.maxIncorrect,
    roundScore: 0,
    comboCount: 0,
    hintsUsed: 0,
    maxHints: cfg.maxHints,
    descriptionRevealed: false,
    status: 'playing',
    timeRemaining: cfg.timeLimitSeconds,
    isPaused: false,
    newlyUnlockedIds: [],
    finalScoreEarned: 0,
    committed: false,
  };
}

export default function App() {
  const [profile, setProfile] = useState<PersistedProfile>(() => loadProfile());
  const [view, setView] = useState<ActiveView>('home');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');
  const [categoryChoice, setCategoryChoice] = useState<CategoryChoice>('Random');

  const [round, setRound] = useState<ActiveRound | null>(null);
  const [customModalMode, setCustomModalMode] = useState<'custom' | 'multiplayer' | null>(null);
  const [giveUpOpen, setGiveUpOpen] = useState(false);

  const [shakeKey, setShakeKey] = useState(0);
  const [glowKey, setGlowKey] = useState(0);
  const [lastCustomPayload, setLastCustomPayload] = useState<{
    word: string;
    categoryLabel: string;
    description: string;
  } | null>(null);

  const finalizedRoundRef = useRef<string | null>(null);

  // Sync dark/light class & reduced-motion class on root <html>
  useEffect(() => {
    const root = document.documentElement;
    if (profile.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    if (profile.settings.reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }

    soundEffects.setMuted(!profile.settings.soundEnabled);
  }, [profile.settings]);

  // Persist profile updates to localStorage
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  /**
   * Commits win/loss results, score bonuses, history, leaderboard, and achievements to localStorage.
   */
  const commitRoundOutcome = useCallback(
    (completedRound: ActiveRound, won: boolean): { earned: number; unlocked: string[] } => {
      const roundKey = `${completedRound.word}-${completedRound.mode}-${completedRound.incorrectCount}-${won}`;
      if (finalizedRoundRef.current === roundKey) {
        return { earned: completedRound.finalScoreEarned, unlocked: completedRound.newlyUnlockedIds };
      }
      finalizedRoundRef.current = roundKey;

      let totalRoundScore = 0;
      let nextStreak = won ? profile.currentStreak + 1 : 0;

      if (won) {
        const bonus = calculateRoundBonus({
          difficulty: completedRound.difficulty,
          mode: completedRound.mode,
          remainingAttempts: completedRound.maxIncorrect - completedRound.incorrectCount,
          hintsUsed: completedRound.hintsUsed,
          newStreak: nextStreak,
          timeRemainingSeconds: completedRound.timeRemaining,
        });
        totalRoundScore = Math.max(25, completedRound.roundScore + bonus.totalBonus);
      }

      const todayKey = getTodayDateKey();
      const updatedBase: PersistedProfile = {
        ...profile,
        totalScore: profile.totalScore + totalRoundScore,
        bestScore: Math.max(profile.bestScore, totalRoundScore),
        gamesPlayed: profile.gamesPlayed + 1,
        wins: profile.wins + (won ? 1 : 0),
        losses: profile.losses + (won ? 0 : 1),
        currentStreak: nextStreak,
        bestStreak: Math.max(profile.bestStreak, nextStreak),
        dailyCompletedDate:
          won && completedRound.mode === 'daily' ? todayKey : profile.dailyCompletedDate,
        dailyStreak:
          won && completedRound.mode === 'daily' && profile.dailyCompletedDate !== todayKey
            ? profile.dailyStreak + 1
            : profile.dailyStreak,
        history: [
          {
            id: `${Date.now()}-${Math.random()}`,
            word: completedRound.word,
            category: completedRound.category,
            difficulty: completedRound.difficulty,
            mode: completedRound.mode,
            outcome: won ? ('won' as const) : ('lost' as const),
            score: totalRoundScore,
            incorrectCount: completedRound.incorrectCount,
            maxIncorrect: completedRound.maxIncorrect,
            hintsUsed: completedRound.hintsUsed,
            timestamp: new Date().toISOString(),
          },
          ...profile.history,
        ].slice(0, 30),
        leaderboard: won
          ? [
              ...profile.leaderboard,
              {
                id: `${Date.now()}-${Math.random()}`,
                playerName: profile.settings.playerName.trim() || 'Player 1',
                score: totalRoundScore,
                word: completedRound.word,
                category: completedRound.category,
                difficulty: completedRound.difficulty,
                mode: completedRound.mode,
                date: new Date().toLocaleDateString(),
              },
            ]
              .sort((a, b) => b.score - a.score)
              .slice(0, 15)
          : profile.leaderboard,
      };

      const newlyUnlocked = evaluateNewAchievements({
        profile: updatedBase,
        won,
        incorrectCount: completedRound.incorrectCount,
        hintsUsed: completedRound.hintsUsed,
        difficulty: completedRound.difficulty,
        mode: completedRound.mode,
      });

      const finalProfile: PersistedProfile = {
        ...updatedBase,
        unlockedAchievements: [...updatedBase.unlockedAchievements, ...newlyUnlocked],
      };

      setProfile(finalProfile);
      return { earned: totalRoundScore, unlocked: newlyUnlocked };
    },
    [profile]
  );

  // Timed Challenge countdown loop
  useEffect(() => {
    if (
      view !== 'play' ||
      !round ||
      round.mode !== 'timed' ||
      round.status !== 'playing' ||
      round.isPaused
    ) {
      return;
    }

    const timerId = window.setInterval(() => {
      setRound((prev) => {
        if (!prev || prev.status !== 'playing' || prev.isPaused) {
          return prev;
        }
        if (prev.timeRemaining <= 1) {
          soundEffects.playLoss();
          return {
            ...prev,
            timeRemaining: 0,
            status: 'lost',
            lossReason: 'timeout',
          };
        }
        return {
          ...prev,
          timeRemaining: prev.timeRemaining - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [view, round?.mode, round?.status, round?.isPaused]);

  // Finalize round outcome when status transitions to won/lost
  useEffect(() => {
    if (!round || round.status === 'playing' || round.committed) {
      return;
    }
    const { earned, unlocked } = commitRoundOutcome(round, round.status === 'won');
    setRound((prev) =>
      prev
        ? {
            ...prev,
            finalScoreEarned: earned,
            newlyUnlockedIds: unlocked,
            committed: true,
          }
        : prev
    );
  }, [round?.status, round?.committed, round, commitRoundOutcome]);

  /**
   * Processes a single A-Z letter guess, updating score, streak combo, and audio/visual feedback.
   */
  const handleGuessLetter = useCallback(
    (rawLetter: string) => {
      const letter = rawLetter.toLowerCase();
      if (!/^[a-z]$/.test(letter)) {
        return;
      }

      soundEffects.unlock();

      setRound((prev) => {
        if (!prev || prev.status !== 'playing' || prev.isPaused) {
          return prev;
        }

        // Prevent duplicate guesses
        if (prev.guessedLetters.includes(letter)) {
          return prev;
        }

        const cfg = DIFFICULTY_CONFIGS[prev.difficulty];
        const nextGuessed = [...prev.guessedLetters, letter];
        const isHit = prev.word.includes(letter);

        if (isHit) {
          const nextCorrect = [...prev.correctLetters, letter];
          const nextCombo = prev.comboCount + 1;
          const occurrences = prev.word.split('').filter((ch) => ch === letter).length;
          const pointsEarned = Math.round((15 * occurrences + nextCombo * 5) * cfg.multiplier);
          const solved = prev.word.split('').every((ch) => nextGuessed.includes(ch));

          setGlowKey((k) => k + 1);

          if (solved) {
            soundEffects.playWin();
          } else {
            soundEffects.playCorrect();
          }

          return {
            ...prev,
            guessedLetters: nextGuessed,
            correctLetters: nextCorrect,
            comboCount: nextCombo,
            roundScore: prev.roundScore + pointsEarned,
            status: solved ? 'won' : 'playing',
          };
        } else {
          const nextIncorrectLetters = [...prev.incorrectLetters, letter];
          const nextIncorrectCount = prev.incorrectCount + 1;
          const lost = nextIncorrectCount >= prev.maxIncorrect;

          setShakeKey((k) => k + 1);

          if (lost) {
            soundEffects.playLoss();
          } else {
            soundEffects.playIncorrect();
          }

          return {
            ...prev,
            guessedLetters: nextGuessed,
            incorrectLetters: nextIncorrectLetters,
            incorrectCount: nextIncorrectCount,
            comboCount: 0,
            status: lost ? 'lost' : 'playing',
            lossReason: lost ? 'mistakes' : undefined,
          };
        }
      });
    },
    []
  );

  // Physical keyboard listener (A-Z guesses + Escape to pause/resume)
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }

      if (view !== 'play' || !round || customModalMode || giveUpOpen) {
        return;
      }

      if (event.key === 'Escape' && round.status === 'playing') {
        event.preventDefault();
        setRound((prev) => (prev ? { ...prev, isPaused: !prev.isPaused } : prev));
        return;
      }

      if (!/^[a-zA-Z]$/.test(event.key)) {
        return;
      }

      event.preventDefault();
      handleGuessLetter(event.key);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, round, customModalMode, giveUpOpen, handleGuessLetter]);

  function startMode(
    mode: GameMode,
    customPayload?: { word: string; categoryLabel: string; description: string }
  ) {
    soundEffects.unlock();
    finalizedRoundRef.current = null;
    setShakeKey(0);
    setGlowKey(0);
    setGiveUpOpen(false);
    setRound(
      buildRound({
        mode,
        difficulty,
        categoryChoice,
        excludeWord: round?.word,
        customPayload,
      })
    );
    setView('play');
  }

  function handleRevealDescriptionHint() {
    if (!round || round.status !== 'playing' || round.descriptionRevealed) {
      return;
    }
    if (round.hintsUsed >= round.maxHints) {
      return;
    }
    soundEffects.unlock();
    soundEffects.playHint();
    setRound((prev) =>
      prev
        ? {
            ...prev,
            descriptionRevealed: true,
            hintsUsed: prev.hintsUsed + 1,
            roundScore: Math.max(0, prev.roundScore - 15),
          }
        : prev
    );
  }

  function handleRevealLetterHint() {
    if (!round || round.status !== 'playing' || round.hintsUsed >= round.maxHints) {
      return;
    }
    const hiddenLetters = Array.from(
      new Set(
        round.word.split('').filter((ch) => !round.guessedLetters.includes(ch))
      )
    );
    if (hiddenLetters.length === 0) {
      return;
    }

    soundEffects.unlock();
    soundEffects.playHint();

    const randomChar = hiddenLetters[Math.floor(Math.random() * hiddenLetters.length)];
    setGlowKey((k) => k + 1);

    setRound((prev) => {
      if (!prev || prev.status !== 'playing') {
        return prev;
      }
      const nextGuessed = [...prev.guessedLetters, randomChar];
      const nextCorrect = [...prev.correctLetters, randomChar];
      const solved = prev.word.split('').every((ch) => nextGuessed.includes(ch));

      if (solved) {
        soundEffects.playWin();
      }

      return {
        ...prev,
        guessedLetters: nextGuessed,
        correctLetters: nextCorrect,
        hintsUsed: prev.hintsUsed + 1,
        roundScore: Math.max(0, prev.roundScore - 25),
        status: solved ? 'won' : 'playing',
      };
    });
  }

  function handleConfirmGiveUp() {
    setGiveUpOpen(false);
    soundEffects.playLoss();
    setRound((prev) =>
      prev
        ? {
            ...prev,
            status: 'lost',
            lossReason: 'giveup',
          }
        : prev
    );
  }

  function handleRestartCurrentWord() {
    if (!round) {
      return;
    }
    finalizedRoundRef.current = null;
    setShakeKey(0);
    setGlowKey(0);
    const cfg = DIFFICULTY_CONFIGS[round.difficulty];
    setRound({
      ...round,
      guessedLetters: [],
      correctLetters: [],
      incorrectLetters: [],
      incorrectCount: 0,
      roundScore: 0,
      comboCount: 0,
      hintsUsed: 0,
      descriptionRevealed: false,
      status: 'playing',
      lossReason: undefined,
      timeRemaining: cfg.timeLimitSeconds,
      isPaused: false,
      newlyUnlockedIds: [],
      finalScoreEarned: 0,
      committed: false,
    });
  }

  function handleUpdateSettings(partial: Partial<GameSettings>) {
    setProfile((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...partial,
      },
    }));
  }

  function handleResetAllData() {
    finalizedRoundRef.current = null;
    setProfile(resetProfileData(true));
  }

  // Compute word reveal progress percentage
  const wordProgress = useMemo(() => {
    if (!round) {
      return { revealed: 0, total: 1, percent: 0 };
    }
    const letters = round.word.split('');
    const revealed = letters.filter((ch) => round.guessedLetters.includes(ch)).length;
    return {
      revealed,
      total: letters.length,
      percent: Math.round((revealed / letters.length) * 100),
    };
  }, [round]);

  const navItems: Array<{ id: ActiveView; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'howToPlay', label: 'How to Play' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-50 flex flex-col relative">
      <BackgroundCanvas reducedMotion={profile.settings.reducedMotion} />

      <ConfettiBurst
        active={view === 'play' && round?.status === 'won'}
        reducedMotion={profile.settings.reducedMotion}
      />

      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/75 dark:bg-slate-950/65 border-b border-white/60 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('home')}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-300 dark:via-cyan-300 dark:to-pink-300 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ultimate Hangman
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEffects.unlock();
                  soundEffects.playClick();
                  setView(item.id);
                }}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                  view === item.id
                    ? 'text-indigo-700 dark:text-cyan-300 border-b-2 border-indigo-600 dark:border-cyan-300'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <RippleButton
            type="button"
            onClick={() => startMode('classic')}
            className="px-4 py-2 min-h-[40px] rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20 hover:opacity-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Play Now
          </RippleButton>
        </div>

        {/* Mobile Nav Strip */}
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden px-4 pb-2.5 flex items-center gap-4 overflow-x-auto text-xs font-medium"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEffects.unlock();
                soundEffects.playClick();
                setView(item.id);
              }}
              className={`whitespace-nowrap shrink-0 py-1 ${
                view === item.id
                  ? 'text-indigo-700 dark:text-cyan-300 font-bold'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7">
        {view === 'home' && (
          <HomeView
            profile={profile}
            difficulty={difficulty}
            categoryChoice={categoryChoice}
            onChangeDifficulty={setDifficulty}
            onChangeCategory={setCategoryChoice}
            onPlayClassic={() => startMode('classic')}
            onPlayDaily={() => startMode('daily')}
            onPlayTimed={() => startMode('timed')}
            onOpenCustom={() => setCustomModalMode('custom')}
            onOpenMultiplayer={() => setCustomModalMode('multiplayer')}
            onNavigate={(tab) => setView(tab)}
          />
        )}

        {view === 'leaderboard' && <LeaderboardView profile={profile} />}

        {view === 'achievements' && <AchievementsView profile={profile} />}

        {view === 'howToPlay' && <HowToPlayView onPlayNow={() => startMode('classic')} />}

        {view === 'settings' && (
          <SettingsView
            settings={profile.settings}
            onUpdateSettings={handleUpdateSettings}
            onResetAllData={handleResetAllData}
          />
        )}

        {view === 'play' && round && (
          <div className="flex flex-col gap-6 animate-page-enter">
            {/* Game Arena HUD */}
            <section
              aria-label="Game HUD"
              className="rounded-2xl p-4 sm:p-5 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm tabular-nums">
                <span className="font-display font-bold text-slate-900 dark:text-white capitalize">
                  {round.mode === 'multiplayer' ? 'Pass & Play' : `${round.mode} Mode`}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="font-semibold text-indigo-700 dark:text-cyan-300">
                  {round.category}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="capitalize text-slate-600 dark:text-slate-300">
                  {round.difficulty}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  Score: {round.roundScore}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="text-slate-600 dark:text-slate-300">
                  Streak: {profile.currentStreak}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {round.mode === 'timed' && (
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-sm font-bold tabular-nums ${
                      round.timeRemaining <= 10
                        ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-400/50'
                        : 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border border-cyan-400/40'
                    }`}
                  >
                    <Timer className="w-4 h-4" aria-hidden="true" />
                    <span>{round.timeRemaining}s</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    handleUpdateSettings({ soundEnabled: !profile.settings.soundEnabled })
                  }
                  aria-label={profile.settings.soundEnabled ? 'Mute sound' : 'Unmute sound'}
                  className="p-2.5 min-h-[40px] rounded-xl bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-cyan-400 cursor-pointer"
                >
                  {profile.settings.soundEnabled ? (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleUpdateSettings({
                      theme: profile.settings.theme === 'dark' ? 'light' : 'dark',
                    })
                  }
                  aria-label="Toggle color theme"
                  className="p-2.5 min-h-[40px] rounded-xl bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-cyan-400 cursor-pointer"
                >
                  {profile.settings.theme === 'dark' ? (
                    <Sun className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Moon className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <RippleButton
                  type="button"
                  disabled={round.status !== 'playing'}
                  onClick={() =>
                    setRound((prev) => (prev ? { ...prev, isPaused: !prev.isPaused } : prev))
                  }
                  className="px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:border-cyan-400 cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </RippleButton>

                <RippleButton
                  type="button"
                  onClick={handleRestartCurrentWord}
                  className="px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:border-cyan-400 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restart</span>
                </RippleButton>

                <RippleButton
                  type="button"
                  onClick={() =>
                    round.mode === 'custom' || round.mode === 'multiplayer'
                      ? setCustomModalMode(round.mode)
                      : startMode(round.mode === 'daily' ? 'classic' : round.mode)
                  }
                  className="px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:border-cyan-400 cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>New Word</span>
                </RippleButton>

                {round.status === 'playing' && (
                  <RippleButton
                    type="button"
                    onClick={() => setGiveUpOpen(true)}
                    className="px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold bg-rose-500/15 border border-rose-400/40 text-rose-700 dark:text-rose-300 hover:bg-rose-500/25 cursor-pointer whitespace-nowrap"
                  >
                    <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Give Up</span>
                  </RippleButton>
                )}
              </div>
            </section>

            {/* Word Display + Progress + Hangman Figure */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-4">
                <UltimateHangmanFigure
                  incorrectCount={round.incorrectCount}
                  maxIncorrect={round.maxIncorrect}
                  status={round.status}
                  shakeKey={shakeKey}
                  glowKey={glowKey}
                />
              </div>

              <div className="lg:col-span-8 flex flex-col gap-5">
                {/* Hidden Word Display Card */}
                <div className="rounded-2xl p-5 sm:p-6 bg-white/75 dark:bg-white/8 border border-white/70 dark:border-white/15 backdrop-blur-xl shadow-lg flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                    <span>
                      Word Progress: {wordProgress.revealed} / {wordProgress.total} letters (
                      {wordProgress.percent}%)
                    </span>
                    <span>
                      Remaining Attempts: {round.maxIncorrect - round.incorrectCount}
                    </span>
                  </div>

                  {/* Smooth Progress Bar */}
                  <div className="h-2.5 w-full rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                    <div
                      style={{ width: `${wordProgress.percent}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 transition-all duration-300"
                    />
                  </div>

                  {/* Letter Tiles */}
                  <div
                    aria-label="Word letters"
                    className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-3"
                  >
                    {round.word.split('').map((char, idx) => {
                      const revealed =
                        !round.isPaused &&
                        (round.guessedLetters.includes(char) || round.status === 'lost');
                      const missedReveal =
                        round.status === 'lost' && !round.guessedLetters.includes(char);

                      return (
                        <div
                          key={`${idx}-${revealed}`}
                          className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-2 flex items-center justify-center font-mono text-2xl sm:text-3xl font-bold transition-all ${
                            round.isPaused
                              ? 'bg-slate-200/70 dark:bg-white/5 border-slate-300 dark:border-white/15 text-slate-400'
                              : missedReveal
                              ? 'bg-rose-500/15 border-rose-400 text-rose-700 dark:text-rose-300 animate-tile-reveal'
                              : revealed
                              ? 'bg-gradient-to-br from-purple-500/15 via-blue-500/15 to-cyan-500/15 border-cyan-500 dark:border-cyan-400 text-slate-900 dark:text-white shadow-[0_0_16px_rgba(6,182,212,0.2)] animate-tile-reveal'
                              : 'bg-white/60 dark:bg-white/6 border-slate-300/80 dark:border-white/20 text-transparent'
                          }`}
                        >
                          {round.isPaused ? '?' : revealed ? char.toUpperCase() : '_'}
                        </div>
                      );
                    })}
                  </div>

                  {/* Intelligent Hint System */}
                  <div className="pt-4 border-t border-slate-200/70 dark:border-white/15 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                        <Lightbulb className="w-4 h-4 text-amber-500" aria-hidden="true" />
                        <span>Intelligent Hints</span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          ({round.maxHints - round.hintsUsed} / {round.maxHints} left)
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <RippleButton
                          type="button"
                          disabled={
                            round.status !== 'playing' ||
                            round.descriptionRevealed ||
                            round.hintsUsed >= round.maxHints
                          }
                          onClick={handleRevealDescriptionHint}
                          className="px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold bg-amber-500/15 border border-amber-400/40 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-default"
                        >
                          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Word Clue (-15 pts)</span>
                        </RippleButton>

                        <RippleButton
                          type="button"
                          disabled={
                            round.status !== 'playing' ||
                            round.hintsUsed >= round.maxHints
                          }
                          onClick={handleRevealLetterHint}
                          className="px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold bg-purple-500/15 border border-purple-400/40 text-purple-800 dark:text-purple-200 hover:bg-purple-500/25 cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-default"
                        >
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reveal Letter (-25 pts)</span>
                        </RippleButton>
                      </div>
                    </div>

                    {round.descriptionRevealed && (
                      <p className="text-sm text-slate-700 dark:text-slate-200 bg-amber-500/10 border border-amber-400/30 rounded-xl px-4 py-2.5">
                        <span className="font-semibold">Clue:</span> {round.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Virtual Keyboard */}
                <VirtualKeyboard
                  correctLetters={round.correctLetters}
                  incorrectLetters={round.incorrectLetters}
                  disabled={round.status !== 'playing' || round.isPaused}
                  onGuess={handleGuessLetter}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <GiveUpModal
        open={giveUpOpen}
        onCancel={() => setGiveUpOpen(false)}
        onConfirm={handleConfirmGiveUp}
      />

      <PauseModal
        open={Boolean(view === 'play' && round?.isPaused && round.status === 'playing')}
        onResume={() =>
          setRound((prev) => (prev ? { ...prev, isPaused: false } : prev))
        }
        onExitHome={() => {
          setRound((prev) => (prev ? { ...prev, isPaused: false } : prev));
          setView('home');
        }}
      />

      <CustomWordModal
        open={customModalMode !== null}
        mode={customModalMode ?? 'custom'}
        onCancel={() => setCustomModalMode(null)}
        onStart={(payload) => {
          const targetMode = customModalMode ?? 'custom';
          setCustomModalMode(null);
          setLastCustomPayload(payload);
          startMode(targetMode, payload);
        }}
      />

      {view === 'play' && round && round.status !== 'playing' && (
        <GameCompletionModal
          open
          won={round.status === 'won'}
          secretWord={round.word}
          roundScore={round.finalScoreEarned}
          streak={profile.currentStreak}
          mode={round.mode}
          newlyUnlockedIds={round.newlyUnlockedIds}
          lossReason={round.lossReason}
          onPlayAgain={() => {
            if (round.mode === 'custom' || round.mode === 'multiplayer') {
              if (round.status === 'lost' && lastCustomPayload) {
                startMode(round.mode, lastCustomPayload);
              } else {
                setCustomModalMode(round.mode);
              }
            } else if (round.mode === 'daily') {
              startMode('classic');
            } else {
              startMode(round.mode);
            }
          }}
          onGoHome={() => setView('home')}
        />
      )}
    </div>
  );
}
