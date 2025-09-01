import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Shield, Zap, Download, CheckCircle2, Briefcase, Rocket } from 'lucide-react';

const About: React.FC = () => {
  const achievements = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "10K+ Transactions",
      description: "Developed academic projects with high transaction capacity"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "40% Performance Gain",
      description: "Achieved significant performance improvements in projects"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "95%+ Test Coverage",
      description: "Implemented comprehensive testing with JUnit/Mockito"
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "National Gold Medalist",
      description: "Martial Arts champion demonstrating discipline and focus"
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">About Me</h2>
          <div className="section-accent"></div>
        </motion.div>

        {/* Professional two-column layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="card p-6">
              <div className="flex items-center gap-4 mb-6">
                <img src="/profile.jpg" alt="Suraj Maurya" className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">Suraj Maurya</h3>
                  <p className="text-gray-600 dark:text-gray-400">Full Stack Java Developer</p>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-primary-400" /> Java · Spring Boot · REST APIs</li>
                <li className="flex items-center gap-2"><Rocket className="w-4 h-4 text-primary-400" /> React.js · Tailwind CSS</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary-400" /> JWT Auth · JUnit/Mockito</li>
              </ul>
              <a href="/resume.pdf" download className="btn-primary mt-6 w-full inline-flex justify-center items-center gap-2"><Download className="w-4 h-4" /> Download Resume</a>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {achievements.map((a, i) => (
                <div key={i} className="card p-4 text-center">
                  <div className="mx-auto mb-2 text-primary-400">{a.icon}</div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{a.title}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Summary and highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <h3 className="heading-lg mb-4">Backend-focused, product-minded</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I'm a <span className="font-semibold text-primary-600 dark:text-primary-400">B.Tech CSE 2025</span> student specializing in <span className="font-semibold">Java & Spring Boot</span>.
              I build robust APIs, secure services, and responsive UIs that feel fast and reliable.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
              I've delivered projects handling <span className="font-semibold">10K+ transactions</span> with
              <span className="font-semibold text-green-600 dark:text-green-400"> 40% performance improvements</span>, solid test coverage, and clean architecture.
            </p>

            {/* Metric stats */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Transactions', value: '10K+' },
                { label: 'Performance Gain', value: '40%' },
                { label: 'Test Coverage', value: '95%+' },
              ].map((m, idx) => (
                <div key={idx} className="card p-4 text-center">
                  <div className="text-2xl font-heading font-bold text-gray-900 dark:text-white">{m.value}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Core expertise bullets */}
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {[
                'REST APIs with JWT authentication',
                'Database design, indexing and performance',
                'Testing culture: JUnit & Mockito (95%+ coverage)',
                'Modern frontends with React.js and Tailwind',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-500 dark:text-primary-400 mt-0.5" />
                  <p className="text-gray-700 dark:text-gray-300">{item}</p>
                </div>
              ))}
            </div>

            <div className="card p-6">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">What drives me</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Clean, maintainable systems that solve real problems. A martial arts background reinforces
                discipline, focus, and continuous improvement—values I bring to every project.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
