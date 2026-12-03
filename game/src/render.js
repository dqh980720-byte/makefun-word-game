// Painting WORDWEAVE into the page: the board tiles, the HUD, the word list,
// the banners and the title / pause / game-over screens. The game state lives
// in game.js; this file only turns it into DOM.
import { BOARD_SIZE } from './board.js';
import { GAME_SECONDS, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, currentWord } from './game.js';

const $ = (id) => document.getElementById(id);

let tiles = [];

export function buildBoard(onTile) {
  const board = $('board');
  board.innerHTML = '';
  tiles = [];
  for (let cell = 0; cell < BOARD_SIZE * BOARD_SIZE; cell += 1) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile';
    tile.dataset.cell = String(cell);
    tile.addEventListener('click', () => onTile(cell));
    tile.addEventListener('pointerdown', (event) => event.preventDefault());
    board.appendChild(tile);
    tiles.push(tile);
  }
}

function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function render(game) {
  renderBoard(game);
  renderHud(game);
  renderFound(game);
  renderScreens(game);
  renderBanner(game);
}

function renderBoard(game) {
  const boardEl = $('board');
  boardEl.classList.toggle('shake', game.shake);
  if (game.shake) {
    game.shake = false;
    window.setTimeout(() => boardEl.classList.remove('shake'), 350);
  }
  for (let cell = 0; cell < tiles.length; cell += 1) {
    const tile = tiles[cell];
    const letter = game.board.grid[cell];
    if (tile.textContent !== letter.toUpperCase()) tile.textContent = letter.toUpperCase();
    const order = game.path.indexOf(cell);
    tile.classList.toggle('selected', order >= 0);
    tile.dataset.order = order >= 0 ? String(order + 1) : '';
    tile.classList.toggle('warm', game.board.warm[cell] > 0);
    tile.classList.toggle('gold', game.board.gold.has(cell));
    tile.classList.toggle('hint', game.hintPath !== null && game.hintPath.includes(cell));
    tile.setAttribute('aria-label', `letter ${letter.toUpperCase()}${game.board.gold.has(cell) ? ', gold' : ''}${game.board.warm[cell] > 0 ? ', warm' : ''}`);
  }
}

function renderHud(game) {
  $('score').textContent = String(game.score);
  $('best').textContent = String(Math.max(game.best, game.score));
  $('level').textContent = String(game.level);
  $('time').textContent = formatTime(game.timeLeft);
  const fill = $('timefill');
  fill.style.width = `${(game.timeLeft / GAME_SECONDS) * 100}%`;
  fill.classList.toggle('low', game.timeLeft <= 20);
  const chain = $('chain');
  chain.textContent = game.chain > 1 ? `WEAVE x${game.chain}` : 'WEAVE x1';
  chain.classList.toggle('hot', game.chain > 1);
  $('hintbtn').textContent = `Hint (${game.hintsLeft}) -20`;
  $('hintbtn').disabled = game.hintsLeft <= 0 || game.screen !== SCREEN_PLAY;
  $('shufflebtn').textContent = `Shuffle (${game.shufflesLeft})`;
  $('shufflebtn').disabled = game.shufflesLeft <= 0 || game.screen !== SCREEN_PLAY;
  $('submitbtn').disabled = game.path.length < 3 || game.screen !== SCREEN_PLAY;
  $('clearbtn').disabled = game.path.length === 0 || game.screen !== SCREEN_PLAY;
  $('soundbtn').textContent = game.muted ? 'Sound off' : 'Sound on';
  const word = currentWord(game);
  const line = $('wordline');
  line.textContent = word === '' ? 'Trace letters to spell a word…' : word.toUpperCase();
  line.classList.toggle('ready', word.length >= 3);
}

function renderFound(game) {
  const list = $('found');
  const items = game.wordsFound.slice(-12).reverse();
  list.innerHTML = items.map((entry) => `<li><span>${entry.word.toUpperCase()}</span><b>+${entry.points}</b></li>`).join('');
  $('foundcount').textContent = String(game.wordsFound.length);
  if (game.wordsFound.length === 0) list.innerHTML = '<li class="empty">No words yet — trace your first one.</li>';
}

function renderScreens(game) {
  $('title').hidden = game.screen !== SCREEN_TITLE;
  $('pause').hidden = game.screen !== SCREEN_PAUSED;
  $('over').hidden = game.screen !== SCREEN_OVER;
  if (game.screen === SCREEN_OVER) {
    $('finalscore').textContent = String(game.score);
    $('finalbest').textContent = String(Math.max(game.best, game.score));
    $('finalwords').textContent = String(game.wordsFound.length);
    $('finallevel').textContent = String(game.level);
    $('finalbestword').textContent = game.bestWord === null ? '—' : `${game.bestWord.word.toUpperCase()} (+${game.bestWord.points})`;
    $('newbest').hidden = !(game.score > 0 && game.score >= game.best);
    const top = [...game.wordsFound].sort((a, b) => b.points - a.points).slice(0, 8);
    $('finalist').innerHTML = top.map((entry) => `<li><span>${entry.word.toUpperCase()}</span><b>+${entry.points}</b></li>`).join('') || '<li class="empty">No words found.</li>';
  }
}

function renderBanner(game) {
  const banner = $('banner');
  if (game.banner === null) {
    banner.hidden = true;
    return;
  }
  banner.hidden = false;
  banner.textContent = game.banner.text;
  banner.classList.toggle('good', game.banner.good);
  banner.classList.toggle('bad', !game.banner.good);
}
