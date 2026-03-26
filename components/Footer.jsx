'use client';

import { motion } from 'framer-motion';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#8b8680]/20 py-12 md:py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeInUpVariants}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-[#8b8680] rounded-md flex items-center justify-center">
                <span className="text-[#0a0a0a] font-bold text-sm">TH</span>
              </div>
              <span className="font-serif text-lg font-semibold text-[#f5f5f5]">
                Townhouse
              </span>
            </div>
            <p className="text-[#f5f5f5]/60 text-sm">
              Más de 15 años creando espacios de lujo para familias que merecen lo mejor.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[#f5f5f5] mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {['Inicio', 'Desarrollos', 'Proyectos', 'Contacto'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[#f5f5f5]/60 hover:text-[#8b8680] transition-colors duration-300 text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-[#f5f5f5] mb-4">Servicios</h4>
            <ul className="space-y-2">
              {['Asesoramiento', 'Financiamiento', 'Post-venta', 'Inversión'].map(
                (service) => (
                  <li key={service}>
                    <a
                      href="#"
                      className="text-[#f5f5f5]/60 hover:text-[#8b8680] transition-colors duration-300 text-sm"
                    >
                      {service}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-[#f5f5f5] mb-4">Legal</h4>
            <ul className="space-y-2">
              {['Privacidad', 'Términos', 'Cookies', 'Contacta'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[#f5f5f5]/60 hover:text-[#8b8680] transition-colors duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-[#8b8680]/20 my-8"></div>

        {/* Bottom Footer */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeInUpVariants}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between"
        >
          {/* Copyright */}
          <p className="text-[#f5f5f5]/60 text-sm mb-4 md:mb-0">
            © {currentYear} Townhouse Inmobiliaria. Todos los derechos reservados.
          </p>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {[
              { Icon: Instagram, href: '#' },
              { Icon: Facebook, href: '#' },
              { Icon: Linkedin, href: '#' },
              { Icon: Twitter, href: '#' },
            ].map(({ Icon, href }, index) => (
              <a
                key={index}
                href={href}
                className="w-10 h-10 bg-[#8b8680]/20 rounded-lg flex items-center justify-center text-[#8b8680] hover:bg-[#8b8680] hover:text-[#0a0a0a] transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
