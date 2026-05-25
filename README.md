# 🌿 Eco del Reino Perdido — Sitio Web Oficial

Sitio web vitrina del videojuego **Eco del Reino Perdido**, desarrollado como parte del proceso de documentación y presentación del prototipo inicial del juego.

---

## 🎮 Sobre el juego

**Eco del Reino Perdido** es un platformer 2D de acción y exploración ligera desarrollado en **Unity 2D** con estilo **pixel art**. El reino de Eldoria está desapareciendo porque el *Cristal del Eco* —el corazón del mundo— se rompió en cinco fragmentos. Solo **Lira**, una joven exploradora de ruinas, puede escuchar el eco que emiten los fragmentos y tiene la misión de reunirlos antes de que el reino se desvanezca para siempre.

El prototipo actual incluye el **Nivel 1 – Bosque Encantado**, diseñado para validar las mecánicas básicas, controles, usabilidad y estética visual del juego.

---

## 🌐 Sobre este repositorio

Este repositorio contiene el **sitio web informativo** del juego, construido con HTML, CSS y JavaScript puros (sin frameworks ni dependencias externas). El sitio funciona abriendo directamente el archivo `index.html` en cualquier navegador moderno.

### Secciones del sitio

- **Hero** — Presentación del juego con logotipo y acceso directo a la demo
- **Historia & Universo** — Lore de Eldoria, el Cristal del Eco y los 6 niveles del juego completo
- **Gameplay & Mecánicas** — Descripción de controles, mecánicas y HUD
- **Personajes** — Ficha de Lira y expansión del universo narrativo
- **Demo Jugable** — Enlace de descarga del prototipo
- **Proceso de Desarrollo** — Estado actual, bugs conocidos y hoja de ruta
- **Créditos** — Equipo de desarrollo

---

## 📁 Estructura del proyecto

```
📦 eco-del-reino-perdido/
├── index.html      # Estructura principal del sitio
├── styles.css      # Estilos, paleta de colores y diseño visual
├── script.js       # Animaciones de entrada y navegación activa
└── README.md       # Este archivo
```

> Las imágenes están embebidas directamente en los archivos como **base64**, por lo que no se necesita ninguna carpeta de assets adicional.

---

## 🚀 Cómo usar

1. Clona o descarga este repositorio
2. Abre `index.html` directamente en tu navegador (doble clic)
3. ¡Listo! No requiere servidor ni instalación

Si usas **VS Code**, puedes instalar la extensión [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) para ver cambios en tiempo real mientras editas.

---

## ✏️ Cómo editar el contenido

El código está completamente documentado. Puedes usar **Ctrl + F** en VS Code para buscar las secciones que quieras modificar.

| Qué editar | Dónde buscarlo |
|---|---|
| Colores y paleta visual | Variables `:root` en `styles.css` |
| Textos y contenido | Secciones en `index.html` |
| Logotipo | Etiqueta `<img class="hero-logo">` en el Hero |
| Capturas del juego | Sección `#lore` en `index.html` |
| Imagen de Lira | Sección `#personajes` en `index.html` |
| Enlace a la demo | `href` del botón `.demo-btn` en `#demo` |
| Roles del equipo | Sección `#creditos` en `index.html` |
| Animaciones | `script.js` |

---

## 🎨 Tecnologías usadas

- **HTML5** — Estructura semántica
- **CSS3** — Variables custom, animaciones, grid y flexbox
- **JavaScript (Vanilla)** — Intersection Observer para animaciones de entrada
- **Google Fonts** — Cinzel Decorative + Crimson Pro

---

## 👥 Equipo de desarrollo

| Nombre | Rol |
|---|---|
| Kamila Forero Sandoval | Equipo de Desarrollo |
| Jhoimmer Samid Morales Guevara | Equipo de Desarrollo |
| Juan Guillermo Pinerez Marín | Equipo de Desarrollo |
| Jaider Raúl Murcia Mora | Equipo de Desarrollo |
| Brenda Melissa Rojas Vidal | Equipo de Desarrollo |

---

## 🕹️ Demo jugable

Descarga el prototipo del Nivel 1 aquí:
**[Descargar Demo — MediaFire](https://www.mediafire.com/file/83eh5pauva3ljyk/Prototipo.rar/file)**

> Desarrollado con Unity 2D · Prototipo Inicial 2025
