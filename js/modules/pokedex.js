/**
 * Vista Pokédex - Listado personal de Pokémon capturados
 */

import * as utils from './utils.js';
import * as storage from './storage.js';

/**
 * Inicializa la vista de Pokédex
 * @returns {Promise<string>} HTML de la vista
 */
export async function initPokedex() {
  try {
    const html = createPokedexTemplate();
    return html;
  } catch (error) {
    console.error('Error en initPokedex:', error);
    return createErrorTemplate('Error al cargar la Pokédex');
  }
}

/**
 * Carga el contenido dinámico
 */
export async function loadPokedexContent() {
  try {
    const pokedex = storage.getPokedex();
    const grid = document.getElementById('pokemonGrid');

    if (pokedex.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-12">
          <i class="fas fa-inbox text-6xl text-gray-400 mb-4"></i>
          <p class="text-gray-600 dark:text-gray-400 text-lg mb-4">Aún no has capturado ningún Pokémon</p>
          <a href="#/" class="inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            Ir a Capturar
          </a>
        </div>
      `;
      return;
    }

    // Renderizar Pokémon capturados
    pokedex.forEach(pokemon => {
      const card = createPokemonCard(pokemon);
      grid.innerHTML += card;
    });

    // Event listeners para las tarjetas
    document.querySelectorAll('.pokemon-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (!e.target.closest('#releaseBtn')) {
          const pokemonId = card.dataset.pokemonId;
          window.location.hash = `#/pokemon/${pokemonId}`;
        }
      });
    });

    // Event listeners para los botones de liberar
    document.querySelectorAll('#releaseBtn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pokemonId = parseInt(btn.dataset.pokemonId);
        const pokemonName = btn.dataset.pokemonName;
        handleRelease(pokemonId, pokemonName);
      });
    });
  } catch (error) {
    console.error('Error al cargar contenido de Pokédex:', error);
  }
}

/**
 * Crea el template HTML de Pokédex
 * @returns {string} HTML
 */
function createPokedexTemplate() {
  const pokedexCount = storage.getPokedexCount();

  return `
    <div class="animate-fade-in">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold mb-4 flex items-center gap-3">
          <i class="fas fa-book text-blue-500"></i>
          Mi Pokédex Personal
        </h1>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-blue-50 dark:bg-slate-700 p-4 rounded-lg flex items-center gap-3">
            <i class="fas fa-star text-blue-500 text-2xl"></i>
            <div>
              <p class="text-gray-600 dark:text-gray-400 text-sm">Total Capturado</p>
              <p class="text-2xl font-bold text-blue-600 dark:text-blue-400">${pokedexCount}</p>
            </div>
          </div>

          <div class="bg-purple-50 dark:bg-slate-700 p-4 rounded-lg flex items-center gap-3">
            <i class="fas fa-medal text-purple-500 text-2xl"></i>
            <div>
              <p class="text-gray-600 dark:text-gray-400 text-sm">Progreso</p>
              <p class="text-2xl font-bold text-purple-600 dark:text-purple-400">${Math.round((pokedexCount / 1025) * 100)}%</p>
            </div>
          </div>

          <a href="#/" class="bg-green-50 dark:bg-slate-700 p-4 rounded-lg flex items-center gap-3 hover:shadow-md transition-shadow cursor-pointer">
            <i class="fas fa-search text-green-500 text-2xl"></i>
            <div>
              <p class="text-gray-600 dark:text-gray-400 text-sm">Seguir Capturando</p>
              <p class="text-lg font-bold text-green-600 dark:text-green-400">Ver más</p>
            </div>
          </a>
        </div>
      </div>

      <!-- Grid de Pokémon -->
      <div id="pokemonGrid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <!-- Se cargará con JavaScript -->
      </div>
    </div>
  `;
}

/**
 * Crea una tarjeta de Pokémon
 * @param {Object} pokemon - Datos del Pokémon
 * @returns {string} HTML de la tarjeta
 */
function createPokemonCard(pokemon) {
  const imageUrl = utils.getPokemonImageUrl(pokemon.sprites);
  const capturedDate = new Date(pokemon.capturedAt).toLocaleDateString('es-ES');

  return `
    <div class="pokemon-card bg-white dark:bg-slate-700 rounded-xl shadow-md p-4 cursor-pointer relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105" data-pokemon-id="${pokemon.id}">
      <!-- Badge de captura -->
      <div class="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
        <i class="fas fa-check"></i> Capturado
      </div>

      <!-- Botón liberar -->
      <button
        id="releaseBtn"
        data-pokemon-id="${pokemon.id}"
        data-pokemon-name="${utils.formatPokemonName(pokemon.name)}"
        class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
        title="Liberar Pokémon"
      >
        <i class="fas fa-trash-alt text-sm"></i>
      </button>

      <!-- Imagen -->
      <div class="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-slate-600 dark:to-slate-500 rounded-lg p-4 mb-4 flex items-center justify-center min-h-32">
        <img src="${imageUrl}" alt="${pokemon.name}" class="w-24 h-24 object-contain">
      </div>

      <!-- Info -->
      <div class="space-y-2">
        <p class="text-gray-600 dark:text-gray-400 text-sm font-semibold">#${String(pokemon.id).padStart(3, '0')}</p>
        <h3 class="font-bold text-lg dark:text-white">${utils.formatPokemonName(pokemon.name)}</h3>

        <!-- Tipos -->
        <div class="flex gap-2 flex-wrap">
          ${pokemon.types.map(type => `
            <span class="text-xs font-bold px-2 py-1 rounded-full ${utils.getTypeClass(type.type.name)}">
              ${utils.capitalize(type.type.name)}
            </span>
          `).join('')}
        </div>

        <!-- Info adicional -->
        <div class="grid grid-cols-2 gap-2 mt-3 text-xs border-t border-gray-200 dark:border-gray-600 pt-3">
          <div>
            <p class="text-gray-600 dark:text-gray-400">Capturado</p>
            <p class="font-semibold">${capturedDate}</p>
          </div>
          <div>
            <p class="text-gray-600 dark:text-gray-400">Nivel</p>
            <p class="font-semibold text-blue-600 dark:text-blue-400">50</p>
          </div>
        </div>

        <!-- Stats comprimidos -->
        <div class="grid grid-cols-3 gap-2 mt-3 text-center text-xs">
          <div>
            <p class="text-gray-600 dark:text-gray-400">HP</p>
            <p class="font-bold text-red-500">${pokemon.stats[0].base_stat}</p>
          </div>
          <div>
            <p class="text-gray-600 dark:text-gray-400">ATK</p>
            <p class="font-bold text-orange-500">${pokemon.stats[1].base_stat}</p>
          </div>
          <div>
            <p class="text-gray-600 dark:text-gray-400">DEF</p>
            <p class="font-bold text-cyan-500">${pokemon.stats[2].base_stat}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Maneja la liberación de un Pokémon
 * @param {number} pokemonId - ID del Pokémon
 * @param {string} pokemonName - Nombre del Pokémon
 */
function handleRelease(pokemonId, pokemonName) {
  if (confirm(`¿Estás seguro de que quieres liberar a ${pokemonName}?`)) {
    storage.releasePokemon(pokemonId);
    utils.playBeep(400, 100);
    
    // Remover tarjeta de la UI
    const card = document.querySelector(`[data-pokemon-id="${pokemonId}"]`);
    if (card) {
      card.style.animation = 'fadeOut 0.3s ease-in-out';
      setTimeout(() => {
        card.remove();
        
        // Si no quedan Pokémon, mostrar mensaje vacío
        const grid = document.getElementById('pokemonGrid');
        if (grid.children.length === 0) {
          grid.innerHTML = `
            <div class="col-span-full text-center py-12">
              <i class="fas fa-inbox text-6xl text-gray-400 mb-4"></i>
              <p class="text-gray-600 dark:text-gray-400 text-lg mb-4">Aún no has capturado ningún Pokémon</p>
              <a href="#/" class="inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                Ir a Capturar
              </a>
            </div>
          `;
        }

        // Actualizar contador
        const counter = document.getElementById('pokedexCounter');
        if (counter) counter.textContent = storage.getPokedexCount();
      }, 300);
    }
  }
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
