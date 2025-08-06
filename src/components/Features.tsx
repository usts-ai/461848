import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      title: 'Notifications intelligentes',
      description:
        'Recevez des rappels personnalisés pour vos séances de méditation, exercices de respiration ou moments de pleine conscience adaptés à votre emploi du temps.',
      color: 'from-[#007BFF] to-[#40E0D0]',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      title: 'Coach virtuel IA',
      description:
        'Conversez avec notre coach virtuel basé sur ChatGPT pour obtenir des conseils personnalisés, du soutien ou simplement partager vos pensées à tout moment.',
      color: 'from-[#7B1FA2] to-[#B39DDB]',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Suivi des progrès',
      description:
        'Visualisez votre évolution à travers des graphiques intuitifs et suivez vos humeurs, votre niveau d\'anxiété et vos habitudes de méditation au fil du temps.',
      color: 'from-[#4CAF50] to-[#8BC34A]',
    },
  ];

  return (
    <section className="py-20 px-4 lg:px-8 bg-white" id="features">
      <div className="container mx-auto">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Fonctionnalités principales</h2>
          <p className="text-gray-600 text-lg">
            MindWell combine technologies avancées et techniques de bien-être pour vous offrir une expérience de santé mentale complète.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
            >
              <div className={`p-3 rounded-2xl bg-gradient-to-r ${feature.color} w-16 h-16 flex items-center justify-center text-white mb-6`}>
                {feature.icon}
              </div>
              <h3 className="font-bold text-xl mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl transition-shadow duration-300"
          >
            Explorer toutes les fonctionnalités
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
