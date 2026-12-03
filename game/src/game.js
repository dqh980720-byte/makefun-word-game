// WORDWEAVE's rules and state: one 120-second round on a 5 by 5 board.
// Trace adjacent letters to spell a word of 3 or more letters. A scored word
// clears its tiles, fresh letters cascade in, and the cells it used stay warm
// for 12 seconds: start your next word on a warm cell and the weave chain
// continues, multiplying the score. Start anywhere else and the chain breaks.
import { BOARD_SIZE, WARM_SECONDS, clearCells, createBoard, findAnyWord, findWordsOnBoard, pathIsConnected, pathWord, shuffleBoard } from './board.js';
import { LETTER_VALUE, WORDS } from './words.js';

export const GAME_SECONDS = 120;
export const MIN_WORD = 3;
export const HINTS_PER_GAME = 3;
export const SHUFFLES_PER_GAME = 3;
export const HINT_COST = 20;
export const LEVEL_POINTS = 250;
export const LEVEL_TIME_BONUS = 10;
export const MAX_CHAIN = 5;

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** mulberry32: a small seeded random generator, so a seed replays the same game. */
export function createRandom(seed) {
  let a = seed >>> 0;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createGame(seed) {
  const random = createRandom(seed);
  const game = {
    random,
    seed,
    screen: SCREEN_TITLE,
    board: createBoard(random),
    score: 0,
    best: 0,
    level: 1,
    timeLeft: GAME_SECONDS,
    chain: 1,
    wordsFound: [],
    bestWord: null,
    hintsLeft: HINTS_PER_GAME,
    shufflesLeft: SHUFFLES_PER_GAME,
    path: [],
    hintPath: null,
    hintTimer: 0,
    banner: null,
    bannerTimer: 0,
    shake: false,
    muted: false,
    over: false,
  };
  return game;
}

export function newGame(game) {
  game.board = createBoard(game.random);
  game.screen = SCREEN_PLAY;
  game.score = 0;
  game.level = 1;
  game.timeLeft = GAME_SECONDS;
  game.chain = 1;
  game.wordsFound = [];
  game.bestWord = null;
  game.hintsLeft = HINTS_PER_GAME;
  game.shufflesLeft = SHUFFLES_PER_GAME;
  game.path = [];
  game.hintPath = null;
  game.hintTimer = 0;
  game.banner = null;
  game.bannerTimer = 0;
  game.shake = false;
  game.over = false;
  if (findAnyWord(game.board) === null) shuffleBoard(game.board, game.random);
}

/** The word the current path spells, as a string. */
export function currentWord(game) {
  return pathWord(game.board, game.path);
}

/** Add a cell to the traced path, when it is adjacent to the last one. */
export function addToPath(game, cell) {
  if (game.screen !== SCREEN_PLAY) return 'idle';
  if (game.path.length === 0) {
    game.path = [cell];
    return 'added';
  }
  const last = game.path[game.path.length - 1];
  if (cell === last) return 'submit';
  const at = game.path.indexOf(cell);
  if (at >= 0) {
    game.path = game.path.slice(0, at + 1);
    return 'trimmed';
  }
  const row = Math.floor(cell / BOARD_SIZE);
  const col = cell % BOARD_SIZE;
  const lastRow = Math.floor(last / BOARD_SIZE);
  const lastCol = last % BOARD_SIZE;
  if (Math.abs(row - lastRow) > 1 || Math.abs(col - lastCol) > 1) return 'far';
  game.path.push(cell);
  return 'added';
}

export function clearPath(game) {
  game.path = [];
}

/** Points for a word: letter values (gold doubled), a length bonus, then the chain. */
export function scoreWord(game, word, path) {
  let letters = 0;
  for (let i = 0; i < path.length; i += 1) {
    const value = LETTER_VALUE[word[i]] ?? 1;
    letters += game.board.gold.has(path[i]) ? value * 2 : value;
  }
  const lengthBonus = 1 + 0.25 * (word.length - MIN_WORD);
  return Math.round(letters * lengthBonus * game.chain);
}

/**
 * Submit the traced path. Returns 'short' (under 3 letters), 'word' (scored),
 * or 'noword' (not in the dictionary). Scoring clears the tiles, warms the
 * cells the word used, and keeps or breaks the weave chain by where the word
 * started: a warm first cell continues the chain, any other cell restarts it.
 */
export function submitPath(game) {
  if (game.screen !== SCREEN_PLAY) return 'idle';
  const word = currentWord(game);
  if (game.path.length < MIN_WORD) {
    game.shake = true;
    showBanner(game, `Too short — words need ${MIN_WORD} letters or more.`, false);
    game.path = [];
    return 'short';
  }
  if (!pathIsConnected(game.path) || !WORDS.has(word)) {
    game.shake = true;
    showBanner(game, `"${word.toUpperCase()}" is not in the word list — try another.`, false);
    game.path = [];
    return 'noword';
  }
  const chained = game.board.warm[game.path[0]] > 0;
  game.chain = chained ? Math.min(game.chain + 1, MAX_CHAIN) : 1;
  const points = scoreWord(game, word, game.path);
  game.score += points;
  if (game.bestWord === null || points > game.bestWord.points) {
    game.bestWord = { word, points };
  }
  game.wordsFound.push({ word, points });
  const used = [...game.path];
  clearCells(game.board, game.random, used);
  for (const cell of used) game.board.warm[cell] = WARM_SECONDS;
  game.path = [];
  const level = 1 + Math.floor(game.score / LEVEL_POINTS);
  if (level > game.level) {
    game.level = level;
    game.timeLeft += LEVEL_TIME_BONUS;
    showBanner(game, `LEVEL ${level}! +${LEVEL_TIME_BONUS}s — the board grows hotter.`, true);
  } else if (chained && game.chain > 1) {
    showBanner(game, `WEAVE CHAIN x${game.chain}! ${word.toUpperCase()} +${points}`, true);
  } else {
    showBanner(game, `${word.toUpperCase()} +${points}`, true);
  }
  if (findAnyWord(game.board) === null) shuffleBoard(game.board, game.random);
  return 'word';
}

export function useHint(game) {
  if (game.screen !== SCREEN_PLAY || game.hintsLeft <= 0) return null;
  const words = findWordsOnBoard(game.board, 8);
  if (words.length === 0) return null;
  const pick = words[Math.floor(game.random() * words.length)];
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintPath = pick.path;
  game.hintTimer = 2.5;
  showBanner(game, `Hint: ${pick.word.toUpperCase()} is hiding here (-${HINT_COST} pts).`, false);
  return pick;
}

export function useShuffle(game) {
  if (game.screen !== SCREEN_PLAY || game.shufflesLeft <= 0) return false;
  game.shufflesLeft -= 1;
  game.path = [];
  shuffleBoard(game.board, game.random);
  showBanner(game, 'Board shuffled — fresh letters, fresh words.', false);
  return true;
}

export function showBanner(game, text, good) {
  game.banner = { text, good };
  game.bannerTimer = 2.6;
}

/** Advance the clock: the timer, the warm glow, the hint flash, the banner. */
export function tick(game, dt) {
  if (game.screen !== SCREEN_PLAY) return;
  game.timeLeft -= dt;
  for (let i = 0; i < game.board.warm.length; i += 1) {
    if (game.board.warm[i] > 0) game.board.warm[i] = Math.max(0, game.board.warm[i] - dt);
  }
  if (game.hintTimer > 0) {
    game.hintTimer -= dt;
    if (game.hintTimer <= 0) game.hintPath = null;
  }
  if (game.bannerTimer > 0) {
    game.bannerTimer -= dt;
    if (game.bannerTimer <= 0) game.banner = null;
  }
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = SCREEN_OVER;
    game.over = true;
    game.path = [];
    if (game.score > game.best) game.best = game.score;
  }
}
