<!-- GUÍA DE DESARROLLO RÁPIDO - POKÉMON SPA GAME -->

## 🚀 INICIO EN 30 SEGUNDOS

### Opción 1: Con Python
```bash
python -m http.server 8000
# Luego: http://localhost:8000
```

### Opción 2: Con Node.js
```bash
npx http-server
```

### Opción 3: VS Code Live Server
- Instalar extensión "Live Server"
- Click derecho en index.html
- "Open with Live Server"

---

## 📝 ESTRUCTURA DE ARCHIVOS IMPORTANTE

```
js/app.js                    # ⭐ ROUTER PRINCIPAL - Aquí comienza todo
js/modules/
├── api.js                  # Llamadas a PokeAPI
├── storage.js              # localStorage (Pokédex del usuario)
├── utils.js                # Funciones auxiliares
├── home.js                 # Vista #/
├── detail.js               # Vista #/pokemon/:id
├── pokedex.js              # Vista #/pokedex
└── battle.js               # Vista #/battle
```

---

## 🔧 MODIFICACIONES COMUNES

### 1️⃣ Cambiar cantidad de Pokémon por página
Archivo: `js/modules/home.js`
```javascript
// Línea ~20: Cambiar el 20 por otro número
export async function getPokemonList(offset = 0, limit = 20)
```

### 2️⃣ Desactivar efectos de sonido
Archivo: `js/modules/utils.js`
```javascript
// En la función playBeep(), añadir al inicio:
return; // Comentar para volver a activar
```

### 3️⃣ Cambiar tema por defecto a Light
Archivo: `js/modules/storage.js`
```javascript
// Función getDarkMode(), cambiar:
return window.matchMedia('(prefers-color-scheme: dark)').matches;
// Por:
return false;
```

### 4️⃣ Añadir colores personalizados para tipos
Archivo: `index.html` - sección `<style>`
```css
.type-newtype { @apply bg-color-500 text-white; }
```

---

## 🧪 TESTING EN CONSOLE

Abre la consola (F12) y prueba:

```javascript
// Ver estructura de datos de la Pokédex
window.pokemonSPA.getPokedex()

// Contar cuántos Pokémon tienes capturados
window.pokemonSPA.getPokedexCount()

// Exportar todos tus Pokémon como JSON
window.pokemonSPA.exportPokedex()

// Limpiar todo (CUIDADO)
window.pokemonSPA.clearPokedex()
```

---

## 🐛 DEBUGGING

### Ver logs en Console
La app imprime mensajes informativos:
```
🎮 Inicializando Pokémon SPA Game...
📍 Navegando a: #/
✅ Pokémon SPA Game iniciada correctamente
```

### Errores comunes
1. **CORS error**: Usar servidor local (no abrir archivo local)
2. **Imágenes no cargadas**: API puede estar lenta, esperar
3. **localStorage lleno**: Limpiar con `window.pokemonSPA.clearPokedex()`

---

## 📤 DEPLOYMENT

### GitHub Pages
1. Settings > Pages
2. Source: `main` branch
3. URL: `https://username.github.io/repo-name`

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
Drag & drop la carpeta completa en netlify.com

### Local Server
```bash
python -m http.server 8000
# o
npx http-server
```

---

## 📊 DATOS GUARDADOS EN LOCALSTORAGE

```javascript
// Pokédex guardada como:
localStorage.getItem('pokemon_spa_pokedex')
// Resultado: JSON array de Pokémon

// Tema oscuro guardado como:
localStorage.getItem('pokemon_spa_theme')
// Resultado: 'true' o 'false'
```

---

## 🎮 RUTAS DISPONIBLES

```
#/                      → Home (listado de Pokémon)
#/pokemon/1             → Detalle del Pokémon #1
#/pokemon/bulbasaur     → Detalle por nombre
#/pokedex               → Mi Pokédex personal
#/battle                → Arena de batalla
```

---

## 💡 TIPS PROFESIONALES

1. **Optimización**: El código ya usa `async/await` para no bloquear la UI
2. **Modularidad**: Cada vista es independiente - fácil de editar
3. **Responsive**: Usa Tailwind Grid system - totalmente responsivo
4. **Caché**: Los datos se guardan en localStorage automáticamente
5. **Recuperación de errores**: Incluye try/catch en todas las funciones

---

## ✅ CHECKLIST PRE-DEPLOYMENT

- [ ] Verificar que funciona localmente
- [ ] Probar búsqueda de Pokémon
- [ ] Capturar al menos 1 Pokémon
- [ ] Entrar a la batalla
- [ ] Probar modo oscuro
- [ ] Abrir en móvil (responsive)
- [ ] Limpiar localStorage si hay datos viejos
- [ ] Comprobar que PokéAPI responde
- [ ] Subir a GitHub
- [ ] Activar GitHub Pages (si aplica)

---

## 🔗 RECURSOS ÚTILES

- PokéAPI Docs: https://pokeapi.co/docs/v2
- Tailwind Docs: https://tailwindcss.com/docs
- FontAwesome Icons: https://fontawesome.com/icons
- MDN ES6 Modules: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules

---

**¡Happy Coding! 🎮✨**
