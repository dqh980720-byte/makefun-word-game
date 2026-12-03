// The screenshot scenes behind ?shot=start|play|weave|end. Each one plays the
// real rules forward from a fresh game with a seeded autopilot, so every frame
// is what a short game really looks like and the same seed gives the same frame.
import { findWordsOnBoard } from './board.js';
import { SCREEN_OVER, newGame, submitPath, tick } from './game.js';

/** Play one word: prefer one that starts on a warm cell, so the weave chain grows. */
function playOneWord(game, preferWarm) {
  const words = findWordsOnBoard(game.board, 24);
  if (words.length === 0) return false;
  let pool = words;
  if (preferWarm) {
    const chained = words.filter((entry) => game.board.warm[entry.path[0]] > 0);
    if (chained.length > 0) pool = chained;
  }
  const pick = pool[Math.floor(game.random() * pool.length)];
  game.path = [...pick.path];
  return submitPath(game) === 'word';
}

/** Run the game forward, the autopilot playing a word every few seconds, until time runs out. */
function fastForward(game, wordEvery = 4) {
  let sinceWord = 0;
  for (let t = 0; game.screen !== SCREEN_OVER && t < 600; t += 0.25) {
    tick(game, 0.25);
    sinceWord += 0.25;
    if (sinceWord >= wordEvery && game.screen !== SCREEN_OVER) {
      playOneWord(game, true);
      sinceWord = 0;
    }
  }
}

/**
 * Set `game` to the named scene and return the screen to draw. Any other name
 * is the title scene: a fresh board behind the how-to-play panel.
 */
export function stageShot(name, game) {
  if (name === 'play') {
    newGame(game);
    playOneWord(game, false);
    playOneWord(game, true);
    const words = findWordsOnBoard(game.board, 24);
    if (words.length > 0) {
      const pick = words[Math.floor(game.random() * words.length)];
      game.path = pick.path.slice(0, Math.min(4, pick.path.length));
    }
    game.timeLeft = 87;
    return game.screen;
  }
  if (name === 'weave') {
    newGame(game);
    playOneWord(game, false);
    playOneWord(game, true);
    playOneWord(game, true);
    game.timeLeft = 64;
    return game.screen;
  }
  if (name === 'end') {
    newGame(game);
    fastForward(game);
    game.banner = null;
    game.bannerTimer = 0;
    return game.screen;
  }
  return game.screen;
}
