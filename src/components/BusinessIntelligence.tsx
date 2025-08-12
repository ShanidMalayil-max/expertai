import { BarChart, TrendingUp, PieChart, LineChart, Database, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const BusinessIntelligence = () => {
  const features = [
    {
      icon: BarChart,
      title: 'Interactive Dashboards',
      description: 'Real-time data visualization with customizable charts, graphs, and KPI tracking for informed decision-making.'
    },
    {
      icon: TrendingUp,
      title: 'Predictive Analytics',
      description: 'AI-powered forecasting and trend analysis to anticipate market changes and optimize business strategies.'
    },
    {
      icon: Database,
      title: 'Data Integration',
      description: 'Seamlessly connect multiple data sources including databases, APIs, and third-party applications.'
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Lightning-fast data processing and instant updates to keep your business insights current and actionable.'
    },
    {
      icon: PieChart,
      title: 'Advanced Reporting',
      description: 'Comprehensive reporting tools with automated scheduling and customizable formats for stakeholders.'
    },
    {
      icon: LineChart,
      title: 'Performance Metrics',
      description: 'Track business performance with custom metrics, benchmarking, and goal-setting capabilities.'
    }
  ];

  const benefits = [
    { stat: '300%', label: 'Faster Decision Making' },
    { stat: '85%', label: 'Improved Accuracy' },
    { stat: '60%', label: 'Cost Reduction' },
    { stat: '24/7', label: 'Real-time Monitoring' }
  ];

  return (
    <section id="business-intelligence" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Business Intelligence Solutions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Transform your data into actionable insights with our comprehensive BI platform
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Unlock the Power of Your Data
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Our Business Intelligence platform combines advanced analytics with intuitive visualization tools to help you make data-driven decisions faster than ever before.
            </p>
            <div className="space-y-4">
              {['AI-Powered Insights', 'Custom Dashboard Creation', 'Multi-Source Data Integration', 'Automated Reporting'].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8">
              <img
                src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Business Intelligence Dashboard"
                className="w-full h-64 object-cover rounded-xl"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl w-fit mb-4">
                <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Proven Results</h3>
            <p className="text-lg text-white/90">
              See the measurable impact our BI solutions have on businesses worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-3xl font-bold mb-2">{benefit.stat}</div>
                <div className="text-white/80">{benefit.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <motion.button
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Request BI Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};