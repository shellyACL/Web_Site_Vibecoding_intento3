/**
 * Vista Home - Listado principal de Pokémon
 */

import * as api from './api.js';
import * as utils from './utils.js';
import * as storage from './storage.js';

let currentPage = 0;
let isLoading = false;
let filteredPokemonList = [];
let allPokemonTypes = [];

/**
 * Inicializa la vista de Home
 * @returns {Promise<string>} HTML de la vista
 */
export async function initHome() {
  try {
    // Obtener tipos de Pokémon para los filtros
    const types = await api.getPokemonTypes();
    allPokemonTypes = types;
    
    const html = createHomeTemplate();
    return html;
  } catch (error) {
    console.error('Error en initHome:', error);
    return createErrorTemplate('Error al cargar la página principal');
  }
}

/**
 * Crea el template HTML de Home
 * @returns {string} HTML
 */
function createHomeTemplate() {
  return `
    <div class="animate-fade-in">
      <!-- Header de Búsqueda y Filtros -->
      <div class="mb-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <!-- Barra de Búsqueda -->
          <div class="md:col-span-2">
            <div class="relative">
              <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
              <input
                type="text"
                id="searchInput"
                placeholder="Buscar Pokémon por nombre o ID..."
                class="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
            </div>
          </div>

          <!-- Filtro de Tipos -->
          <div>
            <select
              id="typeFilter"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            >
              <option value="">Todos los Tipos</option>
              ${allPokemonTypes.map(type => `<option value="${type.name}">${utils.capitalize(type.name)}</option>`).join('')}
            </select>
          </div>
        </div>

        <!-- Info del Pokédex -->
        <div class="bg-blue-50 dark:bg-slate-700 p-4 rounded-lg flex items-center gap-3">
          <i class="fas fa-book text-blue-500 text-xl"></i>
          <p class="text-gray-700 dark:text-gray-300">
            <span class="font-bold">Pokémon capturados: </span>
            <span id="pokedexCounter" class="text-blue-600 dark:text-blue-400 font-bold">${storage.getPokedexCount()}</span>
          </p>
        </div>
      </div>

      <!-- Grid de Pokémon -->
      <div id="pokemonGrid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <!-- Se cargará con JavaScript -->
      </div>

      <!-- Loading más Pokémon -->
      <div id="loadingContainer" class="flex justify-center mt-8 hidden">
        <div class="spinner"></div>
      </div>

      <!-- Botón cargar más -->
      <div class="flex justify-center mt-8">
        <button
          id="loadMoreBtn"
          class="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
        >
          <i class="fas fa-chevron-down"></i>
          Cargar más Pokémon
        </button>
      </div>
    </div>
  `;
}

/**
 * Carga el contenido dinámico después del render del template
 */
export async function loadHomeContent() {
  try {
    // Cargar primeros Pokémon
    currentPage = 0;
    await loadMorePokemon();

    // Event listeners
    document.getElementById('searchInput')?.addEventListener(
      'input',
      utils.debounce(handleSearch, 300)
    );

    document.getElementById('typeFilter')?.addEventListener(
      'change',
      handleTypeFilter
    );

    document.getElementById('loadMoreBtn')?.addEventListener(
      'click',
      loadMorePokemon
    );

    // Infinite scroll (opcional)
    window.addEventListener('scroll', handleScroll);
  } catch (error) {
    console.error('Error al cargar contenido de Home:', error);
  }
}

/**
 * Carga más Pokémon
 */
async function loadMorePokemon() {
  if (isLoading) return;

  isLoading = true;
  const loadingContainer = document.getElementById('loadingContainer');
  if (loadingContainer) loadingContainer.classList.remove('hidden');

  try {
    const pokemonList = await api.getPokemonList(currentPage * 20, 20);
    
    if (pokemonList.length === 0) {
      document.getElementById('loadMoreBtn').disabled = true;
      return;
    }

    filteredPokemonList = [...(filteredPokemonList || []), ...pokemonList];
    renderPokemonGrid(pokemonList, true);
    
    currentPage++;
  } catch (error) {
    console.error('Error al cargar más Pokémon:', error);
    alert('Error al cargar Pokémon. Intenta de nuevo.');
  } finally {
    isLoading = false;
    if (loadingContainer) loadingContainer.classList.add('hidden');
  }
}

/**
 * Maneja la búsqueda
 */
async function handleSearch(e) {
  const query = e.target.value.trim();

  if (!query) {
    currentPage = 0;
    filteredPokemonList = [];
    document.getElementById('pokemonGrid').innerHTML = '';
    await loadMorePokemon();
    return;
  }

  try {
    const pokemon = await api.searchPokemon(query);
    filteredPokemonList = [pokemon];
    renderPokemonGrid([pokemon]);
  } catch (error) {
    document.getElementById('pokemonGrid').innerHTML = `
      <div class="col-span-full text-center py-12">
        <i class="fas fa-search text-4xl text-gray-400 mb-4"></i>
        <p class="text-gray-600 dark:text-gray-400">No se encontró ningún Pokémon con ese nombre o ID.</p>
      </div>
    `;
  }
}

/**
 * Maneja el filtro de tipos
 */
async function handleTypeFilter(e) {
  const typeName = e.target.value;

  if (!typeName) {
    currentPage = 0;
    filteredPokemonList = [];
    document.getElementById('pokemonGrid').innerHTML = '';
    await loadMorePokemon();
    return;
  }

  try {
    const pokemonList = await api.getPokemonByType(typeName);
    filteredPokemonList = pokemonList;
    renderPokemonGrid(pokemonList);
  } catch (error) {
    console.error('Error al filtrar por tipo:', error);
    alert('Error al filtrar Pokémon por tipo.');
  }
}

/**
 * Maneja scroll infinito
 */
function handleScroll() {
  if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn && !isLoading) {
      loadMoreBtn.click();
    }
  }
}

/**
 * Renderiza el grid de Pokémon
 * @param {Array} pokemonList - Lista de Pokémon
 * @param {boolean} append - Si debe añadirse (true) o reemplazar (false)
 */
function renderPokemonGrid(pokemonList, append = false) {
  const grid = document.getElementById('pokemonGrid');
  
  if (!append) {
    grid.innerHTML = '';
  }

  pokemonList.forEach(pokemon => {
    const card = createPokemonCard(pokemon);
    grid.innerHTML += card;
  });

  // Añadir event listeners a las tarjetas nuevas
  document.querySelectorAll('.pokemon-card').forEach(card => {
    card.addEventListener('click', () => {
      const pokemonId = card.dataset.pokemonId;
      window.location.hash = `#/pokemon/${pokemonId}`;
    });
  });

  // Actualizar contador
  const counter = document.getElementById('pokedexCounter');
  if (counter) counter.textContent = storage.getPokedexCount();
}

/**
 * Crea una tarjeta de Pokémon
 * @param {Object} pokemon - Datos del Pokémon
 * @returns {string} HTML de la tarjeta
 */
function createPokemonCard(pokemon) {
  const imageUrl = utils.getPokemonImageUrl(pokemon.sprites);
  const isCaptured = storage.isPokemonCaptured(pokemon.id);

  return `
    <div class="pokemon-card bg-white dark:bg-slate-700 rounded-xl shadow-md p-4 cursor-pointer relative overflow-hidden" data-pokemon-id="${pokemon.id}">
      <!-- Badge de captura -->
      ${isCaptured ? `
        <div class="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
          <i class="fas fa-check"></i> Capturado
        </div>
      ` : ''}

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
 * Crea plantilla de error
 * @param {string} message - Mensaje de error
 * @returns {string} HTML de error
 */
function createErrorTemplate(message) {
  return `
    <div class="text-center py-12">
      <i class="fas fa-exclamation-triangle text-6xl text-red-500 mb-4"></i>
      <p class="text-gray-600 dark:text-gray-400 text-lg">${message}</p>
      <button onclick="location.reload()" class="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
        Reintentar
      </button>
    </div>
  `;
}
