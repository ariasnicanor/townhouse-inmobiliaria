'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [videoError, setVideoError] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleVideoError = () => {
    setVideoError(true);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect fill='%230a0a0a' width='1920' height='1080'/%3E%3Ctext fill='%238b8680' font-size='48' x='960' y='540' text-anchor='middle'%3ELoading Video...%3C/text%3E%3C/svg%3E"
          onError={handleVideoError}
        >
          {/* Try local video first */}
          <source
            src="/videos/hero-video.mp4"
            type="video/mp4"
          />
          {/* Fallback to remote video if local doesn't exist */}
          {!videoError && (
            <source
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              type="video/mp4"
            />
          )}
          {/* Fallback content if both videos fail */}
          {videoError && (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] flex items-center justify-center">
              <div className="text-[#8b8680] text-center">
                <div className="w-16 h-16 mx-auto mb-4 opacity-50">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <p>Video Background</p>
              </div>
            </div>
          )}
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center max-w-4xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#f5f5f5] mb-6 leading-tight">
            Tu hogar,<br className="hidden md:block" /> diseñado para<br className="hidden md:block" /> trascender
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-[#f5f5f5]/80 text-lg md:text-xl mb-8 font-light"
          >
            Más de 15 años creando espacios de lujo en las mejores ubicaciones de Santiago
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <button
              onClick={() => scrollToSection('desarrollos')}
              className="btn-primary text-base md:text-lg"
            >
              Ver Desarrollos
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-[#f5f5f5]/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
