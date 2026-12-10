export const CATEGORY_WORDS = {
  Animals: ['falcon', 'turtle', 'jaguar', 'otter', 'badger'],
  Technology: ['python', 'router', 'server', 'binary', 'kernel'],
  Science: ['planet', 'photon', 'oxygen', 'neuron', 'quartz'],
  Geography: ['canyon', 'island', 'glacier', 'desert', 'valley'],
} as const;

export type WordCategory = keyof typeof CATEGORY_WORDS;
export type CategorySelection = WordCategory | 'Random';

export const CATEGORIES = Object.keys(CATEGORY_WORDS) as WordCategory[];
export const WORD_LIST = Object.values(CATEGORY_WORDS).flat();
export const MAX_INCORRECT_GUESSES = 6;

export type GameStatus = 'SETUP' | 'PLAYING' | 'WON' | 'LOST';

export type ConsoleEntryKind =
  | 'system'
  | 'input'
  | 'correct'
  | 'incorrect'
  | 'notice'
  | 'win'
  | 'loss';

export interface ConsoleEntry {
  id: number;
  kind: ConsoleEntryKind;
  text: string;
}

export interface RoundRecord {
  round: number;
  word: string;
  category: WordCategory;
  outcome: 'Won' | 'Lost';
  incorrectCount: number;
}

export interface LetterFrequency {
  guesses: number;
  hits: number;
  misses: number;
}

export interface HangmanState {
  round: number;
  selectedCategory: CategorySelection;
  activeCategory: WordCategory;
  secretWord: string;
  guessedLetters: string[];
  incorrectLetters: string[];
  correctLetters: string[];
  incorrectCount: number;
  status: GameStatus;
  log: ConsoleEntry[];
  wins: number;
  losses: number;
  history: RoundRecord[];
  letterFrequencies: Record<string, LetterFrequency>;
}

let nextEntryId = 1;

function createEntry(kind: ConsoleEntryKind, text: string): ConsoleEntry {
  return {
    id: nextEntryId++,
    kind,
    text,
  };
}

export function resolveCategory(selection: CategorySelection): WordCategory {
  if (selection !== 'Random') {
    return selection;
  }
  const index = Math.floor(Math.random() * CATEGORIES.length);
  return CATEGORIES[index];
}

export function pickRandomWord(category: WordCategory, excludeWord?: string): string {
  const words = CATEGORY_WORDS[category];
  const candidates =
    excludeWord && words.length > 1
      ? words.filter((word) => word !== excludeWord)
      : [...words];
  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex];
}

export function formatMaskedWord(secretWord: string, guessedLetters: string[]): string {
  return secretWord
    .split('')
    .map((letter) => (guessedLetters.includes(letter) ? letter.toUpperCase() : '_'))
    .join(' ');
}

export function isWordSolved(secretWord: string, guessedLetters: string[]): boolean {
  return secretWord.split('').every((letter) => guessedLetters.includes(letter));
}

export function createSetupState(
  selectedCategory: CategorySelection = 'Random',
  round = 1,
  wins = 0,
  losses = 0,
  history: RoundRecord[] = [],
  letterFrequencies: Record<string, LetterFrequency> = {}
): HangmanState {
  return {
    round,
    selectedCategory,
    activeCategory: selectedCategory === 'Random' ? CATEGORIES[0] : selectedCategory,
    secretWord: '',
    guessedLetters: [],
    incorrectLetters: [],
    correctLetters: [],
    incorrectCount: 0,
    status: 'SETUP',
    wins,
    losses,
    history,
    letterFrequencies,
    log: [],
  };
}

export function createRoundState(
  round: number,
  wins: number,
  losses: number,
  history: RoundRecord[],
  letterFrequencies: Record<string, LetterFrequency> = {},
  selectedCategory: CategorySelection = 'Random',
  excludeWord?: string
): HangmanState {
  const activeCategory = resolveCategory(selectedCategory);
  const secretWord = pickRandomWord(activeCategory, excludeWord);
  const initialMasked = formatMaskedWord(secretWord, []);

  return {
    round,
    selectedCategory,
    activeCategory,
    secretWord,
    guessedLetters: [],
    incorrectLetters: [],
    correctLetters: [],
    incorrectCount: 0,
    status: 'PLAYING',
    wins,
    losses,
    history,
    letterFrequencies,
    log: [
      createEntry('system', `Hangman — Round ${round} (${activeCategory})`),
      createEntry(
        'system',
        `A ${secretWord.length}-letter word has been chosen from the ${activeCategory} category.`
      ),
      createEntry('system', `Word: ${initialMasked}`),
      createEntry(
        'system',
        `Incorrect guesses remaining: ${MAX_INCORRECT_GUESSES} of ${MAX_INCORRECT_GUESSES}. Enter one letter at a time.`
      ),
    ],
  };
}

export function processGuess(state: HangmanState, rawInput: string): HangmanState {
  if (state.status !== 'PLAYING') {
    return state;
  }

  const trimmed = rawInput.trim();
  const nextLog = [...state.log];

  if (trimmed.length === 0) {
    nextLog.push(createEntry('notice', 'Please enter a single letter (a-z).'));
    return { ...state, log: nextLog };
  }

  nextLog.push(createEntry('input', trimmed));

  const normalized = trimmed.toLowerCase();

  if (normalized.length !== 1 || !/^[a-z]$/.test(normalized)) {
    nextLog.push(
      createEntry('notice', `Invalid input "${trimmed}". Enter one alphabetical letter (a-z).`)
    );
    return { ...state, log: nextLog };
  }

  if (state.guessedLetters.includes(normalized)) {
    nextLog.push(
      createEntry(
        'notice',
        `You already guessed "${normalized.toUpperCase()}". Try a different letter.`
      )
    );
    return { ...state, log: nextLog };
  }

  const updatedGuessed = [...state.guessedLetters, normalized];
  const prevFreq = state.letterFrequencies[normalized] ?? {
    guesses: 0,
    hits: 0,
    misses: 0,
  };

  if (state.secretWord.includes(normalized)) {
    const updatedCorrect = [...state.correctLetters, normalized];
    const updatedFrequencies: Record<string, LetterFrequency> = {
      ...state.letterFrequencies,
      [normalized]: {
        guesses: prevFreq.guesses + 1,
        hits: prevFreq.hits + 1,
        misses: prevFreq.misses,
      },
    };
    const masked = formatMaskedWord(state.secretWord, updatedGuessed);
    const solved = isWordSolved(state.secretWord, updatedGuessed);

    nextLog.push(
      createEntry('correct', `Correct! "${normalized.toUpperCase()}" is in the word.`)
    );
    nextLog.push(createEntry('system', `Word: ${masked}`));

    if (solved) {
      const remaining = MAX_INCORRECT_GUESSES - state.incorrectCount;
      nextLog.push(
        createEntry(
          'win',
          `You won! The word is "${state.secretWord.toUpperCase()}" (${remaining} incorrect guesses remaining).`
        )
      );
      return {
        ...state,
        guessedLetters: updatedGuessed,
        correctLetters: updatedCorrect,
        letterFrequencies: updatedFrequencies,
        status: 'WON',
        wins: state.wins + 1,
        history: [
          {
            round: state.round,
            word: state.secretWord,
            category: state.activeCategory,
            outcome: 'Won',
            incorrectCount: state.incorrectCount,
          },
          ...state.history,
        ],
        log: nextLog,
      };
    }

    const remaining = MAX_INCORRECT_GUESSES - state.incorrectCount;
    nextLog.push(
      createEntry(
        'system',
        `Incorrect guesses remaining: ${remaining} of ${MAX_INCORRECT_GUESSES}.`
      )
    );

    return {
      ...state,
      guessedLetters: updatedGuessed,
      correctLetters: updatedCorrect,
      letterFrequencies: updatedFrequencies,
      log: nextLog,
    };
  } else {
    const updatedIncorrectLetters = [...state.incorrectLetters, normalized];
    const updatedIncorrectCount = state.incorrectCount + 1;
    const updatedFrequencies: Record<string, LetterFrequency> = {
      ...state.letterFrequencies,
      [normalized]: {
        guesses: prevFreq.guesses + 1,
        hits: prevFreq.hits,
        misses: prevFreq.misses + 1,
      },
    };
    const remaining = MAX_INCORRECT_GUESSES - updatedIncorrectCount;
    const masked = formatMaskedWord(state.secretWord, updatedGuessed);

    nextLog.push(
      createEntry('incorrect', `Incorrect. "${normalized.toUpperCase()}" is not in the word.`)
    );

    if (updatedIncorrectCount >= MAX_INCORRECT_GUESSES) {
      nextLog.push(
        createEntry(
          'loss',
          `Game over. You used all ${MAX_INCORRECT_GUESSES} incorrect guesses. The word was "${state.secretWord.toUpperCase()}".`
        )
      );
      return {
        ...state,
        guessedLetters: updatedGuessed,
        incorrectLetters: updatedIncorrectLetters,
        incorrectCount: updatedIncorrectCount,
        letterFrequencies: updatedFrequencies,
        status: 'LOST',
        losses: state.losses + 1,
        history: [
          {
            round: state.round,
            word: state.secretWord,
            category: state.activeCategory,
            outcome: 'Lost',
            incorrectCount: updatedIncorrectCount,
          },
          ...state.history,
        ],
        log: nextLog,
      };
    }

    nextLog.push(createEntry('system', `Word: ${masked}`));
    nextLog.push(
      createEntry(
        'system',
        `Incorrect guesses remaining: ${remaining} of ${MAX_INCORRECT_GUESSES}.`
      )
    );

    return {
      ...state,
      guessedLetters: updatedGuessed,
      incorrectLetters: updatedIncorrectLetters,
      incorrectCount: updatedIncorrectCount,
      letterFrequencies: updatedFrequencies,
      log: nextLog,
    };
  }
}
