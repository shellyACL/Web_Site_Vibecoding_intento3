/**
 * Vista Battle - Modo batalla Pokémon
 */

import * as api from './api.js';
import * as utils from './utils.js';
import * as storage from './storage.js';

let playerPokemon = null;
let rivalPokemon = null;
let playerHP = 0;
let rivalHP = 0;
let playerMaxHP = 0;
let rivalMaxHP = 0;
let isAttacking = false;
let battleLog = [];
let battleEnded = false;

/**
 * Inicializa la vista de Battle
 * @returns {Promise<string>} HTML de la vista
 */
export async function initBattle() {
  try {
    const pokedex = storage.getPokedex();

    if (pokedex.length === 0) {
      return createNoPokemonTemplate();
    }

    const html = createBattleTemplate();
    return html;
  } catch (error) {
    console.error('Error en initBattle:', error);
    return createErrorTemplate('Error al inicializar batalla');
  }
}

/**
 * Carga el contenido dinámico
 */
export async function loadBattleContent() {
  try {
    const pokedex = storage.getPokedex();

    if (pokedex.length === 0) {
      return;
    }

    // Seleccionar Pokémon del jugador
    const pokemonSelect = document.getElementById('playerPokemonSelect');
    if (pokemonSelect) {
      pokemonSelect.addEventListener('change', handlePlayerPokemonSelect);
    }

    // Botón para iniciar batalla
    const startBattleBtn = document.getElementById('startBattleBtn');
    if (startBattleBtn) {
      startBattleBtn.addEventListener('click', startBattle);
    }

    // Botones de ataque
    document.querySelectorAll('.attack-btn').forEach(btn => {
      btn.addEventListener('click', () => performAttack(btn.dataset.action));
    });
  } catch (error) {
    console.error('Error al cargar contenido de Battle:', error);
  }
}

/**
 * Crea template cuando no hay Pokémon capturados
 * @returns {string} HTML
 */
function createNoPokemonTemplate() {
  return `
    <div class="animate-fade-in text-center py-16">
      <div class="mb-8">
        <i class="fas fa-exclamation-circle text-6xl text-yellow-500 mb-4"></i>
        <h2 class="text-3xl font-bold mb-2">¡Sin Pokémon para Batallar!</h2>
        <p class="text-gray-600 dark:text-gray-400 text-lg mb-8">Necesitas capturar al menos un Pokémon para participar en batallas.</p>
        
        <a href="#/" class="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all">
          <i class="fas fa-search mr-2"></i>
          Ir a Capturar Pokémon
        </a>
      </div>
    </div>
  `;
}

/**
 * Crea el template HTML de Battle
 * @returns {string} HTML
 */
function createBattleTemplate() {
  const pokedex = storage.getPokedex();

  return `
    <div class="animate-fade-in">
      <!-- Header de batalla -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold mb-4 flex items-center gap-3">
          <i class="fas fa-sword text-orange-500"></i>
          Arena de Batalla
        </h1>
      </div>

      <!-- Selector de Pokémon -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div class="bg-white dark:bg-slate-700 p-4 rounded-lg">
          <label class="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
            <i class="fas fa-circle-user mr-2 text-blue-500"></i>Elige tu Pokémon
          </label>
          <select id="playerPokemonSelect" class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-slate-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">-- Selecciona un Pokémon --</option>
            ${pokedex.map(poke => `
              <option value="${poke.id}">
                ${utils.formatPokemonName(poke.name)} (HP: ${poke.stats[0].base_stat})
              </option>
            `).join('')}
          </select>
        </div>

        <button
          id="startBattleBtn"
          disabled
          class="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <i class="fas fa-play"></i>
          Iniciar Batalla
        </button>
      </div>

      <!-- Arena de batalla -->
      <div id="battleArena" class="bg-gradient-to-b from-blue-100 to-blue-50 dark:from-slate-700 dark:to-slate-800 rounded-2xl p-8 min-h-96 hidden">
        <!-- Rival arriba a la derecha -->
        <div class="flex justify-between mb-12">
          <div></div>
          <div id="rivalContainer" class="text-center">
            <div id="rivalImage" class="bg-white dark:bg-slate-600 rounded-lg p-4 w-40 h-40 flex items-center justify-center mb-2">
              <!-- Imagen del rival -->
            </div>
            <p id="rivalName" class="font-bold text-lg mb-2"></p>
            <div class="bg-gray-300 dark:bg-gray-600 rounded-full h-6 overflow-hidden mb-2 w-40">
              <div id="rivalHPBar" class="bg-gradient-to-r from-green-400 to-green-600 h-full flex items-center justify-center text-white text-xs font-bold"></div>
            </div>
            <p id="rivalHPText" class="text-sm text-gray-600 dark:text-gray-400"></p>
          </div>
        </div>

        <!-- Registro de batalla -->
        <div class="bg-white dark:bg-slate-600 rounded-lg p-4 mb-8 h-24 overflow-y-auto">
          <div id="battleLog" class="text-sm space-y-1 text-gray-700 dark:text-gray-300">
            <p class="text-center italic text-gray-500">--- Inicia la batalla ---</p>
          </div>
        </div>

        <!-- Jugador abajo a la izquierda -->
        <div class="flex justify-between items-end">
          <div id="playerContainer" class="text-center">
            <div id="playerImage" class="bg-white dark:bg-slate-600 rounded-lg p-4 w-40 h-40 flex items-center justify-center mb-2">
              <!-- Imagen del jugador -->
            </div>
            <p id="playerName" class="font-bold text-lg mb-2"></p>
            <div class="bg-gray-300 dark:bg-gray-600 rounded-full h-6 overflow-hidden mb-2 w-40">
              <div id="playerHPBar" class="bg-gradient-to-r from-green-400 to-green-600 h-full flex items-center justify-center text-white text-xs font-bold"></div>
            </div>
            <p id="playerHPText" class="text-sm text-gray-600 dark:text-gray-400"></p>
          </div>

          <div></div>
        </div>
      </div>

      <!-- Controles de batalla -->
      <div id="battleControls" class="grid grid-cols-2 gap-4 mt-8 hidden">
        <button class="attack-btn bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-lg font-bold transition-colors flex items-center justify-center gap-2" data-action="attack">
          <i class="fas fa-fist-raised"></i>
          Ataque Normal
        </button>
        <button class="attack-btn bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-4 rounded-lg font-bold transition-colors flex items-center justify-center gap-2" data-action="special">
          <i class="fas fa-star"></i>
          Ataque Especial
        </button>
        <button class="attack-btn bg-blue-500 hover:bg-blue-600 text-white px-6 py-4 rounded-lg font-bold transition-colors flex items-center justify-center gap-2" data-action="defend">
          <i class="fas fa-shield-alt"></i>
          Defender
        </button>
        <button class="attack-btn bg-purple-500 hover:bg-purple-600 text-white px-6 py-4 rounded-lg font-bold transition-colors flex items-center justify-center gap-2" data-action="item">
          <i class="fas fa-flask"></i>
          Usar Objeto
        </button>
      </div>

      <!-- Modal de resultado -->
      <div id="resultModal" class="fixed inset-0 bg-black bg-opacity-50 hidden flex items-center justify-center z-50">
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full mx-4 text-center animate-fade-in">
          <div id="resultIcon" class="text-6xl mb-4"></div>
          <h2 id="resultTitle" class="text-3xl font-bold mb-4"></h2>
          <p id="resultMessage" class="text-gray-600 dark:text-gray-400 mb-6"></p>
          
          <div class="space-y-3">
            <button onclick="window.location.hash = '#/battle'" class="w-full px-6 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
              <i class="fas fa-redo"></i>
              Nueva Batalla
            </button>
            <a href="#/" class="block w-full px-6 py-3 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-bold hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors">
              Volver al Inicio
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Maneja la selección de Pokémon del jugador
 */
function handlePlayerPokemonSelect(e) {
  const pokemonId = parseInt(e.target.value);
  const startBattleBtn = document.getElementById('startBattleBtn');

  if (pokemonId) {
    startBattleBtn.disabled = false;
  } else {
    startBattleBtn.disabled = true;
  }
}

/**
 * Inicia una batalla
 */
async function startBattle() {
  try {
    const pokemonSelect = document.getElementById('playerPokemonSelect');
    const playerPokemonId = parseInt(pokemonSelect.value);

    // Obtener Pokémon del jugador
    playerPokemon = storage.getCapturedPokemon(playerPokemonId);
    playerMaxHP = playerPokemon.stats[0].base_stat;
    playerHP = playerMaxHP;

    // Obtener Pokémon rival aleatorio
    rivalPokemon = await api.getRandomPokemon();
    rivalMaxHP = rivalPokemon.stats[0].base_stat;
    rivalHP = rivalMaxHP;

    // Mostrar arena
    battleLog = [];
    battleEnded = false;
    document.getElementById('battleArena').classList.remove('hidden');
    document.getElementById('battleControls').classList.remove('hidden');
    document.getElementById('playerPokemonSelect').disabled = true;
    document.getElementById('startBattleBtn').disabled = true;

    // Renderizar Pokémon
    renderBattleUI();

    // Log inicial
    addBattleLog(`¡${utils.formatPokemonName(playerPokemon.name)} vs ${utils.formatPokemonName(rivalPokemon.name)}!`);
    addBattleLog('¡Que comience la batalla!');
    addBattleLog(`${utils.formatPokemonName(rivalPokemon.name)} ataca primero...`);

    // Primer ataque del rival después de 2 segundos
    setTimeout(() => {
      rivalAttack();
    }, 2000);
  } catch (error) {
    console.error('Error al iniciar batalla:', error);
    alert('Error al iniciar la batalla. Intenta de nuevo.');
  }
}

/**
 * Renderiza la UI de batalla
 */
function renderBattleUI() {
  const playerImageUrl = utils.getPokemonImageUrl(playerPokemon.sprites);
  const rivalImageUrl = utils.getPokemonImageUrl(rivalPokemon.sprites);

  document.getElementById('playerImage').innerHTML = `<img src="${playerImageUrl}" alt="${playerPokemon.name}" class="w-32 h-32 object-contain">`;
  document.getElementById('playerName').textContent = utils.formatPokemonName(playerPokemon.name);
  document.getElementById('rivalImage').innerHTML = `<img src="${rivalImageUrl}" alt="${rivalPokemon.name}" class="w-32 h-32 object-contain">`;
  document.getElementById('rivalName').textContent = utils.formatPokemonName(rivalPokemon.name);

  updateHPBars();
}

/**
 * Actualiza las barras de HP
 */
function updateHPBars() {
  const playerPercentage = Math.max(0, (playerHP / playerMaxHP) * 100);
  const rivalPercentage = Math.max(0, (rivalHP / rivalMaxHP) * 100);

  document.getElementById('playerHPBar').style.width = `${playerPercentage}%`;
  document.getElementById('playerHPBar').textContent = playerPercentage > 10 ? `${playerHP}/${playerMaxHP}` : '';
  document.getElementById('playerHPText').textContent = `HP: ${playerHP}/${playerMaxHP}`;

  document.getElementById('rivalHPBar').style.width = `${rivalPercentage}%`;
  document.getElementById('rivalHPBar').textContent = rivalPercentage > 10 ? `${rivalHP}/${rivalMaxHP}` : '';
  document.getElementById('rivalHPText').textContent = `HP: ${rivalHP}/${rivalMaxHP}`;
}

/**
 * Realiza un ataque del jugador
 */
async function performAttack(action) {
  if (isAttacking || battleEnded) return;

  isAttacking = true;
  document.querySelectorAll('.attack-btn').forEach(btn => btn.disabled = true);

  try {
    let damage = 0;
    let attackName = '';

    switch (action) {
      case 'attack':
        damage = utils.calculateDamage(playerPokemon.stats[1].base_stat, rivalPokemon.stats[2].base_stat);
        attackName = 'Ataque Rápido';
        utils.playBeep(800, 100);
        break;
      case 'special':
        damage = utils.calculateDamage(playerPokemon.stats[3].base_stat, rivalPokemon.stats[4].base_stat) * 1.5;
        attackName = 'Ataque Especial';
        utils.playBeep(1200, 150);
        break;
      case 'defend':
        damage = 0;
        attackName = 'Se defendió';
        utils.playBeep(600, 100);
        break;
      case 'item':
        playerHP = Math.min(playerMaxHP, playerHP + 30);
        attackName = 'Usó una Poción';
        utils.playBeep(1000, 100);
        addBattleLog(`${utils.formatPokemonName(playerPokemon.name)} usó una Poción (+30 HP)`);
        updateHPBars();
        isAttacking = false;
        document.querySelectorAll('.attack-btn').forEach(btn => btn.disabled = false);
        return;
    }

    if (damage > 0) {
      rivalHP = Math.max(0, rivalHP - damage);
      addBattleLog(`¡${utils.formatPokemonName(playerPokemon.name)} usó ${attackName}! (-${Math.floor(damage)} HP)`);
    } else {
      addBattleLog(`${utils.formatPokemonName(playerPokemon.name)} ${attackName}`);
    }

    updateHPBars();

    // Verificar si el rival fue derrotado
    if (rivalHP <= 0) {
      endBattle(true);
      return;
    }

    // Ataque del rival después de 1.5 segundos
    await utils.delay(1500);
    if (!battleEnded) {
      rivalAttack();
    }
  } finally {
    isAttacking = false;
    if (!battleEnded) {
      document.querySelectorAll('.attack-btn').forEach(btn => btn.disabled = false);
    }
  }
}

/**
 * Ataque del rival
 */
async function rivalAttack() {
  if (isAttacking || battleEnded) return;

  isAttacking = true;
  document.querySelectorAll('.attack-btn').forEach(btn => btn.disabled = true);

  try {
    const attackType = Math.random();
    let damage = 0;
    let attackName = '';

    if (attackType < 0.7) {
      damage = utils.calculateDamage(rivalPokemon.stats[1].base_stat, playerPokemon.stats[2].base_stat);
      attackName = 'Ataque Rápido';
    } else {
      damage = utils.calculateDamage(rivalPokemon.stats[3].base_stat, playerPokemon.stats[4].base_stat) * 1.2;
      attackName = 'Ataque Especial';
    }

    playerHP = Math.max(0, playerHP - damage);
    addBattleLog(`¡${utils.formatPokemonName(rivalPokemon.name)} usó ${attackName}! (-${Math.floor(damage)} HP)`);
    utils.playBeep(400, 100);
    updateHPBars();

    // Verificar si el jugador fue derrotado
    if (playerHP <= 0) {
      endBattle(false);
      return;
    }

    isAttacking = false;
    document.querySelectorAll('.attack-btn').forEach(btn => btn.disabled = false);
  } catch (error) {
    console.error('Error en rivalAttack:', error);
  }
}

/**
 * Añade un mensaje al log de batalla
 */
function addBattleLog(message) {
  battleLog.push(message);
  const logContainer = document.getElementById('battleLog');
  logContainer.innerHTML = battleLog.map(msg => `<p>${msg}</p>`).join('');
  logContainer.scrollTop = logContainer.scrollHeight;
}

/**
 * Finaliza la batalla
 */
function endBattle(playerWon) {
  battleEnded = true;
  document.querySelectorAll('.attack-btn').forEach(btn => btn.disabled = true);

  const modal = document.getElementById('resultModal');
  const icon = document.getElementById('resultIcon');
  const title = document.getElementById('resultTitle');
  const message = document.getElementById('resultMessage');

  if (playerWon) {
    icon.innerHTML = '<i class="fas fa-trophy text-yellow-500"></i>';
    title.textContent = '¡VICTORIA!';
    message.textContent = `¡${utils.formatPokemonName(playerPokemon.name)} ha ganado la batalla! Gana 50 puntos de experiencia.`;
    utils.playBeep(1200, 500);
    addBattleLog(`¡${utils.formatPokemonName(playerPokemon.name)} ha ganado! 🎉`);
  } else {
    icon.innerHTML = '<i class="fas fa-heart-broken text-red-500"></i>';
    title.textContent = '¡DERROTA!';
    message.textContent = `${utils.formatPokemonName(playerPokemon.name)} ha sido derrotado. ¡Intenta de nuevo!`;
    utils.playBeep(200, 500);
    addBattleLog(`¡${utils.formatPokemonName(playerPokemon.name)} ha sido derrotado!`);
  }

  setTimeout(() => {
    modal.classList.remove('hidden');
  }, 1500);
}

/**
 * Crea plantilla de error
 * @param {string} message - Mensaje de error
 * @returns {string} HTML de error
 */
function createErrorTemplate(message) {
  return `
    <div class="text-center py-12">
      <i class="fas fa-exclamation-triangle text-6xl text-red-500 mb-4"></i>
      <p class="text-gray-600 dark:text-gray-400 text-lg">${message}</p>
      <a href="#/" class="mt-4 inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
        Volver al inicio
      </a>
    </div>
  `;
}
