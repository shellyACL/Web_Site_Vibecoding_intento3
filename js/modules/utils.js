/**
 * Módulo Utils - Funciones utilitarias
 */

/**
 * Extrae el ID de un Pokémon desde su URL
 * @param {string} url - URL del Pokémon
 * @returns {number} ID del Pokémon
 */
export function extractPokemonId(url) {
  const match = url.match(/\/(\d+)\/$/);
  return match ? parseInt(match[1]) : 0;
}

/**
 * Formatea el nombre del Pokémon
 * @param {string} name - Nombre sin formato
 * @returns {string} Nombre formateado (primera letra mayúscula)
 */
export function formatPokemonName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

/**
 * Obtiene el sprite frontal del Pokémon
 * @param {Object} sprites - Objeto de sprites del Pokémon
 * @returns {string} URL del sprite
 */
export function getPokemonImageUrl(sprites) {
  return sprites?.other?.['official-artwork']?.front_default || 
         sprites?.front_default || 
         'https://via.placeholder.com/200?text=No+Image';
}

/**
 * Mapea colores de tipos de Pokémon
 * @param {string} typeName - Nombre del tipo
 * @returns {string} Clase de Tailwind CSS
 */
export function getTypeClass(typeName) {
  const typeMap = {
    normal: 'type-normal',
    fire: 'type-fire',
    water: 'type-water',
    grass: 'type-grass',
    electric: 'type-electric',
    ice: 'type-ice',
    fighting: 'type-fighting',
    poison: 'type-poison',
    ground: 'type-ground',
    flying: 'type-flying',
    psychic: 'type-psychic',
    bug: 'type-bug',
    rock: 'type-rock',
    ghost: 'type-ghost',
    dragon: 'type-dragon',
    dark: 'type-dark',
    steel: 'type-steel',
    fairy: 'type-fairy',
  };
  return typeMap[typeName?.toLowerCase()] || 'type-normal';
}

/**
 * Capitaliza la primera letra de un string
 * @param {string} str - String a capitalizar
 * @returns {string} String capitalizado
 */
export function capitalize(str) {
  return str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase() || '';
}

/**
 * Crea una barra de progreso en HTML
 * @param {number} value - Valor actual
 * @param {number} max - Valor máximo
 * @param {string} label - Etiqueta
 * @returns {string} HTML de la barra
 */
export function createStatBar(value, max, label) {
  const percentage = Math.round((value / max) * 100);
  return `
    <div class="flex items-center gap-2">
      <span class="text-sm font-semibold w-24">${capitalize(label)}</span>
      <div class="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
        <div class="bg-gradient-to-r from-blue-400 to-blue-600 h-full rounded-full flex items-center justify-center text-white text-xs font-bold"
             style="width: ${percentage}%">
          ${value}
        </div>
      </div>
      <span class="text-sm text-gray-600 dark:text-gray-400 w-12">${percentage}%</span>
    </div>
  `;
}

/**
 * Genera un número aleatorio entre min y max
 * @param {number} min - Valor mínimo
 * @param {number} max - Valor máximo
 * @returns {number} Número aleatorio
 */
export function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Debounce para búsqueda
 * @param {Function} func - Función a ejecutar
 * @param {number} delay - Delay en ms
 * @returns {Function} Función con debounce
 */
export function debounce(func, delay = 300) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Crea un elemento HTML desde un string
 * @param {string} htmlString - String HTML
 * @returns {Element} Elemento DOM
 */
export function createElementFromHTML(htmlString) {
  const div = document.createElement('div');
  div.innerHTML = htmlString.trim();
  return div.firstChild;
}

/**
 * Reproduce un sonido 8-bit simple usando Web Audio API
 * @param {number} frequency - Frecuencia en Hz
 * @param {number} duration - Duración en ms
 * @returns {void}
 */
export function playBeep(frequency = 800, duration = 100) {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (error) {
    console.warn('Web Audio API no disponible:', error);
  }
}

/**
 * Calcula el daño de un ataque Pokémon (simulado)
 * @param {number} attackStat - Estadística de ataque
 * @param {number} defenseStat - Estadística de defensa
 * @returns {number} Daño calculado
 */
export function calculateDamage(attackStat, defenseStat) {
  const baseDamage = 40;
  const modifier = (attackStat / defenseStat) * 0.5;
  const variance = getRandomNumber(0.85, 1.0);
  return Math.floor((baseDamage * modifier) * variance);
}

/**
 * Valida un número de rango
 * @param {number} value - Valor
 * @param {number} min - Mínimo
 * @param {number} max - Máximo
 * @returns {number} Valor validado
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Crea un delay
 * @param {number} ms - Milisegundos
 * @returns {Promise} Promise que se resuelve después del delay
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Obtiene el nombre de un ataque aleatorio
 * @returns {string} Nombre del ataque
 */
export function getRandomAttackName() {
  const attacks = [
    'Ataque Rápido',
    'Púas de Púas',
    'Cabezazo',
    'Derribo',
    'Golpe Bajo',
    'Corte',
    'Ataque Envolvente',
    'Lanza Fuego',
    'Chorro de Agua',
    'Rayo',
    'Impactrueno',
  ];
  return attacks[Math.floor(Math.random() * attacks.length)];
}
