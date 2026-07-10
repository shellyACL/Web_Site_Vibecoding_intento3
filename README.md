# 🎮 Pokémon SPA Game

Una **Single Page Application (SPA)** moderna, modular y totalmente responsiva de Pokémon, construida con **JavaScript Vanilla (ES6+)**, **Tailwind CSS**, y consumiendo la **PokeAPI oficial**.

## ✨ Características Principales

### 🎯 Funcionalidades
- ✅ **Listado de Pokémon** con búsqueda en tiempo real y filtrado por tipo
- ✅ **Página de Detalle** con estadísticas, habilidades y cadena evolutiva
- ✅ **Pokédex Personal** - Guarda y gestiona los Pokémon capturados
- ✅ **Modo Batalla** - RPG style con HP bars, animaciones y efectos de sonido
- ✅ **Modo Oscuro** - Soporte nativo de dark mode con preferencias guardadas
- ✅ **Totalmente Responsivo** - Mobile-first design

### 🏗️ Arquitectura
- **Zero Frameworks** - Solo JavaScript Vanilla (ES6+ Modules)
- **Hash-Based Routing** - Enrutamiento por hash para deploy estático
- **Modular** - Código limpio y fácil de mantener
- **localStorage** - Persistencia de datos del usuario
- **Async/Await** - Manejo moderno de promesas

### 🎨 Diseño
- Tailwind CSS (CDN) para estilos responsive
- FontAwesome (CDN) para iconos
- Animaciones suaves
- Dark mode personalizado

## 📁 Estructura de Carpetas

```
Web_Site_Vibecoding_intento3/
├── index.html                 # Punto de entrada principal
├── js/
│   ├── app.js                # Router y gestor de estado global
│   └── modules/
│       ├── api.js            # Servicio de PokeAPI
│       ├── storage.js        # Gestión de localStorage
│       ├── utils.js          # Funciones utilitarias
│       ├── home.js           # Vista de listado
│       ├── detail.js         # Vista de detalle
│       ├── pokedex.js        # Vista de Pokédex personal
│       └── battle.js         # Vista de batalla
├── assets/                   # (Opcional) Recursos estáticos
└── README.md                 # Este archivo
```

## 🚀 Inicio Rápido

### Opción 1: Ejecutar localmente

1. **Clonar o descargar el repositorio**
   ```bash
   git clone https://github.com/shellyACL/Web_Site_Vibecoding_intento3
   cd Web_Site_Vibecoding_intento3
   ```

2. **Abrir en navegador**
   - Opción A: Abrir `index.html` directamente (algunos navegadores pueden tener limitaciones de CORS)
   - Opción B: Usar un servidor local
     ```bash
     # Con Python 3
     python -m http.server 8000
     
     # Con Python 2
     python -m SimpleHTTPServer 8000
     
     # Con Node.js (http-server)
     npx http-server
     
     # Con VS Code Live Server
     # Click derecho en index.html > Open with Live Server
     ```

3. **Acceder a la aplicación**
   ```
   http://localhost:8000
   ```

### Opción 2: Deploy en GitHub Pages

1. **Habilitar GitHub Pages**
   - Ve a Settings > Pages
   - En "Source", selecciona `main` branch
   - La app estará disponible en: `https://shellyACL.github.io/Web_Site_Vibecoding_intento3`

### Opción 3: Deploy en Vercel

1. **Conecta tu repo a Vercel**
   ```bash
   npx vercel
   ```

2. **Listo** - Tu app estará desplegada automáticamente

## 🎮 Cómo Usar

### 🏠 Vista de Inicio (#/)
- Navega por un grid de Pokémon
- **Búsqueda**: Escribe nombre o ID
- **Filtrado**: Selecciona un tipo de Pokémon
- **Scroll infinito**: Carga automática al bajar
- **Captura**: Click en una tarjeta para ver detalles

### 📋 Vista de Detalle (#/pokemon/:id)
- Información completa del Pokémon
- Estadísticas con barras de progreso
- Habilidades (incluyendo ocultas)
- Cadena evolutiva
- Botón **"Capturar"** / **"Liberar"**

### 📖 Pokédex Personal (#/pokedex)
- Listado de solo tus Pokémon capturados
- Progreso del 0% al 100%
- Botón para liberar Pokémon
- Fecha de captura guardada

### ⚔️ Modo Batalla (#/battle)
- Selecciona tu Pokémon (de los capturados)
- Rival generado aleatoriamente
- 4 tipos de acciones:
  - 🤜 Ataque Normal
  - ⭐ Ataque Especial
  - 🛡️ Defender
  - 🧪 Usar Objeto
- Registro de batalla en tiempo real
- Modal con resultado (Victoria/Derrota)
- Efectos de sonido 8-bit con Web Audio API

## 💾 Almacenamiento

La aplicación usa **localStorage** para guardar:
- **Pokédex Personal**: `pokemon_spa_pokedex`
- **Tema Oscuro**: `pokemon_spa_theme`

### Comandos Útiles en Console

```javascript
// Ver Pokédex completa
window.pokemonSPA.getPokedex()

// Contar Pokémon capturados
window.pokemonSPA.getPokedexCount()

// Exportar Pokédex como JSON
window.pokemonSPA.exportPokedex()

// Limpiar Pokédex
window.pokemonSPA.clearPokedex()
```

## 🎨 Tipos de Pokémon y Colores

Cada tipo tiene su color único:

```
Normal: Gris       | Fire: Rojo       | Water: Azul
Grass: Verde       | Electric: Amarillo | Ice: Cian
Fighting: Naranja  | Poison: Púrpura  | Ground: Amarillo oscuro
Flying: Índigo     | Psychic: Rosa    | Bug: Lima
Rock: Gris oscuro  | Ghost: Púrpura o | Dragon: Índigo oscuro
Dark: Gris muy     | Steel: Gris      | Fairy: Rosa claro
```

## 🔧 Configuración

### Modificar límite de Pokémon por página
En `js/modules/home.js`, línea ~20:
```javascript
export async function getPokemonList(offset = 0, limit = 20) // Cambiar 20
```

### Cambiar cantidad de Pokémon en batalla
En `js/modules/battle.js`, función `startBattle()`:
```javascript
const pokeList = await api.getRandomPokemons(1); // 1 para un rival
```

### Desactivar Web Audio API (efectos de sonido)
En `js/modules/utils.js`, función `playBeep()`:
```javascript
export function playBeep(frequency = 800, duration = 100) {
  // return; // Descomentar para desactivar
```

## 📱 Responsividad

La app está optimizada para:
- 📱 Mobile (0px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Ultra-wide (1536px+)

## 🌐 API Usada

**PokéAPI**: https://pokeapi.co/
- Documentación: https://pokeapi.co/docs/v2
- Libre y sin autenticación requerida
- Todos los datos de Pokémon, sprites, stats, etc.

## ⚡ Performance

- **Lazy Loading**: Imágenes optimizadas
- **Async Loading**: Carga de datos sin bloquear UI
- **Module System**: Código modular y tree-shakeable
- **Debounced Search**: Búsqueda optimizada
- **Scroll Infinito**: Carga bajo demanda

## 🐛 Manejo de Errores

- Errores de API capturados y manejados
- Fallback de imágenes si fallan
- Mensajes de error amigables
- Recuperación automática

## 📊 Estadísticas Base (Stats)

Cada Pokémon tiene 6 estadísticas:
1. **HP** - Puntos de Vida
2. **ATK** - Ataque
3. **DEF** - Defensa
4. **SP. ATK** - Ataque Especial
5. **SP. DEF** - Defensa Especial
6. **SPD** - Velocidad

## 🎯 Roadmap Futuro

- [ ] Persistencia en Backend (Backend API)
- [ ] Sistema de Niveles y Experiencia
- [ ] Intercambio de Pokémon
- [ ] Multijugador en Línea
- [ ] Tienda de Objetos
- [ ] Logros y Medallas
- [ ] Migraciones de Pokémon
- [ ] Filtros avanzados
- [ ] Exportar a CSV

## 💻 Stack Técnico

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Estilos**: Tailwind CSS 3.0+ (CDN)
- **Iconos**: FontAwesome 6.4.0 (CDN)
- **Estado**: localStorage
- **Routing**: Hash-based SPA
- **API**: PokeAPI v2 (REST)
- **Audio**: Web Audio API
- **Build**: No build requerido (Deploy estático)

## 📝 Licencia

Este proyecto es de código abierto y está bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado como una **Single Page Application moderna y profesional** de Pokémon.

## 📞 Soporte

- 🐞 Bugs: Crear un issue en GitHub
- 💬 Sugerencias: Discussions en GitHub
- 📧 Email: shellyacl@example.com

---

**¡Disfruta capturando todos los Pokémon! 🎮✨**

*Nota: Pokémon es una marca registrada de The Pokémon Company. Esta app es solo con fines educativos.*