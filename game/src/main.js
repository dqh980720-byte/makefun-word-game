// Boot and the one loop: the world advances in fixed 1/60 s steps, the renderer
// paints what is there. The game moves between four screens: title, play, paused
// and game over.
//
// ?seed=N fixes the board and the letter draws. ?shot=start|play|weave|end
// (with &seed=N) stages that scene instead of running the loop, paints it and
// sets window.__shotReady for a screenshot.
import { findWordsOnBoard } from './board.js';
import { SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, createGame, createRandom, newGame, tick, useHint, useShuffle } from './game.js';
import { buildBoard, render } from './render.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';
import { sounds } from './sounds.js';

const BEST_KEY = 'wordweave-best';
const STEP = 1 / 60;
/** The longest frame the loop catches up on; a longer stall is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const game = createGame(seed);
game.best = readBest();

// A handle for smoke tests and screenshots: the live game and a word finder.
window.__wordweave = { game, findWords: () => findWordsOnBoard(game.board, 5) };

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best then lasts this visit only.
  }
}

function runShot(name) {
  game.random = createRandom(seed);
  stageShot(name, game);
  render(game);
  requestAnimationFrame(() => {
    render(game);
    window.__shotReady = true;
  });
}

function runGame() {
  const input = createInput(game, {
    render: () => render(game),
    start: () => {
      newGame(game);
      render(game);
      input.announce('Playing. Trace letters to spell words.');
    },
    pause: () => {
      game.screen = SCREEN_PAUSED;
      render(game);
      input.announce('Paused.');
    },
    resume: () => {
      game.screen = SCREEN_PLAY;
      render(game);
      input.announce('Playing.');
    },
  });
  buildBoard(input.onTile);

  document.getElementById('startbtn').addEventListener('click', () => {
    newGame(game);
    render(game);
    input.announce('Playing. Trace letters to spell words.');
  });
  document.getElementById('againbtn').addEventListener('click', () => {
    newGame(game);
    render(game);
    input.announce('Playing again.');
  });
  document.getElementById('resumebtn').addEventListener('click', () => {
    game.screen = SCREEN_PLAY;
    render(game);
  });
  document.getElementById('restartbtn').addEventListener('click', () => {
    newGame(game);
    render(game);
  });
  document.getElementById('pausebtn').addEventListener('click', () => {
    if (game.screen === SCREEN_PLAY) {
      game.screen = SCREEN_PAUSED;
      render(game);
    }
  });
  document.getElementById('submitbtn').addEventListener('click', () => {
    input.submitWord();
    render(game);
  });
  document.getElementById('clearbtn').addEventListener('click', () => {
    game.path = [];
    render(game);
  });
  document.getElementById('hintbtn').addEventListener('click', () => {
    useHint(game);
    render(game);
  });
  document.getElementById('shufflebtn').addEventListener('click', () => {
    useShuffle(game);
    render(game);
  });
  document.getElementById('soundbtn').addEventListener('click', () => {
    game.muted = !game.muted;
    render(game);
  });

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.screen === SCREEN_PLAY) {
      game.screen = SCREEN_PAUSED;
      render(game);
    }
  });

  let accumulator = 0;
  let last = performance.now();
  let overSoundPlayed = false;

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    while (accumulator >= STEP) {
      if (game.screen === SCREEN_PLAY) tick(game, STEP);
      accumulator -= STEP;
    }
    if (game.screen === SCREEN_OVER && !overSoundPlayed) {
      overSoundPlayed = true;
      if (game.score > game.best) {
        game.best = game.score;
        saveBest(game.best);
      }
      if (!game.muted) sounds.over();
      input.announce(`Time up. Score ${game.score}. Best ${game.best}.`);
    }
    if (game.screen !== SCREEN_OVER) overSoundPlayed = false;
    render(game);
  }

  input.announce('WORDWEAVE. Press Space or click Start to play.');
  render(game);
  requestAnimationFrame(frame);
}

if (shot) {
  buildBoard(() => {});
  runShot(shot);
} else {
  runGame();
}
