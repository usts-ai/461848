import React from 'react';
import { motion } from 'framer-motion';

const NotificationsFeature: React.FC = () => {
  const notifications = [
    {
      time: '9:00',
      title: 'Méditation matinale',
      description: 'Commencez votre journée avec 5 minutes de pleine conscience',
      icon: '🧘',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      time: '12:30',
      title: 'Pause respiration',
      description: 'Prenez un moment pour vous recentrer en respirant profondément',
      icon: '🌬️',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      time: '16:00',
      title: 'Check-in émotionnel',
      description: 'Comment vous sentez-vous en ce moment ?',
      icon: '🌡️',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      time: '20:00',
      title: 'Réflexion quotidienne',
      description: 'Notez trois choses pour lesquelles vous êtes reconnaissant aujourd\'hui',
      icon: '✨',
      color: 'bg-green-100 text-green-600',
    },
  ];

  return (
    <section className="py-20 px-4 lg:px-8 bg-white">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-[#007BFF]/5 rounded-full filter blur-xl"></div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#40E0D0]/5 rounded-full filter blur-xl"></div>
              
              <motion.div 
                className="relative bg-white rounded-3xl shadow-xl border border-gray-100 p-6 overflow-hidden"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="mb-6 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] p-4 rounded-xl text-white">
                  <h3 className="font-bold text-lg">Notifications programmées</h3>
                  <p className="opacity-80 text-sm">Personnalisez vos rappels quotidiens</p>
                </div>

                <div className="space-y-3">
                  {notifications.map((notification, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-center p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 5 }}
                    >
                      <div className={`w-10 h-10 rounded-full ${notification.color} flex items-center justify-center text-lg`}>
                        {notification.icon}
                      </div>
                      <div className="ml-3 flex-1">
                        <p className="font-medium">{notification.title}</p>
                        <p className="text-gray-500 text-sm">{notification.description}</p>
                      </div>
                      <div className="text-sm font-medium text-gray-400">{notification.time}</div>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  className="mt-6 w-full py-3 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-xl font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  + Ajouter une notification
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Notifications intelligentes pour votre bien-être</h2>
            <p className="text-gray-600 text-lg mb-8">
              Les notifications personnalisées vous aident à intégrer des pratiques de bien-être dans votre quotidien, vous rappelant de prendre soin de votre santé mentale au bon moment.
            </p>
            
            <div className="space-y-6">
              {[
                {
                  title: 'Personnalisation complète',
                  description: 'Configurez le type, la fréquence et le contenu des notifications selon vos préférences et votre emploi du temps.',
                  icon: (
                    <svg className="w-6 h-6 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                },
                {
                  title: 'Adaptation intelligente',
                  description: 'Les notifications s\'ajustent à vos habitudes et à votre réactivité pour maximiser leur efficacité au fil du temps.',
                  icon: (
                    <svg className="w-6 h-6 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  ),
                },
                {
                  title: 'Mode Ne pas déranger',
                  description: 'Désactivez temporairement les notifications pendant les réunions, le sommeil ou d\'autres moments où vous avez besoin de concentration.',
                  icon: (
                    <svg className="w-6 h-6 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex-shrink-0 mt-1 bg-blue-100 rounded-lg p-2">{item.icon}</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NotificationsFeature;
