/**
 * Módulo Storage - Gestión del localStorage para Pokédex personal
 */

const STORAGE_KEY = 'pokemon_spa_pokedex';
const THEME_KEY = 'pokemon_spa_theme';

/**
 * Obtiene la Pokédex personal del usuario
 * @returns {Array} Lista de Pokémon capturados
 */
export function getPokedex() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error al obtener Pokédex:', error);
    return [];
  }
}

/**
 * Guarda un Pokémon en la Pokédex
 * @param {Object} pokemon - Datos del Pokémon
 * @returns {boolean} Éxito de la operación
 */
export function capturePokemon(pokemon) {
  try {
    const pokedex = getPokedex();
    
    // Evitar duplicados
    if (pokedex.some(p => p.id === pokemon.id)) {
      console.warn(`Pokémon ${pokemon.name} ya está capturado`);
      return false;
    }

    // Guardar datos esenciales del Pokémon
    const pokemonData = {
      id: pokemon.id,
      name: pokemon.name,
      sprites: pokemon.sprites,
      types: pokemon.types,
      stats: pokemon.stats,
      height: pokemon.height,
      weight: pokemon.weight,
      abilities: pokemon.abilities,
      capturedAt: new Date().toISOString(),
    };

    pokedex.push(pokemonData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pokedex));
    return true;
  } catch (error) {
    console.error('Error al capturar Pokémon:', error);
    return false;
  }
}

/**
 * Libera un Pokémon de la Pokédex
 * @param {number} pokemonId - ID del Pokémon a liberar
 * @returns {boolean} Éxito de la operación
 */
export function releasePokemon(pokemonId) {
  try {
    const pokedex = getPokedex();
    const initialLength = pokedex.length;
    
    const updatedPokedex = pokedex.filter(p => p.id !== pokemonId);
    
    if (updatedPokedex.length === initialLength) {
      console.warn(`Pokémon con ID ${pokemonId} no encontrado en la Pokédex`);
      return false;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPokedex));
    return true;
  } catch (error) {
    console.error('Error al liberar Pokémon:', error);
    return false;
  }
}

/**
 * Verifica si un Pokémon está capturado
 * @param {number} pokemonId - ID del Pokémon
 * @returns {boolean} True si está capturado
 */
export function isPokemonCaptured(pokemonId) {
  const pokedex = getPokedex();
  return pokedex.some(p => p.id === pokemonId);
}

/**
 * Obtiene un Pokémon específico de la Pokédex
 * @param {number} pokemonId - ID del Pokémon
 * @returns {Object|null} Datos del Pokémon o null
 */
export function getCapturedPokemon(pokemonId) {
  const pokedex = getPokedex();
  return pokedex.find(p => p.id === pokemonId) || null;
}

/**
 * Obtiene el contador de Pokémon capturados
 * @returns {number} Cantidad de Pokémon capturados
 */
export function getPokedexCount() {
  return getPokedex().length;
}

/**
 * Limpia toda la Pokédex
 * @returns {void}
 */
export function clearPokedex() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error al limpiar Pokédex:', error);
  }
}

/**
 * Exporta la Pokédex como JSON
 * @returns {string} String JSON de la Pokédex
 */
export function exportPokedex() {
  try {
    const pokedex = getPokedex();
    return JSON.stringify(pokedex, null, 2);
  } catch (error) {
    console.error('Error al exportar Pokédex:', error);
    return '';
  }
}

/**
 * Obtiene el tema oscuro guardado
 * @returns {boolean} True si modo oscuro está activado
 */
export function getDarkMode() {
  try {
    const theme = localStorage.getItem(THEME_KEY);
    if (theme === null) {
      // Por defecto, usar preferencia del sistema
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return theme === 'true';
  } catch (error) {
    console.error('Error al obtener tema:', error);
    return false;
  }
}

/**
 * Guarda la preferencia de modo oscuro
 * @param {boolean} isDark - True para modo oscuro
 * @returns {void}
 */
export function setDarkMode(isDark) {
  try {
    localStorage.setItem(THEME_KEY, isDark.toString());
  } catch (error) {
    console.error('Error al guardar tema:', error);
  }
}
