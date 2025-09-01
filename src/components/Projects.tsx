import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Database, Shield, Zap, Clock, Users, Code } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Hospital Appointment System",
      description: "A comprehensive healthcare management system with appointment booking, patient management, and doctor scheduling capabilities.",
      image: "/appointment.jpg",
      technologies: ["Spring Boot", "Hibernate", "React.js", "MySQL", "JWT", "Tailwind CSS"],
      achievements: [
        "Built RESTful APIs with Spring Boot and Hibernate, reducing booking latency by 40%",
        "Implemented secure JWT authentication with role-based access control (RBAC)",
        "Designed responsive UI with React.js, Tailwind CSS, and Redux",
        "Optimized MySQL database schema with indexing"
      ],
      features: [
        { icon: <Users className="w-5 h-5" />, text: "Role-based access control" },
        { icon: <Database className="w-5 h-5" />, text: "Optimized database schema" },
        { icon: <Zap className="w-5 h-5" />, text: "40% performance improvement" },
        { icon: <Shield className="w-5 h-5" />, text: "JWT authentication" }
      ],
      github: "https://github.com/SSurajMAurya/Hospital-Appointment-Booking-System",
      live: "https://github.com/SSurajMAurya/Hospital-Appointment-Booking-System",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Expense Tracker",
      description: "A full-stack personal finance management application with budget tracking, expense categorization, and financial insights.",
      image: "/expense.jpg",
      technologies: ["Spring Boot", "React.js", "PostgreSQL", "OAuth 2.0", "Spring Scheduler", "JUnit"],
      achievements: [
        "Developed full-stack application with Spring Boot REST APIs and React.js dashboard",
        "Implemented scheduled budget alerts using Spring Scheduler and email notifications",
        "Improved system performance by 50% through database indexing and optimized JOIN operations",
        "Achieved 95% code coverage with JUnit and Mockito",
        "Integrated OAuth 2.0 for secure third-party logins"
      ],
      features: [
        { icon: <Clock className="w-5 h-5" />, text: "Scheduled notifications" },
        { icon: <Database className="w-5 h-5" />, text: "50% performance boost" },
        { icon: <Code className="w-5 h-5" />, text: "95% test coverage" },
        { icon: <Shield className="w-5 h-5" />, text: "OAuth 2.0 integration" }
      ],
      github: "https://github.com/SSurajMAurya/Hospital-Appointment-Booking-System",
      live: "https://github.com/SSurajMAurya/Hospital-Appointment-Booking-System",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const getGeneratedImageUrl = (title: string) => {
    const cleaned = title.replace(/[^a-z0-9 ]/gi, ' ').trim().replace(/\s+/g, ',');
    return `https://source.unsplash.com/800x600/?${encodeURIComponent(cleaned)}`;
  };

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-dark-200">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-accent"></div>
          <p className="section-subtitle">Showcasing my best work with detailed achievements and technical implementations</p>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="card overflow-hidden"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Project Image */}
                <div className="relative h-64 lg:h-full bg-gray-100 dark:bg-gray-800">
                  <img
                    src={project.image ? `${process.env.PUBLIC_URL}${project.image}` : getGeneratedImageUrl(project.title)}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      const generated = getGeneratedImageUrl(project.title);
                      if (target && target.src !== generated) {
                        target.src = generated;
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white drop-shadow">{project.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.technologies.slice(0,3).map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 text-xs rounded-full bg-white/80 text-gray-800 backdrop-blur">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wide">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wide">
                      Key Features
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {project.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="text-primary-600 dark:text-primary-400">
                            {feature.icon}
                          </span>
                          {feature.text}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wide">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {project.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="text-primary-600 dark:text-primary-400 mt-1">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                    <a
                      href={project.live}
                      className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-dark-100 dark:to-dark-200 p-8 rounded-2xl border border-primary-100 dark:border-primary-900">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              More Projects Coming Soon
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
              I'm constantly working on new projects and improving my skills. 
              Check back regularly for updates or get in touch to discuss potential collaborations.
            </p>
            <a href="#contact" className="btn-primary">
              Let's Work Together
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
