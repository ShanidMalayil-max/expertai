import { ArrowRight, Zap, Globe, Cpu, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Transforming Business with{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Advanced AI
              </span>
            </motion.h1>
            
            <motion.p
              className="text-xl text-gray-600 dark:text-gray-300 mt-6 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              ExpertAi develops custom AI products, ERP systems, and Business Intelligence solutions for companies worldwide. Specializing in cutting-edge research and premium web development.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold inline-flex items-center justify-center transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </motion.a>
              <motion.a
                href="#about"
                className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-8 py-4 rounded-lg text-lg font-semibold inline-flex items-center justify-center transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.a>
            </motion.div>

            <motion.div
              className="mt-12 flex items-center space-x-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">50+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Global Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">100+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">AI Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">5+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl opacity-10"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  <motion.div
                    className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Cpu className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">AI Solutions</span>
                  </motion.div>
                  <motion.div
                    className="flex flex-col items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Zap className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Automation</span>
                  </motion.div>
                  <motion.div
                    className="flex flex-col items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Globe className="w-8 h-8 text-green-600 dark:text-green-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Global Reach</span>
                  </motion.div>
                  <motion.div
                    className="flex flex-col items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Brain className="w-8 h-8 text-orange-600 dark:text-orange-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Research</span>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};