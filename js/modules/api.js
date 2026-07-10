/**
 * Módulo API - Gestión de llamadas a PokeAPI
 */

const API_BASE_URL = 'https://pokeapi.co/api/v2';
const POKEMON_LIMIT = 1025; // Total aproximado de Pokémon

/**
 * Obtiene un Pokémon por ID o nombre
 * @param {string|number} identifier - ID o nombre del Pokémon
 * @returns {Promise<Object>} Datos del Pokémon
 */
export async function getPokemon(identifier) {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon/${identifier.toString().toLowerCase()}`);
    if (!response.ok) throw new Error('Pokémon no encontrado');
    return await response.json();
  } catch (error) {
    console.error('Error en getPokemon:', error);
    throw error;
  }
}

/**
 * Obtiene un listado paginado de Pokémon
 * @param {number} offset - Número de registros a omitir
 * @param {number} limit - Cantidad de registros a obtener
 * @returns {Promise<Object>} Lista de Pokémon
 */
export async function getPokemonList(offset = 0, limit = 20) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/pokemon?offset=${offset}&limit=${limit}`
    );
    if (!response.ok) throw new Error('Error al obtener lista de Pokémon');
    
    const data = await response.json();
    
    // Obtener detalles completos de cada Pokémon en paralelo
    const pokemonDetailsPromises = data.results.map(pokemon =>
      fetch(`${API_BASE_URL}/pokemon/${pokemon.name}`)
        .then(res => res.json())
        .catch(err => {
          console.error(`Error al obtener detalles de ${pokemon.name}:`, err);
          return null;
        })
    );

    const pokemonDetails = await Promise.all(pokemonDetailsPromises);
    return pokemonDetails.filter(Boolean); // Filtrar nulls
  } catch (error) {
    console.error('Error en getPokemonList:', error);
    throw error;
  }
}

/**
 * Busca Pokémon por nombre
 * @param {string} query - Término de búsqueda
 * @returns {Promise<Object>} Datos del Pokémon encontrado
 */
export async function searchPokemon(query) {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon/${query.toLowerCase()}`);
    if (!response.ok) throw new Error('Pokémon no encontrado');
    return await response.json();
  } catch (error) {
    console.error('Error en searchPokemon:', error);
    throw error;
  }
}

/**
 * Obtiene tipos de Pokémon disponibles
 * @returns {Promise<Array>} Lista de tipos
 */
export async function getPokemonTypes() {
  try {
    const response = await fetch(`${API_BASE_URL}/type`);
    if (!response.ok) throw new Error('Error al obtener tipos');
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error en getPokemonTypes:', error);
    throw error;
  }
}

/**
 * Obtiene Pokémon por tipo
 * @param {string} typeName - Nombre del tipo
 * @returns {Promise<Array>} Lista de Pokémon del tipo
 */
export async function getPokemonByType(typeName) {
  try {
    const response = await fetch(`${API_BASE_URL}/type/${typeName.toLowerCase()}`);
    if (!response.ok) throw new Error('Tipo no encontrado');
    const data = await response.json();
    
    // Obtener detalles de los primeros 20 Pokémon del tipo
    const pokemonList = data.pokemon.slice(0, 20).map(p => p.pokemon);
    const pokemonDetailsPromises = pokemonList.map(pokemon =>
      fetch(`${API_BASE_URL}/pokemon/${pokemon.name}`)
        .then(res => res.json())
        .catch(err => {
          console.error(`Error al obtener detalles de ${pokemon.name}:`, err);
          return null;
        })
    );

    const pokemonDetails = await Promise.all(pokemonDetailsPromises);
    return pokemonDetails.filter(Boolean);
  } catch (error) {
    console.error('Error en getPokemonByType:', error);
    throw error;
  }
}

/**
 * Obtiene información de species para evoluciones
 * @param {number} id - ID del Pokémon
 * @returns {Promise<Object>} Datos de species
 */
export async function getPokemonSpecies(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon-species/${id}`);
    if (!response.ok) throw new Error('Species no encontrada');
    return await response.json();
  } catch (error) {
    console.error('Error en getPokemonSpecies:', error);
    throw error;
  }
}

/**
 * Obtiene cadena evolutiva
 * @param {number} chainId - ID de la cadena evolutiva
 * @returns {Promise<Object>} Datos de la cadena evolutiva
 */
export async function getEvolutionChain(chainId) {
  try {
    const response = await fetch(`${API_BASE_URL}/evolution-chain/${chainId}`);
    if (!response.ok) throw new Error('Cadena evolutiva no encontrada');
    return await response.json();
  } catch (error) {
    console.error('Error en getEvolutionChain:', error);
    throw error;
  }
}

/**
 * Obtiene un Pokémon aleatorio
 * @returns {Promise<Object>} Pokémon aleatorio
 */
export async function getRandomPokemon() {
  try {
    const randomId = Math.floor(Math.random() * POKEMON_LIMIT) + 1;
    return await getPokemon(randomId);
  } catch (error) {
    console.error('Error en getRandomPokemon:', error);
    throw error;
  }
}

/**
 * Obtiene múltiples Pokémon aleatorios
 * @param {number} count - Cantidad de Pokémon aleatorios
 * @returns {Promise<Array>} Lista de Pokémon aleatorios
 */
export async function getRandomPokemons(count = 5) {
  try {
    const promises = [];
    for (let i = 0; i < count; i++) {
      promises.push(getRandomPokemon());
    }
    return await Promise.all(promises);
  } catch (error) {
    console.error('Error en getRandomPokemons:', error);
    throw error;
  }
}
