# 🎮 GUÍA DE USO - Pokémon SPA Game

## ⚡ COMENZAR EN 1 MINUTO

### Paso 1: Abre una terminal
```bash
cd /workspaces/Web_Site_Vibecoding_intento3
```

### Paso 2: Inicia un servidor local
```bash
# Opción A: Python 3
python -m http.server 8000

# Opción B: Node.js
npx http-server

# Opción C: VS Code
Click derecho en index.html → Open with Live Server
```

### Paso 3: Abre el navegador
```
http://localhost:8000
```

✅ **¡La aplicación está lista!**

---

## 🗺️ NAVEGACIÓN

La app tiene 4 secciones principales:

### 1. 🏠 **INICIO** (Pulsa "Inicio" o va a `#/`)
- Listado de todos los Pokémon
- Busca por nombre: ej. "Pikachu"
- Busca por ID: ej. "25"
- Filtra por tipo: Fuego, Agua, Planta, etc.
- Haz scroll para cargar más
- Haz click en una tarjeta para ver detalles

### 2. 📋 **POKÉDEX** (Pulsa "Pokédex" o va a `#/pokedex`)
- Solo tus Pokémon capturados
- Muestra tu progreso (0-100%)
- Botón rojo (🗑️) para liberar

### 3. ⚔️ **BATALLA** (Pulsa "Batalla" o va a `#/battle`)
- Selecciona tu Pokémon
- Pulsa "Iniciar Batalla"
- Elige acciones:
  - 🤜 Ataque Normal
  - ⭐ Ataque Especial
  - 🛡️ Defender
  - 🧪 Usar Poción

### 4. 🌙 **MODO OSCURO** (Ícono luna en esquina)
- Activa/desactiva dark mode
- Se guarda automáticamente

---

## 💡 ACCIONES PRINCIPALES

### Capturar un Pokémon
1. Busca el Pokémon en "Inicio"
2. Haz click en su tarjeta
3. Pulsa el botón azul **"¡Capturar!"**
4. ¡Listo! Aparecerá en tu Pokédex

### Ver Detalles Completos
1. Desde "Inicio", busca o filtra un Pokémon
2. Haz click en la tarjeta
3. Ves:
   - Estadísticas (HP, ATK, DEF, etc.)
   - Habilidades
   - Cadena evolutiva
   - Peso y altura

### Participar en Batalla
1. Ve a "Batalla"
2. Selecciona un Pokémon de tu Pokédex
3. Pulsa "Iniciar Batalla"
4. Ataca cada turno
5. Mira el resultado

### Liberar Pokémon
**Opción 1**: Desde Pokédex
- Pulsa el botón rojo 🗑️ en la tarjeta

**Opción 2**: Desde Detalle
- Pulsa "Liberar Pokémon"

---

## 🎯 RECOMENDACIONES

### Para Principiantes
1. Comienza capturando 3-5 Pokémon
2. Explora la página de detalle
3. Intenta una batalla
4. Activa dark mode (es genial)

### Para Exploración
1. Intenta buscar: "pikachu", "ditto", "mewtwo"
2. Filtra por tipo: Fuego, Planta, Agua
3. Mira las evoluciones en detalle
4. Libera y recaptura Pokémon

### Para Batallas
1. Usa Ataque Normal al inicio
2. Cuando HP baje, usa Poción
3. Usa Ataque Especial para daño crítico
4. Defender cuando tengas pocas HP

---

## 📱 EN MÓVIL

¡La app funciona perfectamente en móvil!

- Diseño responsivo automático
- Touch-friendly
- Dark mode visible
- Todas las funciones disponibles

Abre en tu celular:
```
http://[tu-ip]:8000
# Ej: http://192.168.1.10:8000
```

---

## 💾 TUS DATOS

### ¿Dónde se guardan?
- En el **localStorage** de tu navegador
- Datos locales, no en nube
- Se mantienen aunque cierres navegador

### ¿Cómo exportar?
Abre la consola (F12) y copia:
```javascript
window.pokemonSPA.exportPokedex()
```

### ¿Cómo borrar todo?
```javascript
window.pokemonSPA.clearPokedex()
```

---

## ⚙️ TRUCOS Y EASTER EGGS

### En la consola (F12):
```javascript
// Ver cuántos tienes
window.pokemonSPA.getPokedexCount()

// Ver todos los datos
window.pokemonSPA.getPokedex()

// Exportar como JSON
window.pokemonSPA.exportPokedex()
```

### Teclado:
- `#/` → Inicio
- `#/pokedex` → Tu Pokédex
- `#/battle` → Arena de batalla
- `#/pokemon/25` → Detalle de Pikachu

---

## 🚨 PROBLEMAS COMUNES

### ❌ "No carga nada"
**Solución**: Asegúrate de usar un servidor local
```bash
python -m http.server 8000
```

### ❌ "Las imágenes no aparecen"
**Solución**: Espera a que cargue la PokeAPI (puede tardar 2-3 segundos)

### ❌ "Perdí mis Pokémon"
**Solución**: Abre console y verifica:
```javascript
window.pokemonSPA.getPokedex()
```

### ❌ "El modo oscuro no se activa"
**Solución**: Recarga la página (Ctrl+R)

---

## 🌐 COMPARTIR LA APP

### Opción 1: GitHub Pages (Recomendado)
1. Sube a GitHub
2. Ve a Settings > Pages
3. Selecciona `main` branch
4. ¡URL pública en segundos!

### Opción 2: Vercel
```bash
npx vercel
```

### Opción 3: Netlify
- Drag & drop la carpeta

---

## 📊 ESTADÍSTICAS

La app incluye:
- ✅ 1,025+ Pokémon (Gen 1-9)
- ✅ 18 tipos diferentes
- ✅ Cadenas evolutivas
- ✅ 600+ habilidades
- ✅ Sistema de batalla realista

---

## 🎓 APRENDER MÁS

### Código:
- Abre `js/modules/` para ver la estructura
- Cada archivo está muy comentado
- Sigue ES6 modern practices

### Personalizar:
- Cambia colores en `index.html`
- Modifica estadísticas en `js/modules/utils.js`
- Ajusta velocidad en `js/modules/battle.js`

---

## 💻 NOTAS TÉCNICAS

### Tecnologías usadas:
- HTML5
- CSS3 (Tailwind CDN)
- JavaScript ES6+ (Modules)
- PokeAPI v2
- localStorage
- Web Audio API

### Sin dependencias:
- No necesita npm
- No necesita bundler
- Funciona en cualquier navegador moderno

---

## ✅ CHECKLIST DE PRUEBA

- [ ] Navegar al inicio
- [ ] Buscar un Pokémon
- [ ] Filtrar por tipo
- [ ] Capturar un Pokémon
- [ ] Ver detalles
- [ ] Ver Pokédex personal
- [ ] Participar en batalla
- [ ] Ganar batalla
- [ ] Perder batalla
- [ ] Usar Poción en batalla
- [ ] Liberar Pokémon
- [ ] Activar dark mode
- [ ] Abrir en móvil
- [ ] Verificar localStorage

---

## 🎉 ¡LISTO PARA JUGAR!

**¿Qué esperas?** ¡Empieza a capturar Pokémon! 🎮✨

---

**Documentación v1.0 | Pokémon SPA Game 2025**
