// The letter board: a 5 by 5 grid of tiles. Words are scored by tracing adjacent
// tiles (all eight directions, never reusing a tile). Clearing a word drops the
// tiles above down and draws fresh letters from the bag at the top.
import { BY_LENGTH, PREFIXES, WORDS, drawLetter } from './words.js';

export const BOARD_SIZE = 5;
/** A tile stays warm this many seconds after the word that used it scored. */
export const WARM_SECONDS = 12;
/** Chance a freshly drawn tile is gold (double letter points). */
const GOLD_CHANCE = 0.09;
/** Gold tiles on the board at the start of a game. */
const START_GOLD = 3;

export function cellIndex(row, col) {
  return row * BOARD_SIZE + col;
}
export function cellRow(index) {
  return Math.floor(index / BOARD_SIZE);
}
export function cellCol(index) {
  return index % BOARD_SIZE;
}

/** The eight neighbours of a cell, inside the board. */
export function neighbours(index) {
  const row = cellRow(index);
  const col = cellCol(index);
  const out = [];
  for (let dr = -1; dr <= 1; dr += 1) {
    for (let dc = -1; dc <= 1; dc += 1) {
      if (dr === 0 && dc === 0) continue;
      const r = row + dr;
      const c = col + dc;
      if (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE) out.push(cellIndex(r, c));
    }
  }
  return out;
}

/** A random walk of `length` cells that never revisits a cell, or null when stuck. */
export function randomPath(random, length, start) {
  const path = [start === undefined ? Math.floor(random() * BOARD_SIZE * BOARD_SIZE) : start];
  const used = new Set(path);
  while (path.length < length) {
    const options = neighbours(path[path.length - 1]).filter((cell) => !used.has(cell));
    if (options.length === 0) return null;
    const next = options[Math.floor(random() * options.length)];
    path.push(next);
    used.add(next);
  }
  return path;
}

/** Lay one dictionary word onto the grid along a random path. */
function plantWord(grid, random, word) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const path = randomPath(random, word.length);
    if (path === null) continue;
    for (let i = 0; i < word.length; i += 1) grid[path[i]] = word[i];
    return true;
  }
  return false;
}

/** A fresh board: a few real words planted in it, the rest drawn from the bag. */
export function createBoard(random) {
  const grid = [];
  for (let i = 0; i < BOARD_SIZE * BOARD_SIZE; i += 1) grid.push(drawLetter(random));
  const gold = new Set();
  const seedWords = BY_LENGTH.filter((w) => w.length >= 4 && w.length <= 6);
  for (let n = 0; n < 3; n += 1) {
    const word = seedWords[Math.floor(random() * seedWords.length)];
    plantWord(grid, random, word);
  }
  while (gold.size < START_GOLD) gold.add(Math.floor(random() * grid.length));
  return {
    grid,
    gold,
    /** warm[cell] counts down from WARM_SECONDS after its word scores; 0 means cold. */
    warm: new Array(grid.length).fill(0),
  };
}

/** The word spelled by a path of cells, as a string. */
export function pathWord(board, path) {
  return path.map((cell) => board.grid[cell]).join('');
}

/** True when every step of the path is a neighbour of the previous cell. */
export function pathIsConnected(path) {
  for (let i = 1; i < path.length; i += 1) {
    if (!neighbours(path[i - 1]).includes(path[i])) return false;
  }
  return true;
}

/**
 * All dictionary words formable on this board, as { word, path } pairs, longest
 * first. The search walks adjacent cells and prunes with the prefix set.
 */
export function findWordsOnBoard(board, limit = 40) {
  const found = [];
  const seen = new Set();
  const cells = board.grid.length;
  function walk(cell, path, letters) {
    if (found.length >= limit) return;
    if (letters.length >= 3 && WORDS.has(letters) && !seen.has(letters)) {
      seen.add(letters);
      found.push({ word: letters, path: [...path] });
    }
    if (letters.length >= 8 || !PREFIXES.has(letters)) return;
    for (const next of neighbours(cell)) {
      if (path.includes(next)) continue;
      walk(next, [...path, next], letters + board.grid[next]);
    }
  }
  for (let cell = 0; cell < cells; cell += 1) walk(cell, [cell], board.grid[cell]);
  found.sort((a, b) => b.word.length - a.word.length || b.word.localeCompare(a.word));
  return found;
}

/** One playable word on the board, or null when the board is dead. */
export function findAnyWord(board) {
  const words = findWordsOnBoard(board, 1);
  return words.length > 0 ? words[0] : null;
}

/** Clear the cells of a scored word: tiles above fall down (gold travels with its tile), fresh letters enter at the top. */
export function clearCells(board, random, cells) {
  const cleared = new Set(cells);
  for (let col = 0; col < BOARD_SIZE; col += 1) {
    const kept = [];
    for (let row = BOARD_SIZE - 1; row >= 0; row -= 1) {
      const cell = cellIndex(row, col);
      if (!cleared.has(cell)) kept.push({ letter: board.grid[cell], gold: board.gold.has(cell) });
    }
    let row = BOARD_SIZE - 1;
    for (const tile of kept) {
      const cell = cellIndex(row, col);
      board.grid[cell] = tile.letter;
      if (tile.gold) board.gold.add(cell);
      else board.gold.delete(cell);
      row -= 1;
    }
    while (row >= 0) {
      const cell = cellIndex(row, col);
      board.grid[cell] = drawLetter(random);
      if (random() < GOLD_CHANCE) board.gold.add(cell);
      else board.gold.delete(cell);
      row -= 1;
    }
  }
}

/** Reshuffle every letter (gold tiles stay gold) until a word is playable. */
export function shuffleBoard(board, random) {
  const letters = [...board.grid];
  for (let tries = 0; tries < 30; tries += 1) {
    for (let i = letters.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    board.grid = [...letters];
    if (findAnyWord(board) !== null) return true;
  }
  return false;
}
