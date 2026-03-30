'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Phone, Mail, MapPin, Instagram, Linkedin, Facebook } from 'lucide-react';

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const projects = [
  'Selecciona un proyecto',
  'Infinity Towers',
  'Residencial Prime',
  'Luxury Residences',
  'Modern Living',
  'Penthouse Collection',
  'Green Valley',
];

export default function Contacto() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    proyecto: 'Selecciona un proyecto',
    mensaje: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        proyecto: 'Selecciona un proyecto',
        mensaje: '',
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1000);
  };

  return (
    <section
      id="contacto"
      ref={ref}
      className="section-padding bg-[#0a0a0a] border-t border-[#8b8680]/20"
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
            Contáctanos
          </h2>
          <p className="text-[#f5f5f5]/60 text-lg max-w-2xl mx-auto">
            Nuestro equipo está listo para ayudarte a encontrar tu próximo hogar
          </p>
        </motion.div>

        {/* Contact Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeInUpVariants}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-serif text-3xl font-bold text-[#f5f5f5] mb-8">
                Información de Contacto
              </h3>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-4 group">
              <div className="w-12 h-12 bg-[#8b8680]/20 rounded-lg flex items-center justify-center group-hover:bg-[#8b8680]/40 transition-colors duration-300 flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#8b8680]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#f5f5f5] mb-1">Ubicación</h4>
                <p className="text-[#f5f5f5]/60">
                  Luis Rodriguez Velasco N°4717 OF N°2 <br />
                  Las Condes, Santiago, Chile<br />
                  Región Metropolitana
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4 group">
              <div className="w-12 h-12 bg-[#8b8680]/20 rounded-lg flex items-center justify-center group-hover:bg-[#8b8680]/40 transition-colors duration-300 flex-shrink-0">
                <Phone className="w-6 h-6 text-[#8b8680]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#f5f5f5] mb-1">Teléfono</h4>
                <p className="text-[#f5f5f5]/60">+56 2 2594 4000</p>
                <p className="text-[#f5f5f5]/60">+56 9 8765 4321</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4 group">
              <div className="w-12 h-12 bg-[#8b8680]/20 rounded-lg flex items-center justify-center group-hover:bg-[#8b8680]/40 transition-colors duration-300 flex-shrink-0">
                <Mail className="w-6 h-6 text-[#8b8680]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#f5f5f5] mb-1">Email</h4>
                <p className="text-[#f5f5f5]/60">ventas@townhouse.cl</p>
                <p className="text-[#f5f5f5]/60">info@townhouse.cl</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-8">
              <h4 className="font-semibold text-[#f5f5f5] mb-4">Síguenos</h4>
              <div className="flex items-center space-x-4">
                {[Instagram, Facebook, Linkedin].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-[#8b8680]/20 rounded-lg flex items-center justify-center hover:bg-[#8b8680] text-[#8b8680] hover:text-[#0a0a0a] transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeInUpVariants}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0a0a0a]/50 border border-[#8b8680]/30 p-8 rounded-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-[#f5f5f5] font-medium mb-2">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#8b8680]/30 text-[#f5f5f5] px-4 py-3 focus:outline-none focus:border-[#8b8680] transition-colors duration-300"
                  placeholder="Tu nombre"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[#f5f5f5] font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#8b8680]/30 text-[#f5f5f5] px-4 py-3 focus:outline-none focus:border-[#8b8680] transition-colors duration-300"
                  placeholder="tu@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[#f5f5f5] font-medium mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#8b8680]/30 text-[#f5f5f5] px-4 py-3 focus:outline-none focus:border-[#8b8680] transition-colors duration-300"
                  placeholder="+56 9 XXXX XXXX"
                />
              </div>

              {/* Project Dropdown */}
              <div>
                <label className="block text-[#f5f5f5] font-medium mb-2">
                  Proyecto de Interés
                </label>
                <select
                  name="proyecto"
                  value={formData.proyecto}
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-[#8b8680]/30 text-[#f5f5f5] px-4 py-3 focus:outline-none focus:border-[#8b8680] transition-colors duration-300"
                >
                  {projects.map((project, index) => (
                    <option key={index} value={project} className="bg-[#0a0a0a]">
                      {project}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[#f5f5f5] font-medium mb-2">
                  Mensaje
                </label>
                <textarea
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-[#1a1a1a] border border-[#8b8680]/30 text-[#f5f5f5] px-4 py-3 focus:outline-none focus:border-[#8b8680] transition-colors duration-300 resize-none"
                  placeholder="Cuéntanos más sobre ti..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center space-x-2 py-3 transition-all duration-300 font-medium ${
                  submitSuccess
                    ? 'bg-green-600 text-[#f5f5f5]'
                    : 'btn-primary-solid'
                }`}
              >
                <span>{isSubmitting ? 'Enviando...' : submitSuccess ? '✓ Enviado' : 'Enviar Mensaje'}</span>
                {!isSubmitting && !submitSuccess && <Send size={18} />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
