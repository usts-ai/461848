import React from 'react';
import { motion } from 'framer-motion';

const ProgressTracking: React.FC = () => {
  const moodData = [
    { day: 'Lun', value: 70 },
    { day: 'Mar', value: 60 },
    { day: 'Mer', value: 80 },
    { day: 'Jeu', value: 65 },
    { day: 'Ven', value: 75 },
    { day: 'Sam', value: 85 },
    { day: 'Dim', value: 90 },
  ];

  const meditationData = [
    { week: 'Sem 1', minutes: 45 },
    { week: 'Sem 2', minutes: 60 },
    { week: 'Sem 3', minutes: 75 },
    { week: 'Sem 4', minutes: 90 },
  ];

  const stats = [
    { label: 'Séances de méditation', value: '28', icon: '🧘' },
    { label: 'Jours consécutifs', value: '12', icon: '🔥' },
    { label: 'Minutes totales', value: '270', icon: '⏱️' },
    { label: 'Amélioration d\'humeur', value: '+24%', icon: '📈' },
  ];

  return (
    <section className="py-20 px-4 lg:px-8 bg-gray-50">
      <div className="container mx-auto">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Suivez vos progrès</h2>
          <p className="text-gray-600 text-lg">
            Visualisez votre parcours de bien-être mental grâce à des graphiques et des statistiques intuitifs qui vous aident à rester motivé.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div 
            className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6">Suivi de votre humeur</h3>
            <div className="h-64 flex items-end space-x-3 mb-4">
              {moodData.map((day, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <motion.div 
                    className="w-full bg-gradient-to-t from-[#007BFF] to-[#40E0D0] rounded-t-lg"
                    style={{ height: `${day.value}%` }}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${day.value}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  ></motion.div>
                  <p className="mt-2 text-gray-600 text-sm font-medium">{day.day}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <p>Très bas</p>
              <p>Humeur moyenne</p>
              <p>Très haut</p>
            </div>
            <p className="text-gray-600 mt-4 text-center">
              Votre humeur a été <span className="text-[#007BFF] font-semibold">généralement positive</span> cette semaine!
            </p>
          </motion.div>

          <motion.div 
            className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6">Progrès de méditation</h3>
            <div className="h-64 flex items-end justify-between px-6 mb-4">
              {meditationData.map((item, index) => (
                <div key={index} className="relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#007BFF] text-white px-2 py-1 rounded text-xs">
                    {item.minutes} min
                  </div>
                  <motion.div 
                    className="w-16 bg-gradient-to-t from-[#7B1FA2] to-[#B39DDB] rounded-t-lg relative"
                    style={{ height: `${(item.minutes / 100) * 100}%` }}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(item.minutes / 100) * 100}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  ></motion.div>
                  <p className="mt-2 text-center text-gray-600 font-medium">{item.week}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-center text-sm text-gray-500 mt-2">
              <p>Vous avez augmenté votre temps de méditation de <span className="text-[#7B1FA2] font-semibold">100%</span> ce mois-ci!</p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white p-4 rounded-xl shadow-md border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{stat.icon}</div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl transition-shadow duration-300"
          >
            Voir toutes vos statistiques
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgressTracking;
