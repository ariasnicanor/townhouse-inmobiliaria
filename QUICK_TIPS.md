# 📋 Quick Tips y Próximos Pasos

## Antes de Começar: Instala Node.js

⚠️ **IMPORTANTE**: Ve a [SETUP_NODEJS.md](./SETUP_NODEJS.md) para instalar Node.js primero.

Una vez instalado:
```powershell
npm install
npm run dev
```

## Personalizaciones Fáciles

### 1. Cambiar Logo
En `components/Navbar.jsx`, línea 30:
```jsx
<div className="w-8 h-8 bg-[#8b8680] rounded-md flex items-center justify-center">
  <span className="text-[#0a0a0a] font-bold text-sm">YOUR_INITIALS</span>
</div>
```

### 2. Cambiar Colores
En `tailwind.config.js`:
```js
colors: {
  primary: '#0a0a0a',      // Negro profundo
  accent: '#8b8680',        // Cambiar aquí
  light: '#f5f5f5',
  cement: '#a89f9a',
}
```

### 3. Editar Textos
- **Hero**: `components/Hero.jsx` línea 40
- **Métricas**: `components/Metrics.jsx` línea 17 (array `metrics`)
- **Proyectos**: `components/Desarrollos.jsx` línea 9 (array `projects`)
- **Testimonios**: `components/Testimonios.jsx` línea 9 (array `testimonios`)
- **Contacto**: `components/Contacto.jsx` línea 21 (array `projects`)

### 4. Cambiar URLs de Video/Imágenes
En `components/Hero.jsx`, línea 23-30, cambia la URL de Pexels por tu video.
En `components/Desarrollos.jsx` y `Testimonios.jsx`, reemplaza URLs de Unsplash con tus imágenes.

### 5. Cambiar Información de Contacto
En `components/Contacto.jsx`, actualiza:
- Dirección (línea 39)
- Teléfono (línea 50)
- Email (línea 61)

## Integración del Formulario de Contacto

Actualmente, el formulario simula el envío. Para hacerlo real:

### Opción 1: EmailJS (Más Fácil, Sin Backend)
```bash
npm install @emailjs/browser
```

Luego en `components/Contacto.jsx`:
```jsx
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  await emailjs.send('service_id', 'template_id', formData, 'public_key');
  // Resto del código...
};
```

### Opción 2: API Route con Node Mailer
Crear `app/api/contact/route.js` para manejar emails del servidor.

### Opción 3: Servicios (SendGrid, Mailgun, etc.)
Configura variables de entorno en `.env.local`

## Agregar Más Secciones

### Template de Nueva Sección:
```jsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function NewSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section ref={ref} className="section-padding bg-[#0a0a0a]">
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={fadeInUpVariants}
        transition={{ duration: 0.6 }}
      >
        {/* Contenido aquí */}
      </motion.div>
    </section>
  );
}
```

Luego agrega en `app/page.jsx`:
```jsx
import NewSection from '@/components/NewSection';

export default function Home() {
  return (
    <main>
      {/* ... componentes existentes ... */}
      <NewSection />
    </main>
  );
}
```

## Optimizaciones de Rendimiento

### 1. Lazy Loading de Videos
Ya implementado, pero si necesitas más control, usa la etiqueta `<video>` con `loading="lazy"`

### 2. Image Optimization
Reemplaza `<img>` con `<Image>` de Next.js:
```jsx
import Image from 'next/image';

<Image 
  src="/path/to/image.jpg" 
  alt="Description"
  width={800}
  height={600}
/>
```

### 3. Dynamic Imports para Componentes Pesados
Si algún componente es muy pesado:
```jsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/Heavy'), {
  loading: () => <p>Cargando...</p>,
});
```

## SEO Mejoras

En `app/layout.jsx`, actualiza metadata:
```jsx
export const metadata = {
  title: 'Tu título personalizado',
  description: 'Tu descripción personalizada',
  keywords: 'palabras, clave, personalizadas',
};
```

## Deploy en Vercel

1. Push a GitHub: `git init && git add . && git commit -m "Initial commit"`
2. Crea repo en GitHub y push
3. Ve a vercel.com y conecta tu repo
4. Vercel detectará automáticamente que es un proyecto Next.js
5. Deploy automático al hacer push a main

## Troubleshooting

| Problema | Solución |
|----------|----------|
| "Module not found" | Ejecuta `npm install` |
| Video no carga | Verifica URL en Hero.jsx |
| Tailwind no aplica | Reinicia servidor con `npm run dev` |
| Scroll lento | Reduce número de animaciones o usa `will-change` |
| Formulario no funciona | Implementa EmailJS o API route |

## Archivos Importantes para Editar

1. `app/page.jsx` - Agregar/remover secciones
2. `components/*.jsx` - Editar contenido de cada sección
3. `tailwind.config.js` - Cambiar colores/fuentes
4. `app/globals.css` - Estilos globales
5. `package.json` - Agregar dependencias

## Recursos Útiles

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

---

**¡Tu landing page está lista para personalizar y lanzar! 🚀**
