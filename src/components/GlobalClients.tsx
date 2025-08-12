import { motion } from 'framer-motion';
import { MapPin, Users, Star, Award } from 'lucide-react';

export const GlobalClients = () => {
  const regions = [
    { name: 'North America', clients: 15, color: 'bg-blue-500' },
    { name: 'Europe', clients: 12, color: 'bg-green-500' },
    { name: 'Asia Pacific', clients: 18, color: 'bg-purple-500' },
    { name: 'Middle East', clients: 8, color: 'bg-orange-500' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CTO, TechCorp USA',
      content: 'ExpertAi transformed our data analytics capabilities. Their AI solution increased our operational efficiency by 300%.',
      rating: 5
    },
    {
      name: 'Dr. Michael Chen',
      position: 'Research Director, MedTech Solutions',
      content: 'The medical AI system developed by ExpertAi has been instrumental in our cancer detection research.',
      rating: 5
    },
    {
      name: 'Elena Rodriguez',
      position: 'Operations Manager, Global Manufacturing',
      content: 'Their ERP solution streamlined our entire supply chain. Fantastic team and exceptional support.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Clients Worldwide
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Serving innovative companies across the globe with cutting-edge AI solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Global Presence, Local Expertise
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              From our headquarters in Kerala, India, we serve clients across continents, delivering tailored AI solutions that address unique regional challenges and opportunities.
            </p>
            
            <div className="space-y-4">
              {regions.map((region, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${region.color} rounded-full`}></div>
                    <span className="font-medium text-gray-900 dark:text-white">{region.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600 dark:text-gray-300">{region.clients} Clients</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-white dark:bg-gray-900 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">50+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Active Clients</div>
              </div>
              <div className="p-4 bg-white dark:bg-gray-900 rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">25+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Countries</div>
              </div>
              <div className="p-4 bg-white dark:bg-gray-900 rounded-lg">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">98%</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Satisfaction</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Global Network"
                className="w-full h-64 object-cover rounded-xl mb-6"
              />
              <div className="text-center">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Connecting Innovation Globally
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Our distributed team ensures 24/7 support and localized expertise for all our international clients.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
            What Our Clients Say
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{testimonial.position}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Award className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Join Our Global Network</h3>
          <p className="text-lg mb-6 opacity-90">
            Become part of our growing community of innovative companies leveraging AI for business transformation.
          </p>
          <motion.button
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};