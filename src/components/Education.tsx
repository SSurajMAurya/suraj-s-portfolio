import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin, Star, Trophy, Code, Target } from 'lucide-react';

const Education: React.FC = () => {
  const education = [
    {
      degree: "B.Tech Computer Science",
      institution: "Greater Noida Institute of Technology",
      duration: "2021–2025",
      location: "Greater Noida, UP",
      cgpa: "7.5/10",
      description: "Specialized in Java development, Spring Boot, and full-stack web development. Completed projects with focus on backend systems and REST APIs.",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: "Class 12 (Science)",
      institution: "R.K. Mission School",
      duration: "2020–2021",
      location: "Ballia, UP",
      cgpa: "78%",
      description: "Completed higher secondary education with focus on Physics, Chemistry, and Mathematics.",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: "Class 10 (Science)",
      institution: "R.K. Mission School",
      duration: "2018–2019",
      location: "Ballia, UP",
      cgpa: "79%",
      description: "Completed secondary education with strong foundation in science and mathematics.",
      icon: <GraduationCap className="w-6 h-6" />
    }
  ];

  const certifications = [
    {
      title: "Spring Boot Masterclass",
      issuer: "LCWD (Learn Code With Durgesh)",
      year: "2024",
      description: "Built 50+ REST APIs with JWT/OAuth authentication. Comprehensive coverage of Spring Boot ecosystem including security, testing, and deployment.",
      icon: <Code className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "DSA GeeksForGeeks",
      issuer: "GeeksForGeeks",
      year: "2024",
      description: "Solved 50+ LeetCode problems. Strong foundation in Data Structures and Algorithms with focus on problem-solving techniques.",
      icon: <Target className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "National Gold Medalist",
      issuer: "Martial Arts Championship",
      year: "2018",
      description: "Achieved national recognition in martial arts, demonstrating exceptional discipline, focus, and dedication to excellence.",
      icon: <Trophy className="w-6 h-6" />,
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="education" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Education & Certifications</h2>
          <div className="section-accent"></div>
          <p className="section-subtitle">My academic journey and professional certifications that shape my expertise</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-primary-600" />
              Educational Background
            </h3>
            
            <div className="space-y-6">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="card p-6 relative"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-primary-600 dark:text-primary-400 mt-1">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {item.degree}
                      </h4>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                        {item.institution}
                      </p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {item.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {item.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4" />
                          {item.cgpa}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-primary-600" />
              Certifications & Achievements
            </h3>
            
            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="card p-6 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br opacity-10 rounded-full -translate-y-10 translate-x-10"></div>
                  
                  <div className="flex items-start gap-4 relative z-10">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${cert.color} flex items-center justify-center text-white`}>
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {cert.title}
                      </h4>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                        {cert.issuer}
                      </p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm mb-3">
                        {cert.year}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-dark-100 dark:to-dark-200 p-8 rounded-2xl border border-primary-100 dark:border-primary-900">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Continuous Learning Journey
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
              I believe in lifelong learning and constantly upgrading my skills. Currently pursuing advanced certifications 
              in cloud computing and microservices architecture to stay ahead in the ever-evolving tech landscape.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['AWS Certified Developer', 'Kubernetes Administrator', 'Spring Security Expert', 'Database Design Specialist'].map((goal, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white dark:bg-dark-100 text-primary-600 dark:text-primary-400 rounded-full text-sm font-medium border border-primary-200 dark:border-primary-800"
                >
                  {goal}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
