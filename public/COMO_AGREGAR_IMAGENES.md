# 📸 Guía: Cómo Agregar Imágenes

## 📁 Estructura de Carpetas

```
TOWNHOUSE INMOBILIARIA/
├── public/
│   ├── videos/
│   │   └── hero-video.mp4              ← Video del Hero
│   └── images/
│       ├── projects/                   ← Imágenes de proyectos
│       │   ├── infinity-towers.jpg
│       │   ├── residencial-prime.jpg
│       │   ├── luxury-residences.jpg
│       │   ├── modern-living.jpg
│       │   ├── penthouse-collection.jpg
│       │   └── green-valley.jpg
│       └── testimonials/               ← Fotos de testimonios
│           ├── maria-gonzalez.jpg
│           ├── carlos-rodriguez.jpg
│           ├── jennifer-lopez.jpg
│           └── david-martinez.jpg
```

## 🎬 PROYECTOS - 6 Imágenes Necesarias

### Carpeta: `public/images/projects/`

| Archivo | Proyecto | Especificaciones |
|---------|----------|-----------------|
| `infinity-towers.jpg` | Infinity Towers | 800x600 mín, JPG/PNG, <500KB |
| `residencial-prime.jpg` | Residencial Prime | 800x600 mín, JPG/PNG, <500KB |
| `luxury-residences.jpg` | Luxury Residences | 800x600 mín, JPG/PNG, <500KB |
| `modern-living.jpg` | Modern Living | 800x600 mín, JPG/PNG, <500KB |
| `penthouse-collection.jpg` | Penthouse Collection | 800x600 mín, JPG/PNG, <500KB |
| `green-valley.jpg` | Green Valley | 800x600 mín, JPG/PNG, <500KB |

### 📋 Recomendaciones para Imágenes de Proyectos:
- Resolución ideal: 1920x1080 (Full HD)
- Formato: JPG (mejor compresión) o PNG
- Contenido: Fachada, vista aérea o interior destacado
- Se mostrarán en cards de 800x600

## 👥 TESTIMONIOS - 4 Imágenes Necesarias

### Carpeta: `public/images/testimonials/`

| Archivo | Persona | Especificaciones |
|---------|---------|-----------------|
| `maria-gonzalez.jpg` | María González | Cuadrada (400x400), JPG/PNG, <200KB |
| `carlos-rodriguez.jpg` | Carlos Rodríguez | Cuadrada (400x400), JPG/PNG, <200KB |
| `jennifer-lopez.jpg` | Jennifer López | Cuadrada (400x400), JPG/PNG, <200KB |
| `david-martinez.jpg` | David Martínez | Cuadrada (400x400), JPG/PNG, <200KB |

### 📋 Recomendaciones para Imágenes de Testimonios:
- Resolución: 400x400 como mínimo
- Formato: JPG o PNG
- Contenido: Foto de perfil profesional o casual
- La imagen se mostrará como avatar circular
- **Importante**: Obtén permiso para usar las fotos

## ✅ Paso a Paso: Agregar Imágenes

### 1. **Prepara tus archivos**
   - Asegúrate de tener las imágenes en JPG o PNG
   - Comprueba las dimensiones recomendadas
   - Reduce el tamaño si es mayor a los límites

### 2. **Copia a la carpeta correcta**
   - Imágenes de proyectos → `public/images/projects/`
   - Imágenes de testimonios → `public/images/testimonials/`

### 3. **Renombra correctamente**
   - **IMPORTANTE**: Los nombres de archivo son exactos y critican
   - Usa minúsculas, guiones (-), sin espacios
   - Ejemplos correctos: `infinity-towers.jpg`, `maria-gonzalez.jpg`
   - Ejemplos incorrectos: `Infinity Towers.jpg`, `infinity_towers.jpg`

### 4. **Guarda el archivo**
   - El servidor se recargará automáticamente
   - Las imágenes aparecerán en el sitio

## 🔄 Sistema de Fallback

Si una imagen no existe o falla al cargar:
- **Proyectos**: Muestra un placeholder con ícono de imagen y nombre del proyecto
- **Testimonios**: Muestra un avatar placeholder con ícono de usuario

## ⚡ Optimización de Imágenes

### Con Windows:
1. Abre la imagen con Paint
2. Vé a Archivo → Propiedades
3. Resize si es necesario
4. Guarda como JPG

### Con Herramientas Online (Gratis):
- TinyPNG: https://tinypng.com/ (compresión)
- ImageResizer: https://imageresizer.com/ (redimensionar)
- Pixlr: https://pixlr.com/ (editor)

### Comandos (Si tienes ImageMagick):
```bash
# Redimensionar a 800x600
convert input.jpg -resize 800x600 output.jpg

# Comprimir JPG
convert input.jpg -quality 85 output.jpg
```

## 🎯 Nombres Exactos Requeridos

### PROYECTOS (copiar exactamente):
```
infinity-towers.jpg
residencial-prime.jpg
luxury-residences.jpg
modern-living.jpg
penthouse-collection.jpg
green-valley.jpg
```

### TESTIMONIOS (copiar exactamente):
```
maria-gonzalez.jpg
carlos-rodriguez.jpg
jennifer-lopez.jpg
david-martinez.jpg
```

## ⚠️ Notas Importantes

1. **Nombres sensibles a mayúsculas**: `Infinity-Towers.jpg` ≠ `infinity-towers.jpg`
2. **Sin espacios**: No uses espacios en los nombres
3. **Extensión correcta**: `.jpg` o `.png` (no `.jpeg`)
4. **Permisos de uso**: Asegúrate de tener derecho a usar las imágenes
5. **Privacidad**: Para fotos de personas, obtén consentimiento previo

## 📝 Cambiar Nombres de Proyectos o Testimonios

Si quieres cambiar el nombre de un proyecto o persona:
1. Edita el nombre en el archivo del componente
2. Renombra el archivo de imagen
3. Asegúrate de que coincidan

Ejemplo:
```jsx
{
  name: 'Mi Nuevo Proyecto',  // ← Cambio aquí
  image: '/images/projects/mi-nuevo-proyecto.jpg',  // ← Y aquí
}
```

## 🆘 Troubleshooting

### Las imágenes no cargan:
1. Verifica que el nombre sea exacto (minúsculas, guiones)
2. Revisa que estén en la carpeta correcta
3. Comprueba que el formato sea `.jpg` o `.png`
4. Recarga la página del navegador (Ctrl + F5)

### Las imágenes se ven pixeladas:
1. Usa una resolución más alta
2. Incrementa la calidad del JPG
3. Usa PNG si necesitas texto o gráficos nítidos

### El archivo es muy pesado:
1. Reduce el tamaño con TinyPNG
2. Disminuye la resolución a 1920x1080 máximo
3. Usa JPG en lugar de PNG (generalmente más pequeño)

¡Listo! Ahora puedes agregar tus imágenes personalizadas al sitio. 🎉