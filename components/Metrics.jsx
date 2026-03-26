'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Building2,
  Award,
  TrendingUp,
  MapPin,
} from 'lucide-react';

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const metrics = [
  {
    icon: Award,
    number: '15+',
    label: 'Años de Trayectoria',
    description: 'Experiencia en desarrollos premium',
  },
  {
    icon: Building2,
    number: '500+',
    label: 'Unidades Entregadas',
    description: 'Proyectos completados exitosamente',
  },
  {
    icon: TrendingUp,
    number: '10',
    label: 'Proyectos en Curso',
    description: 'Construcción y pre-venta activa',
  },
  {
    icon: MapPin,
    number: '7',
    label: 'Ubicaciones Prime',
    description: 'En las mejores zonas de Santiago',
  },
];

export default function Metrics() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="metricas"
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
            Datos & Construcción
          </h2>
          <p className="text-[#f5f5f5]/60 text-lg max-w-2xl mx-auto">
            Números que respaldan nuestro compromiso con la excelencia
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={fadeInUpVariants}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 border border-[#8b8680]/30 bg-[#0a0a0a]/50 backdrop-blur-md hover:border-[#8b8680] transition-all duration-300 group"
              >
                <div className="mb-6">
                  <Icon className="w-12 h-12 text-[#8b8680] group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-serif text-4xl font-bold text-[#8b8680] mb-2">
                  {metric.number}
                </h3>
                <p className="text-[#f5f5f5] font-semibold text-lg mb-2">
                  {metric.label}
                </p>
                <p className="text-[#f5f5f5]/60 text-sm">
                  {metric.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
