// Keyboard and mouse controls for WORDWEAVE.
// Mouse: click a tile to add it to the traced word; click the last tile again
// to submit the word; click an earlier tile to trim back to it; click a far
// tile to start a new trace there. Enter submits, Backspace trims one letter,
// Esc clears the trace, H hints, F shuffles, P pauses, M mutes.
import { BOARD_SIZE } from './board.js';
import { SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, addToPath, clearPath, submitPath, useHint, useShuffle } from './game.js';
import { sounds } from './sounds.js';

export function createInput(game, hooks) {
  let focus = 12;

  function announce(message) {
    const status = document.getElementById('status');
    if (status) status.textContent = message;
  }

  function onTile(cell) {
    if (game.screen !== SCREEN_PLAY) return;
    const result = addToPath(game, cell);
    if (result === 'added') {
      if (!game.muted) sounds.pick();
    } else if (result === 'submit') {
      submitWord();
    } else if (result === 'far') {
      announce('That tile is not next to your last letter. Pick a neighbour.');
    }
    hooks.render();
  }

  function submitWord() {
    const levelBefore = game.level;
    const result = submitPath(game);
    if (game.muted) return;
    if (result === 'word') {
      sounds.score(game.chain);
      if (game.level > levelBefore) sounds.level();
    } else if (result === 'noword' || result === 'short') {
      sounds.wrong();
    }
  }

  function moveFocus(dr, dc) {
    const row = Math.floor(focus / BOARD_SIZE);
    const col = focus % BOARD_SIZE;
    const nextRow = Math.min(BOARD_SIZE - 1, Math.max(0, row + dr));
    const nextCol = Math.min(BOARD_SIZE - 1, Math.max(0, col + dc));
    focus = nextRow * BOARD_SIZE + nextCol;
    const tile = document.querySelector(`.tile[data-cell="${focus}"]`);
    if (tile) tile.focus();
  }

  function onKey(event) {
    if (event.key === 'm' || event.key === 'M') {
      game.muted = !game.muted;
      hooks.render();
      return;
    }
    if (game.screen === SCREEN_TITLE && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      hooks.start();
      return;
    }
    if (game.screen === SCREEN_OVER && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      hooks.start();
      return;
    }
    if (game.screen === SCREEN_PAUSED && (event.key === 'p' || event.key === 'P' || event.key === ' ' || event.key === 'Enter' || event.key === 'Escape')) {
      event.preventDefault();
      hooks.resume();
      return;
    }
    if (game.screen !== SCREEN_PLAY) return;
    switch (event.key) {
      case 'ArrowUp': event.preventDefault(); moveFocus(-1, 0); break;
      case 'ArrowDown': event.preventDefault(); moveFocus(1, 0); break;
      case 'ArrowLeft': event.preventDefault(); moveFocus(0, -1); break;
      case 'ArrowRight': event.preventDefault(); moveFocus(0, 1); break;
      case ' ': {
        event.preventDefault();
        const result = addToPath(game, focus);
        if (result === 'added' && !game.muted) sounds.pick();
        else if (result === 'submit') submitWord();
        hooks.render();
        break;
      }
      case 'Enter': {
        event.preventDefault();
        submitWord();
        hooks.render();
        break;
      }
      case 'Backspace': {
        event.preventDefault();
        game.path = game.path.slice(0, -1);
        hooks.render();
        break;
      }
      case 'Escape': {
        clearPath(game);
        hooks.render();
        break;
      }
      case 'h': case 'H': useHint(game); hooks.render(); break;
      case 'f': case 'F': useShuffle(game); hooks.render(); break;
      case 'p': case 'P': hooks.pause(); break;
      default: break;
    }
  }

  document.addEventListener('keydown', onKey);
  return { onTile, submitWord, announce };
}
