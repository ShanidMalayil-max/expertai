import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';

export const Products = () => {
  const products = [
    {
      title: 'SmartERP Pro',
      description: 'Next-generation ERP system with AI-powered insights and automated workflows for enterprise operations.',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['AI Analytics', 'Real-time Reporting', 'Cloud Native', 'Mobile Ready'],
      category: 'Enterprise Software'
    },
    {
      title: 'VisionAI Medical',
      description: 'Advanced computer vision system for medical imaging analysis and early disease detection.',
      image: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Medical Imaging', 'AI Diagnosis', 'HIPAA Compliant', 'Research Grade'],
      category: 'Healthcare AI'
    },
    {
      title: 'DataFlow BI',
      description: 'Comprehensive business intelligence platform with predictive analytics and interactive dashboards.',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Interactive Dashboards', 'Predictive Models', 'Multi-source Integration', 'Real-time Updates'],
      category: 'Business Intelligence'
    },
    {
      title: 'AutoFlow Engine',
      description: 'Intelligent process automation platform that streamlines business workflows and increases efficiency.',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Process Mining', 'Smart Automation', 'Workflow Designer', 'Performance Analytics'],
      category: 'Process Automation'
    }
  ];

  return (
    <section id="products" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Cutting-edge AI products that are revolutionizing industries worldwide
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {product.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {product.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {product.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center space-x-2"
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <motion.button
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold inline-flex items-center justify-center transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </motion.button>
                  <motion.button
                    className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 py-3 px-4 rounded-lg inline-flex items-center justify-center transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};