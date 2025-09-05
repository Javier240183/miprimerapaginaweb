# El Sazón de Juanita - Sitio Web del Restaurante

## 🌮 Descripción
Sitio web para el restaurante "El sazón de Juanita", especializado en comida mexicana tradicional ubicado en Chimalhuacán, Estado de México.

## ✨ Mejoras Implementadas

### 🔧 Correcciones de Errores
- ✅ Corregidas las referencias de `logo.png` a `logo.jpg` en todos los archivos
- ✅ Eliminada referencia a imagen inexistente `hero-background.jpg`
- ✅ Removida imagen no existente `tacos1.png` de postres.html
- ✅ Consolidado código JavaScript duplicado en un archivo central
- ✅ Actualizado Service Worker con rutas correctas

### 🎨 Mejoras de UX/UI (diseño de la pagina)
- ✅ **Nuevo fondo animado** en la sección hero con gradiente dinámico
- ✅ **Animaciones suaves** de entrada para elementos
- ✅ **Mejor responsive design** para dispositivos móviles
- ✅ **Lazy loading optimizado** para imágenes
- ✅ **Botón "ir arriba" mejorado** con animaciones
- ✅ **Modo oscuro persistente** con transiciones suaves

### ♿ Mejoras de Accesibilidad
- ✅ **Estructura semántica HTML5** (main, article, address, etc.)
- ✅ **Navegación por teclado mejorada**
- ✅ **Roles ARIA apropiados** (list, listitem, alert)
- ✅ **Atributos aria-live** para feedback dinámico
- ✅ **Soporte para prefers-reduced-motion**
- ✅ **Alto contraste** para usuarios con necesidades especiales
- ✅ **Títulos jerárquicos correctos** (h1, h2, h3)

### 🚀 Mejoras de Rendimiento
- ✅ **JavaScript modular** con clases ES6
- ✅ **Intersection Observer** para animaciones eficientes
- ✅ **Will-change** para optimizar animaciones CSS
- ✅ **Service Worker actualizado** con cache completo
- ✅ **Lazy loading nativo** para imágenes

### 📱 PWA (Progressive Web App)
- ✅ **Manifest.json** configurado correctamente
- ✅ **Service Worker** para funcionamiento offline
- ✅ **Iconos** para instalación en dispositivos
- ✅ **Meta tags** para redes sociales (Open Graph, Twitter Cards)

### 📋 Formulario de Contacto Mejorado
- ✅ **Validación HTML5** nativa
- ✅ **Autocompletado** para mejor UX
- ✅ **Feedback visual** al enviar
- ✅ **Estados de carga** para el botón
- ✅ **Manejo de errores** mejorado

### 🗺️ Sección de Ubicación
- ✅ **Mapa de Google Maps** responsivo
- ✅ **Elemento address** semánticamente correcto
- ✅ **Estilos mejorados** para el contenedor del mapa

## 📁 Estructura de Archivos
```
RESTAURANTE/
├── index.html          # Página principal
├── menu.html           # Página del menú
├── postres.html        # Página de postres
├── contacto.html       # Página de contacto
├── 404.html           # Página de error 404
├── style.css          # Estilos principales
├── style.min.css      # Estilos minificados
├── script.js          # JavaScript principal (NUEVO)
├── sw.js              # Service Worker
├── manifest.json      # Manifest PWA
├── README.md          # Este archivo (NUEVO)
└── imagenes/          # Carpeta de imágenes
    ├── logo.jpg
    ├── facebook.png
    ├── instagram.png
    ├── gorjeo.png
    ├── redes-sociales.png
    ├── pambazos.jpg
    ├── sopes.jpg
    ├── Quesadillas.jpg
    ├── Tacos de suadero.jpg
    ├── Gringas.jpg
    ├── Jugodelvalle.jpg
    ├── paydelimon.jpg
    ├── fresasconcrema.jpg
    └── carlotadelimon.jpeg
```

## 🛠️ Tecnologías Utilizadas
- **HTML5** con elementos semánticos
- **CSS3** con animaciones y responsive design
- **JavaScript ES6+** con clases y módulos
- **PWA** con Service Worker
- **Google Maps** para ubicación

## 📱 Compatibilidad
- ✅ Chrome/Edge 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Dispositivos móviles iOS/Android
- ✅ Lectores de pantalla
- ✅ Navegación por teclado

## 🚀 Instalación y Uso
1. Subir todos los archivos a un servidor web
2. Asegurarse de que las imágenes estén en la carpeta `imagenes/`
3. El sitio funcionará como PWA y se puede instalar en dispositivos móviles

## 📈 Métricas de Rendimiento Esperadas
- **Lighthouse Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 90+
- **SEO**: 90+

## 🔮 Futuras Mejoras Sugeridas
- [ ] Sistema de pedidos online
- [ ] Integración con redes sociales
- [ ] Chat en vivo
- [ ] Sistema de reseñas
- [ ] Múltiples idiomas
- [ ] Programa de lealtad

---
*Desarrollado con ❤️ para El sazón de Juanita*