# 🏢 Townhouse Inmobiliaria - Landing Page

Una landing page de lujo para Townhouse, una desarrolladora inmobiliaria premium. Construida con **Next.js**, **React**, **Tailwind CSS** y **Framer Motion**.

## ✨ Características

- **Hero Section**: Video de fondo con overlay oscuro, H1 elegante en serif y CTA potente
- **Navegación Inteligente**: Navbar transparente que se solidifica al hacer scroll
- **Sección de Métricas**: Grid con 4 estadísticas clave con iconos de Lucide React
- **Showcase de Proyectos**: Grid responsive de 6 proyectos con badges de estado
- **Testimonios**: Bento-grid con testimonios de clientes
- **Formulario de Contacto**: Diseño limpio en dos columnas con validación
- **Diseño Responsivo**: Mobile-first, optimizado para todos los dispositivos
- **Animaciones Suaves**: Framer Motion con Intersection Observer para rendimiento
- **Estilo Corporativo Minimalista**: Paleta de colores: Negro profundo, blanco roto, dorado apagado

## 🛠️ Tecnologías

- **Framework**: [Next.js](https://nextjs.org/) 14+ (App Router)
- **Librería de UI**: [React](https://react.dev/) 18+
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/) 3+
- **Animaciones**: [Framer Motion](https://www.framer.com/motion/)
- **Iconos**: [Lucide React](https://lucide.dev/)
- **Linting**: ESLint

## 📋 Requisitos Previos

- Node.js 16.0.0 o superior
- npm 7.0.0 o superior

## 🚀 Instalación

1. **Clonar o descargar el repositorio**
   ```bash
   cd "TOWNHOUSE INMOBILIARIA"
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno** (opcional)
   ```bash
   cp .env.example .env.local
   ```

## 💻 Comandos de Desarrollo

### Iniciar servidor de desarrollo
```bash
npm run dev
```
La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

### Crear build de producción
```bash
npm run build
```

### Iniciar servidor de producción
```bash
npm start
```

### Ejecutar linting
```bash
npm run lint
```

## 📁 Estructura del Proyecto

```
TOWNHOUSE INMOBILIARIA/
├── app/
│   ├── layout.jsx              # Layout raíz con metadatos
│   ├── page.jsx                # Página principal
│   └── globals.css             # Estilos globales y utilidades
├── components/
│   ├── Navbar.jsx              # Barra de navegación con scroll effect
│   ├── Hero.jsx                # Sección hero con video de fondo
│   ├── Metrics.jsx             # Grid de estadísticas
│   ├── Desarrollos.jsx         # Showcase de proyectos
│   ├── Testimonios.jsx         # Sección de testimonios (bento-grid)
│   ├── Contacto.jsx            # Formulario de contacto
│   └── Footer.jsx              # Pie de página
├── public/                     # Archivos estáticos
├── .github/
│   └── copilot-instructions.md # Instrucciones del proyecto
├── package.json                # Dependencias y scripts
├── tailwind.config.js          # Configuración de Tailwind
├── postcss.config.js           # Configuración de PostCSS
├── next.config.js              # Configuración de Next.js
├── .eslintrc.json              # Configuración de ESLint
└── .gitignore                  # Archivos ignorados por git
```

## 🎨 Paleta de Colores

- **Primary Black**: `#0a0a0a` (fondo principal)
- **Off White**: `#f5f5f5` (texto principal)
- **Accent Gold/Cement**: `#8b8680` (acentos)
- **Secondary Cement**: `#a89f9a` (acentos secundarios)

## 🔤 Tipografía

- **Headings**: Playfair Display (serif - elegante)
- **Body**: Inter (sans-serif - limpio)

## 📱 Responsividad

- **Móvil**: 320px - 768px
- **Tablet**: 769px - 1024px
- **Desktop**: 1025px+

## 🎬 Secciones Principales

### 1. Navbar
- Logo + nombre de marca
- Menú de navegación (Ventas, Desarrollos, Construcción, Contacto)
- Efecto de scroll: transparent → solid background
- Menú mobile responsivo

### 2. Hero Section
- Video de fondo con overlay oscuro
- H1 impactante: "Tu hogar, diseñado para trascender"
- Subtítulo descriptivo
- Botón CTA "Ver Desarrollos"
- Indicador de scroll animado

### 3. Métricas
- 4 estadísticas clave con iconos
- Diseño de grid responsivo
- Hover effects suaves

### 4. Desarrollos
- Grid de 6 proyectos (responsivo)
- Imágenes de alta calidad
- Badges de estado (Preventa, Entrega Inmediata, Construcción)
- Rango de precios
- Ubicaciones

### 5. Testimonios
- Bento-grid layout
- Fotos de interiores modernos
- Testimonios de clientes
- Diseño mixto (algunas cards con imagen destacada)

### 6. Contacto
- Dos columnas: Información + Formulario
- Datos de contacto (dirección, teléfono, email)
- Links a redes sociales
- Formulario con validación
- Dropdown de proyectos

### 7. Footer
- Links rápidos
- Información legal
- Redes sociales
- Copyright

## ✉️ Contacto del Formulario

El formulario incluye campos para:
- Nombre completo
- Email
- Teléfono
- Proyecto de interés (dropdown)
- Mensaje

**Nota**: Actualmente simula el envío. Para integración real, conecta con tu backend o servicio de email (ej: SendGrid, Mailgun, etc.).

## 📸 Imágenes y Videos

### Video del Hero
- **Ubicación**: `public/videos/`
- **Archivo**: `hero-video.mp4` (MP4, Full HD, sin audio)
- **Formato**: MP4 H.264
- **Tamaño máximo**: 50MB
- Ver `public/videos/COMO_AGREGAR_VIDEO.md`

### Imágenes de Proyectos (6 imágenes)
- **Ubicación**: `public/images/projects/`
- **Archivos requeridos**:
  - `infinity-towers.jpg`
  - `residencial-prime.jpg`
  - `luxury-residences.jpg`
  - `modern-living.jpg`
  - `penthouse-collection.jpg`
  - `green-valley.jpg`
- **Recomendaciones**: 800x600 mín, JPG/PNG, <500KB

### Imágenes de Testimonios (4 imágenes)
- **Ubicación**: `public/images/testimonials/`
- **Archivos requeridos**:
  - `maria-gonzalez.jpg`
  - `carlos-rodriguez.jpg`
  - `jennifer-lopez.jpg`
  - `david-martinez.jpg`
- **Recomendaciones**: 400x400 (cuadrado), JPG/PNG, <200KB

**📋 Ver `public/COMO_AGREGAR_IMAGENES.md` para guía completa**

**⚠️ Reemplaza los placeholders con tus imágenes antes de producción**

## 🚀 Deployment

Esta aplicación está lista para deployarse en:

- [Vercel](https://vercel.com) (recomendado para Next.js)
- [Netlify](https://netlify.com)
- [AWS](https://aws.amazon.com)
- Cualquier servidor Node.js

### Deploy en Vercel
```bash
npm install -g vercel
vercel
```

## 📚 Recursos Útiles

- [Documentación Next.js](https://nextjs.org/docs)
- [Documentación Tailwind CSS](https://tailwindcss.com/docs)
- [Documentación Framer Motion](https://www.framer.com/motion/)
- [Documentación Lucide React](https://lucide.dev/)

## 📝 Licencia

Este proyecto es propiedad de Townhouse Inmobiliaria. Todos los derechos reservados.

## 👨‍💻 Desarrollo Futuro

- [ ] Integración con backend para formulario de contacto
- [ ] Sistema de filtrado de proyectos
- [ ] Carrito de cotización
- [ ] Chat en vivo
- [ ] Galería de fotos 3D
- [ ] Calculadora de hipoteca
- [ ] Blog de noticias
- [ ] Sistema de inicio de sesión

## 🐛 Reporte de Bugs

Si encuentras un bug, por favor abre un issue o contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ para Townhouse Inmobiliaria**
