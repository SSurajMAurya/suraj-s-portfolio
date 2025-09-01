import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="section-padding min-h-[92vh] flex items-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-dark-300 dark:via-dark-200 dark:to-dark-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          {/* Left: Intro */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-sm uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="heading-xl text-gray-900 dark:text-white mb-4"
            >
              Suraj Maurya
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="heading-lg text-gray-700 dark:text-gray-300 mb-5"
            >
              Full Stack Java Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl md:max-w-none md:pr-6 mb-8"
            >
              B.Tech CSE 2025 · Java · Spring Boot · REST APIs · React.js · MySQL
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 md:justify-start justify-center"
            >
              <a href="#projects" className="btn-primary inline-flex items-center gap-2">
                View My Work
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="/resume.pdf" download className="btn-secondary inline-flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </motion.div>
          </div>

          {/* Right: Visual/Avatar */}
          <div className="order-1 md:order-2 relative">
            <div className="relative mx-auto h-64 w-64 md:h-80 md:w-80">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-tr from-primary-600 via-secondary-500 to-accent-500 opacity-20 blur-2xl"></div>
              <div className="absolute -inset-2 rounded-[32px] bg-gradient-to-br from-primary-200 to-secondary-200 dark:from-dark-200 dark:to-dark-100"></div>
              <div className="relative h-full w-full rounded-[24px] bg-white dark:bg-dark-200 shadow-xl border border-gray-100 dark:border-gray-700 flex items-center justify-center overflow-hidden">
                <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-primary-200/60 dark:bg-primary-600/20"></div>
                <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-secondary-200/60 dark:bg-secondary-600/20"></div>
                <div className="absolute top-8 right-8 h-4 w-4 rounded-full bg-accent-500"></div>
                <div className="absolute bottom-8 left-8 h-3 w-3 rounded-full bg-primary-500"></div>
                <img src="/profile.jpg" alt="Suraj Maurya" className="h-full w-full object-cover object-[50%_20%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
