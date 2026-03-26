'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote } from 'lucide-react';

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// Component for images with fallback
function ImageWithFallback({ src, alt, className, fallbackText = "Image" }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`${className} bg-[#1a1a1a] flex items-center justify-center`}>
        <div className="text-[#8b8680] text-center">
          <div className="w-8 h-8 mx-auto mb-1 opacity-50">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <p className="text-xs">{fallbackText}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}

const testimonios = [
  {
    id: 1,
    quote: 'Un espacio que refleja nuestro estilo de vida. Townhouse no solo vende casas, vende experiencias.',
    author: 'María González',
    role: 'Residente - Infinity Towers',
    image: '/images/testimonials/maria-gonzalez.jpg',
  },
  {
    id: 2,
    quote: 'La atención al detalle en cada proyecto es excepcional. Superaron todas nuestras expectativas.',
    author: 'Carlos Rodríguez',
    role: 'Residente - Luxury Residences',
    image: '/images/testimonials/carlos-rodriguez.jpg',
  },
  {
    id: 3,
    quote: 'Invertir con Townhouse fue la mejor decisión. El valor ha crecido exponencialmente.',
    author: 'Jennifer López',
    role: 'Inversionista',
    image: '/images/testimonials/jennifer-lopez.jpg',
  },
  {
    id: 4,
    quote: 'Ubicación, diseño y calidad de construcción. Townhouse lo tiene todo.',
    author: 'David Martínez',
    role: 'Residente - Modern Living',
    image: '/images/testimonials/david-martinez.jpg',
  },
];

export default function Testimonios() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="testimonios"
      ref={ref}
      className="section-padding bg-[#0a0a0a] border-t border-[#8b8680]/20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Quote */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeInUpVariants}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <Quote className="w-12 h-12 text-[#8b8680] mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 max-w-3xl mx-auto">
            Más que metros cuadrados,<br />
            creamos historias
          </h2>
          <p className="text-[#f5f5f5]/60 text-lg">
            Conoce las experiencias de quienes ya hacen parte de la comunidad Townhouse
          </p>
        </motion.div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-max">
          {testimonios.map((item, index) => (
            <motion.div
              key={item.id}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeInUpVariants}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`p-8 bg-[#0a0a0a]/50 border border-[#8b8680]/30 hover:border-[#8b8680] transition-all duration-300 flex flex-col ${
                index % 4 === 1 ? 'md:col-span-2 md:row-span-2' : ''
              } ${index % 4 === 1 ? 'lg:col-span-2 lg:row-span-1' : ''}`}
            >
              {index % 4 === 1 && (
                <div className="mb-6 rounded-lg overflow-hidden h-48 md:h-64">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.author}
                    className="w-full h-full object-cover"
                    fallbackText={item.author}
                  />
                </div>
              )}
              <div className="mb-4 text-[#8b8680]">
                <Quote size={28} />
              </div>
              <p className="text-[#f5f5f5] mb-6 flex-grow text-sm md:text-base leading-relaxed">
                "{item.quote}"
              </p>
              <div className="flex items-center space-x-4">
                {index % 4 !== 1 && (
                  <ImageWithFallback
                    src={item.image}
                    alt={item.author}
                    className="w-12 h-12 rounded-full object-cover"
                    fallbackText={item.author}
                  />
                )}
                <div>
                  <p className="font-semibold text-[#f5f5f5] text-sm">
                    {item.author}
                  </p>
                  <p className="text-[#f5f5f5]/60 text-xs">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
