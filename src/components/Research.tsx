import { Microscope, Heart, Eye, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

export const Research = () => {
  const researchAreas = [
    {
      icon: Heart,
      title: 'Cancer Detection',
      description: 'Advanced AI algorithms for early cancer detection using medical imaging and biomarkers.',
      applications: ['Radiology Analysis', 'Pathology Screening', 'Early Warning Systems', 'Treatment Planning'],
      status: 'In Progress',
      impact: 'High'
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      description: 'Cutting-edge computer vision research for medical and industrial applications.',
      applications: ['Medical Imaging', 'Quality Control', 'Autonomous Systems', 'Pattern Recognition'],
      status: 'Active Research',
      impact: 'Medium'
    },
    {
      icon: Brain,
      title: 'Neural Networks',
      description: 'Deep learning research focused on improving diagnostic accuracy and treatment outcomes.',
      applications: ['Predictive Modeling', 'Pattern Analysis', 'Decision Support', 'Personalized Medicine'],
      status: 'Ongoing',
      impact: 'High'
    },
    {
      icon: Microscope,
      title: 'Biomedical AI',
      description: 'Interdisciplinary research combining AI with biomedical sciences for breakthrough discoveries.',
      applications: ['Drug Discovery', 'Genetic Analysis', 'Biomarker Identification', 'Clinical Trials'],
      status: 'Research Phase',
      impact: 'Very High'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Active Research': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Ongoing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Very High': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'High': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <section id="research" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Research & Development
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pioneering research in AI-driven medical diagnostics and computer vision technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {researchAreas.map((area, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl">
                    <area.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white ml-4">
                    {area.title}
                  </h3>
                </div>
                <div className="flex space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(area.status)}`}>
                    {area.status}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(area.impact)}`}>
                    {area.impact} Impact
                  </span>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {area.description}
              </p>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Applications:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {area.applications.map((app, appIndex) => (
                    <div key={appIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600 dark:text-gray-300">{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4">Collaborate with Our Research Team</h3>
          <p className="text-lg mb-6 opacity-90">
            Partner with us on cutting-edge research projects and breakthrough innovations in AI and medical technology.
          </p>
          <motion.button
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Collaboration
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};