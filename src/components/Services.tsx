import { Cpu, Zap, Globe, Code, BarChart, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export const Services = () => {
  const services = [
    {
      icon: Cpu,
      title: 'Custom AI Solutions',
      description: 'Tailored artificial intelligence systems designed specifically for your business needs and industry requirements.',
      features: ['Machine Learning Models', 'Natural Language Processing', 'Computer Vision', 'Predictive Analytics']
    },
    {
      icon: BarChart,
      title: 'ERP Development',
      description: 'Comprehensive Enterprise Resource Planning systems that streamline your business operations and boost efficiency.',
      features: ['Custom Workflows', 'Real-time Analytics', 'Multi-platform Support', 'Scalable Architecture']
    },
    {
      icon: Zap,
      title: 'AI Automation',
      description: 'Intelligent automation solutions that reduce manual work and increase productivity across your organization.',
      features: ['Process Automation', 'Workflow Optimization', 'Smart Scheduling', 'Resource Management']
    },
    {
      icon: Globe,
      title: 'Global Deployment',
      description: 'Worldwide implementation and support for AI solutions with 24/7 monitoring and maintenance.',
      features: ['Cloud Infrastructure', 'Multi-region Deployment', 'Performance Monitoring', 'Technical Support']
    },
    {
      icon: Code,
      title: 'Premium Websites',
      description: 'High-performance, stylish websites built with cutting-edge technology and modern design principles.',
      features: ['Responsive Design', 'Performance Optimized', 'SEO-friendly', 'Custom Development']
    },
    {
      icon: Shield,
      title: 'Secure Solutions',
      description: 'Enterprise-grade security implementations ensuring your data and systems are protected.',
      features: ['Data Encryption', 'Access Control', 'Security Audits', 'Compliance Standards']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive AI and technology solutions to transform your business operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl">
                  <service.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white ml-4">
                  {service.title}
                </h3>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};