'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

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
          <div className="w-12 h-12 mx-auto mb-2 opacity-50">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
            </svg>
          </div>
          <p className="text-sm">{fallbackText}</p>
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

const projects = [
  {
    id: 1,
    name: 'Infinity Towers',
    location: 'Las Condes, Santiago',
    status: 'Entrega Inmediata',
    image: '/images/projects/infinity-towers.jpg',
    price: '$5.2M - $8.5M',
  },
  {
    id: 2,
    name: 'Residencial Prime',
    location: 'Vitacura, Santiago',
    status: 'Preventa',
    image: '/images/projects/residencial-prime.jpg',
    price: '$3.8M - $6.2M',
  },
  {
    id: 3,
    name: 'Luxury Residences',
    location: 'Providencia, Santiago',
    status: 'Entrega Inmediata',
    image: '/images/projects/luxury-residences.jpg',
    price: '$4.5M - $7.1M',
  },
  {
    id: 4,
    name: 'Modern Living',
    location: 'Santiago Centro, Santiago',
    status: 'Preventa',
    image: '/images/projects/modern-living.jpg',
    price: '$2.9M - $4.8M',
  },
  {
    id: 5,
    name: 'Penthouse Collection',
    location: 'El Bosque, Santiago',
    status: 'Construcción',
    image: '/images/projects/penthouse-collection.jpg',
    price: '$6.5M - $12M',
  },
  {
    id: 6,
    name: 'Green Valley',
    location: 'Chicureo, Santiago',
    status: 'Preventa',
    image: '/images/projects/green-valley.jpg',
    price: '$1.8M - $3.5M',
  },
];

export default function Desarrollos() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Entrega Inmediata':
        return 'bg-green-900/30 text-green-400 border-green-500/50';
      case 'Preventa':
        return 'bg-blue-900/30 text-blue-400 border-blue-500/50';
      case 'Construcción':
        return 'bg-yellow-900/30 text-yellow-400 border-yellow-500/50';
      default:
        return 'bg-[#8b8680]/30 text-[#8b8680] border-[#8b8680]/50';
    }
  };

  return (
    <section
      id="desarrollos"
      ref={ref}
      className="section-padding bg-[#0a0a0a]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeInUpVariants}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-[#f5f5f5] mb-4">
            Nuestros Desarrollos
          </h2>
          <p className="text-[#f5f5f5]/60 text-lg max-w-2xl mx-auto">
            Proyectos premium en las ubicaciones más exclusivas de Santiago
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeInUpVariants}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group overflow-hidden bg-[#0a0a0a] border border-[#8b8680]/30 hover:border-[#8b8680] transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-[#1a1a1a]">
                <ImageWithFallback
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  fallbackText={project.name}
                />
                {/* Status Badge */}
                <div
                  className={`absolute top-4 right-4 px-3 py-1 border rounded-full text-xs font-semibold ${getStatusColor(
                    project.status
                  )}`}
                >
                  {project.status}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-[#f5f5f5] mb-2">
                  {project.name}
                </h3>
                <p className="text-[#f5f5f5]/60 text-sm mb-4 flex items-center">
                  📍 {project.location}
                </p>
                <div className="mb-4 pb-4 border-b border-[#8b8680]/20">
                  <p className="text-[#8b8680] font-semibold">{project.price}</p>
                </div>
                <button className="w-full flex items-center justify-center space-x-2 text-[#8b8680] hover:text-[#f5f5f5] transition-colors duration-300 font-medium">
                  <span>Más información</span>
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
