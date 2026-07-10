/**
 * App.js - Router principal y gestor de estado global
 * Pokémon SPA Game
 */

import * as home from './modules/home.js';
import * as detail from './modules/detail.js';
import * as pokedex from './modules/pokedex.js';
import * as battle from './modules/battle.js';
import * as storage from './modules/storage.js';

// ==================== INICIALIZACIÓN ====================

document.addEventListener('DOMContentLoaded', initializeApp);

/**
 * Inicializa la aplicación
 */
async function initializeApp() {
  console.log('🎮 Inicializando Pokémon SPA Game...');

  // Configurar tema oscuro
  setupDarkMode();

  // Configurar router
  window.addEventListener('hashchange', handleRouteChange);

  // Render inicial
  await handleRouteChange();

  console.log('✅ Pokémon SPA Game iniciada correctamente');
}

// ==================== TEMA OSCURO ====================

/**
 * Configura el tema oscuro
 */
function setupDarkMode() {
  const isDarkMode = storage.getDarkMode();
  const toggle = document.getElementById('darkModeToggle');

  if (isDarkMode) {
    document.documentElement.classList.add('dark');
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const newDarkMode = !document.documentElement.classList.contains('dark');
      
      if (newDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      storage.setDarkMode(newDarkMode);
    });
  }
}

// ==================== ROUTER ====================

/**
 * Rutas disponibles
 * Formato: {
 *   pattern: RegExp para matchear la ruta,
 *   init: función async para inicializar,
 *   load: función async para cargar contenido dinámico
 * }
 */
const routes = [
  {
    pattern: /^#\/$/, // Home
    init: home.initHome,
    load: home.loadHomeContent,
  },
  {
    pattern: /^#\/pokemon\/(\d+)$/, // Detail
    init: async (match) => {
      const pokemonId = parseInt(match[1]);
      return await detail.initDetail(pokemonId);
    },
    load: async (match) => {
      const pokemonId = parseInt(match[1]);
      return await detail.loadDetailContent(pokemonId);
    },
  },
  {
    pattern: /^#\/pokedex$/, // Pokedex
    init: pokedex.initPokedex,
    load: pokedex.loadPokedexContent,
  },
  {
    pattern: /^#\/battle$/, // Battle
    init: battle.initBattle,
    load: battle.loadBattleContent,
  },
];

/**
 * Maneja los cambios de ruta
 */
async function handleRouteChange() {
  try {
    const hash = window.location.hash || '#/';
    console.log(`📍 Navegando a: ${hash}`);

    const appContainer = document.getElementById('app');
    
    // Mostrar loading
    appContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center py-16">
        <div class="spinner mb-4"></div>
        <p class="text-gray-600 dark:text-gray-400">Cargando...</p>
      </div>
    `;

    // Buscar ruta coincidente
    let routeMatched = false;
    
    for (const route of routes) {
      const match = hash.match(route.pattern);
      
      if (match) {
        routeMatched = true;
        
        try {
          // Inicializar ruta
          const html = await route.init(match);
          appContainer.innerHTML = html;

          // Cargar contenido dinámico
          if (route.load) {
            await route.load(match);
          }
        } catch (error) {
          console.error('Error al renderizar ruta:', error);
          appContainer.innerHTML = `
            <div class="text-center py-12">
              <i class="fas fa-exclamation-triangle text-6xl text-red-500 mb-4"></i>
              <p class="text-gray-600 dark:text-gray-400 text-lg">Error al cargar la página</p>
              <button onclick="window.location.hash = '#/'" class="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                Volver al inicio
              </button>
            </div>
          `;
        }
        
        break;
      }
    }

    // Si no coincide ninguna ruta
    if (!routeMatched) {
      console.warn(`⚠️ Ruta no encontrada: ${hash}`);
      window.location.hash = '#/';
    }

    // Actualizar enlaces de navegación activos
    updateActiveNav(hash);
  } catch (error) {
    console.error('Error fatal en handleRouteChange:', error);
  }
}

/**
 * Actualiza el estado activo de los enlaces de navegación
 * @param {string} currentHash - Hash actual
 */
function updateActiveNav(currentHash) {
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    const isActive = currentHash === href || (href === '#/' && currentHash === '#/');
    
    if (isActive) {
      link.classList.add('bg-blue-100', 'dark:bg-blue-900', 'text-blue-600', 'dark:text-blue-300', 'font-semibold');
    } else {
      link.classList.remove('bg-blue-100', 'dark:bg-blue-900', 'text-blue-600', 'dark:text-blue-300', 'font-semibold');
    }
  });
}

// ==================== MANEJO DE ERRORES GLOBAL ====================

/**
 * Manejo de errores no capturados
 */
window.addEventListener('error', (event) => {
  console.error('❌ Error global:', event.error);
});

/**
 * Manejo de promesas rechazadas no capturadas
 */
window.addEventListener('unhandledrejection', (event) => {
  console.error('❌ Promesa rechazada:', event.reason);
});

// ==================== UTILIDADES ====================

/**
 * Scroll suave al principio de la página cuando cambia de ruta
 */
window.addEventListener('hashchange', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Exportar funciones para debugging en console si es necesario
window.pokemonSPA = {
  getPokedex: () => storage.getPokedex(),
  getPokedexCount: () => storage.getPokedexCount(),
  clearPokedex: () => storage.clearPokedex(),
  exportPokedex: () => console.log(storage.exportPokedex()),
};

console.log('💡 Tip: Usa window.pokemonSPA en la consola para acceder a funciones útiles');
