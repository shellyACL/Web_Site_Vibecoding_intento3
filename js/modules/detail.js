/**
 * Vista Detail - Página de detalle de un Pokémon
 */

import * as api from './api.js';
import * as utils from './utils.js';
import * as storage from './storage.js';

/**
 * Inicializa la vista de Detail
 * @param {number} pokemonId - ID del Pokémon
 * @returns {Promise<string>} HTML de la vista
 */
export async function initDetail(pokemonId) {
  try {
    const pokemon = await api.getPokemon(pokemonId);
    return createDetailTemplate(pokemon);
  } catch (error) {
    console.error('Error en initDetail:', error);
    return createErrorTemplate('Pokémon no encontrado');
  }
}

/**
 * Carga el contenido dinámico
 * @param {number} pokemonId - ID del Pokémon
 */
export async function loadDetailContent(pokemonId) {
  try {
    const pokemon = await api.getPokemon(pokemonId);

    // Botón capturar/liberar
    const captureBtn = document.getElementById('captureBtn');
    if (captureBtn) {
      captureBtn.addEventListener('click', () => handleCapture(pokemon));
    }

    // Cargar evoluciones si están disponibles
    try {
      const species = await api.getPokemonSpecies(pokemonId);
      if (species.evolution_chain) {
        const evolutionChainId = utils.extractPokemonId(species.evolution_chain.url);
        const evolutionData = await api.getEvolutionChain(evolutionChainId);
        renderEvolutionChain(evolutionData);
      }
    } catch (error) {
      console.warn('No se pudo cargar evoluciones:', error);
    }
  } catch (error) {
    console.error('Error al cargar contenido de Detail:', error);
  }
}

/**
 * Crea el template HTML de Detail
 * @param {Object} pokemon - Datos del Pokémon
 * @returns {string} HTML
 */
function createDetailTemplate(pokemon) {
  const imageUrl = utils.getPokemonImageUrl(pokemon.sprites);
  const isCaptured = storage.isPokemonCaptured(pokemon.id);

  return `
    <div class="animate-fade-in max-w-4xl mx-auto">
      <!-- Header con botón atrás -->
      <a href="#/" class="inline-flex items-center gap-2 text-blue-500 hover:text-blue-700 mb-6">
        <i class="fas fa-arrow-left"></i>
        Volver al listado
      </a>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Sección izquierda: Imagen y Tipos -->
        <div class="space-y-6">
          <!-- Card de imagen -->
          <div class="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-slate-600 dark:to-slate-500 rounded-2xl p-8 flex items-center justify-center min-h-96">
            <img src="${imageUrl}" alt="${pokemon.name}" class="w-64 h-64 object-contain">
          </div>

          <!-- Info básica -->
          <div class="bg-white dark:bg-slate-700 rounded-lg p-6 space-y-4">
            <div>
              <p class="text-gray-600 dark:text-gray-400 text-sm font-semibold">ID</p>
              <p class="text-2xl font-bold text-blue-600 dark:text-blue-400">#${String(pokemon.id).padStart(3, '0')}</p>
            </div>

            <div>
              <p class="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Tipos</p>
              <div class="flex gap-2 flex-wrap">
                ${pokemon.types.map(type => `
                  <span class="text-sm font-bold px-3 py-2 rounded-full ${utils.getTypeClass(type.type.name)}">
                    <i class="fas fa-tag mr-1"></i>${utils.capitalize(type.type.name)}
                  </span>
                `).join('')}
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-gray-600 dark:text-gray-400 text-sm font-semibold">Altura</p>
                <p class="text-lg font-bold">${(pokemon.height / 10).toFixed(1)} m</p>
              </div>
              <div>
                <p class="text-gray-600 dark:text-gray-400 text-sm font-semibold">Peso</p>
                <p class="text-lg font-bold">${(pokemon.weight / 10).toFixed(1)} kg</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sección derecha: Stats, Habilidades y Botón -->
        <div class="space-y-6">
          <!-- Card de estadísticas -->
          <div class="bg-white dark:bg-slate-700 rounded-lg p-6">
            <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
              <i class="fas fa-chart-bar text-blue-500"></i>
              Estadísticas Base
            </h2>

            <div class="space-y-4">
              ${pokemon.stats.map(stat => utils.createStatBar(stat.base_stat, 255, stat.stat.name)).join('')}
            </div>

            <!-- Total de stats -->
            <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
              <p class="text-gray-600 dark:text-gray-400 text-sm font-semibold">Total de Estadísticas</p>
              <p class="text-2xl font-bold text-blue-600 dark:text-blue-400">
                ${pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0)}
              </p>
            </div>
          </div>

          <!-- Card de habilidades -->
          <div class="bg-white dark:bg-slate-700 rounded-lg p-6">
            <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
              <i class="fas fa-wand-magic-sparkles text-purple-500"></i>
              Habilidades
            </h2>

            <div class="space-y-2">
              ${pokemon.abilities.map(ability => `
                <div class="flex items-center gap-2 p-2 bg-gray-100 dark:bg-slate-600 rounded">
                  <i class="fas fa-sparkles text-yellow-400"></i>
                  <span class="font-semibold">${utils.capitalize(ability.ability.name)}</span>
                  ${ability.is_hidden ? '<span class="text-xs bg-yellow-400 text-gray-900 px-2 py-1 rounded font-bold">Oculta</span>' : ''}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Botón de captura -->
          <button
            id="captureBtn"
            class="w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-xl transform hover:scale-105 ${
              isCaptured
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white'
            }"
          >
            ${isCaptured ? `
              <i class="fas fa-trash-alt"></i>
              Liberar Pokémon
            ` : `
              <i class="fas fa-plus-circle"></i>
              ¡Capturar!
            `}
          </button>
        </div>
      </div>

      <!-- Sección de evoluciones -->
      <div id="evolutionContainer" class="mt-12 hidden">
        <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
          <i class="fas fa-ring text-yellow-500"></i>
          Cadena Evolutiva
        </h2>
        <div id="evolutionChain" class="flex flex-wrap items-center justify-center gap-4">
          <!-- Se cargará dinámicamente -->
        </div>
      </div>
    </div>
  `;
}

/**
 * Maneja la captura/liberación de un Pokémon
 * @param {Object} pokemon - Datos del Pokémon
 */
function handleCapture(pokemon) {
  const isCaptured = storage.isPokemonCaptured(pokemon.id);
  const btn = document.getElementById('captureBtn');

  if (isCaptured) {
    // Liberar
    if (confirm(`¿Estás seguro de que quieres liberar a ${utils.formatPokemonName(pokemon.name)}?`)) {
      storage.releasePokemon(pokemon.id);
      utils.playBeep(400, 100);
      alert(`¡${utils.formatPokemonName(pokemon.name)} ha sido liberado!`);
      
      // Actualizar botón
      btn.classList.remove('bg-red-500', 'hover:bg-red-600');
      btn.classList.add('bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'hover:from-blue-600', 'hover:to-purple-700');
      btn.innerHTML = `
        <i class="fas fa-plus-circle"></i>
        ¡Capturar!
      `;
      
      // Actualizar contador en el header
      const counter = document.getElementById('pokedexCounter');
      if (counter) counter.textContent = storage.getPokedexCount();
    }
  } else {
    // Capturar
    storage.capturePokemon(pokemon);
    utils.playBeep(1200, 200);
    alert(`¡${utils.formatPokemonName(pokemon.name)} ha sido capturado!`);
    
    // Actualizar botón
    btn.classList.remove('bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'hover:from-blue-600', 'hover:to-purple-700');
    btn.classList.add('bg-red-500', 'hover:bg-red-600');
    btn.innerHTML = `
      <i class="fas fa-trash-alt"></i>
      Liberar Pokémon
    `;
    
    // Actualizar contador en el header
    const counter = document.getElementById('pokedexCounter');
    if (counter) counter.textContent = storage.getPokedexCount();
  }
}

/**
 * Renderiza la cadena evolutiva
 * @param {Object} evolutionData - Datos de la cadena evolutiva
 */
async function renderEvolutionChain(evolutionData) {
  const container = document.getElementById('evolutionChain');
  const mainContainer = document.getElementById('evolutionContainer');

  if (!evolutionData?.chain) return;

  const chain = evolutionData.chain;
  let pokemon = [];

  // Extraer Pokémon de la cadena
  const extractPokemon = async (chainNode) => {
    if (chainNode.species) {
      try {
        const pokeData = await api.getPokemon(chainNode.species.name);
        pokemon.push(pokeData);
      } catch (error) {
        console.warn(`No se pudo obtener datos de ${chainNode.species.name}:`, error);
      }
    }

    if (chainNode.evolves_to && chainNode.evolves_to.length > 0) {
      for (const evolution of chainNode.evolves_to) {
        await extractPokemon(evolution);
      }
    }
  };

  await extractPokemon(chain);

  if (pokemon.length <= 1) return; // No mostrar si no hay evoluciones

  // Renderizar cadena
  container.innerHTML = pokemon.map((poke, index) => `
    <div class="flex flex-col items-center">
      <a href="#/pokemon/${poke.id}" class="text-center hover:opacity-75 transition-opacity">
        <div class="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-slate-600 dark:to-slate-500 rounded-lg p-4 mb-2 w-32 h-32 flex items-center justify-center cursor-pointer hover:shadow-lg transition-shadow">
          <img src="${utils.getPokemonImageUrl(poke.sprites)}" alt="${poke.name}" class="w-24 h-24 object-contain">
        </div>
        <p class="font-bold text-sm">${utils.formatPokemonName(poke.name)}</p>
      </a>
      ${index < pokemon.length - 1 ? '<div class="text-2xl text-yellow-500 mt-2"><i class="fas fa-arrow-right"></i></div>' : ''}
    </div>
  `).join('');

  mainContainer.classList.remove('hidden');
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
        Volver al listado
      </a>
    </div>
  `;
}
