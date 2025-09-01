import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Wrench, Shield, Zap } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 95, color: "bg-blue-500" },
        { name: "C", level: 85, color: "bg-green-500" },
        { name: "JavaScript (React.js)", level: 80, color: "bg-yellow-500" },
        { name: "HTML5/CSS3", level: 85, color: "bg-purple-500" }
      ]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Frameworks & Libraries",
      skills: [
        { name: "Spring Boot", level: 90, color: "bg-green-600" },
        { name: "Hibernate", level: 85, color: "bg-blue-600" },
        { name: "JPA", level: 80, color: "bg-indigo-600" },
        { name: "Tailwind CSS", level: 75, color: "bg-cyan-500" }
      ]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Development Tools",
      skills: [
        { name: "Postman", level: 90, color: "bg-orange-500" },
        { name: "Git", level: 85, color: "bg-red-500" },
        { name: "RESTful APIs", level: 90, color: "bg-blue-500" },
        { name: "OAuth 2.0", level: 80, color: "bg-green-500" }
      ]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security & Testing",
      skills: [
        { name: "JWT", level: 85, color: "bg-purple-600" },
        { name: "JUnit", level: 90, color: "bg-green-600" },
        { name: "Mockito", level: 85, color: "bg-blue-600" },
        { name: "Test Coverage", level: 95, color: "bg-emerald-600" }
      ]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Databases",
      skills: [
        { name: "MySQL", level: 90, color: "bg-blue-600" },
        { name: "PostgreSQL", level: 80, color: "bg-indigo-600" },
        { name: "Database Design", level: 85, color: "bg-green-600" },
        { name: "Indexing", level: 80, color: "bg-purple-600" }
      ]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance & Optimization",
      skills: [
        { name: "Database Optimization", level: 85, color: "bg-yellow-600" },
        { name: "Caching", level: 75, color: "bg-red-600" },
        { name: "API Performance", level: 90, color: "bg-green-600" },
        { name: "System Architecture", level: 80, color: "bg-blue-600" }
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-accent"></div>
          <p className="section-subtitle">A comprehensive overview of my technical expertise and proficiency levels</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.05 }}
              className="card p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="text-primary-600 dark:text-primary-400 mb-4">
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: skillIndex * 0.03 }}
                        className={`h-2 rounded-full ${skill.color} transition-all duration-300`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-dark-100 dark:to-dark-200 p-8 rounded-2xl border border-primary-100 dark:border-primary-900">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Always Learning
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
              I'm constantly expanding my skill set and staying updated with the latest technologies. 
              Currently exploring cloud platforms, microservices architecture, and advanced Spring Boot features.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Docker', 'Kubernetes', 'AWS', 'Microservices', 'GraphQL', 'Redis'].map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white dark:bg-dark-100 text-primary-600 dark:text-primary-400 rounded-full text-sm font-medium border border-primary-200 dark:border-primary-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
