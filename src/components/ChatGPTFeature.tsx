import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Message {
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChatGPTFeature: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Bonjour ! Je suis votre coach de bien-être mental. Comment puis-je vous aider aujourd'hui ?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);

  const demoMessages = [
    "Je me sens un peu stressé aujourd'hui, que me suggères-tu ?",
    "Je comprends que tu te sentes stressé. Voici quelques suggestions : prendre 5 minutes pour faire un exercice de respiration profonde, aller marcher 15 minutes à l'extérieur, ou écrire ce qui te préoccupe dans ton journal. Souhaites-tu que je te guide dans un exercice de respiration ?",
    "Oui, j'aimerais bien essayer l'exercice de respiration.",
    "Parfait ! Installons-nous confortablement. Ferme les yeux si possible. Inspire lentement par le nez pendant 4 secondes, retiens ta respiration pendant 2 secondes, puis expire lentement par la bouche pendant 6 secondes. Répétons cela 5 fois. Je vais te guider : inspire... retiens... expire... Très bien ! Continue à ton rythme."
  ];

  const handleDemoConversation = () => {
    if (messages.length >= 5) return;

    const newMessage = {
      text: demoMessages[messages.length - 1],
      isUser: messages.length % 2 === 1,
      timestamp: new Date(),
    };

    setTimeout(() => {
      setMessages([...messages, newMessage]);
    }, 500);
  };

  return (
    <section className="py-20 px-4 lg:px-8 bg-white">
      <div className="container mx-auto">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Votre coach mental IA personnel</h2>
          <p className="text-gray-600 text-lg">
            Grâce à l'intégration de ChatGPT, MindWell vous offre un coach virtuel disponible 24h/24, 7j/7 pour vous accompagner dans votre parcours de bien-être.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">Comment notre coach IA vous accompagne</h3>
            <ul className="space-y-4">
              {[
                {
                  title: 'Soutien émotionnel',
                  description:
                    'Discutez de vos pensées, sentiments et préoccupations avec un assistant bienveillant qui vous écoute sans jugement.',
                  icon: (
                    <svg className="w-6 h-6 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  ),
                },
                {
                  title: 'Exercices personnalisés',
                  description:
                    'Obtenez des exercices de méditation, de respiration ou de pleine conscience adaptés à votre humeur et à vos besoins du moment.',
                  icon: (
                    <svg className="w-6 h-6 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                },
                {
                  title: 'Conseils adaptés',
                  description:
                    'Recevez des recommandations pour améliorer votre sommeil, gérer votre stress ou renforcer votre résilience, basées sur les meilleures pratiques en psychologie.',
                  icon: (
                    <svg className="w-6 h-6 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  ),
                },
                {
                  title: 'Disponible à tout moment',
                  description:
                    'Accédez à votre coach IA 24h/24 et 7j/7, parfait pour les moments où vous avez besoin d'un soutien immédiat.',
                  icon: (
                    <svg className="w-6 h-6 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex-shrink-0 mt-1">{item.icon}</div>
                  <div className="ml-3">
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-6 -right-6 w-64 h-64 bg-[#007BFF]/5 rounded-full filter blur-xl"></div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#40E0D0]/5 rounded-full filter blur-xl"></div>

            <motion.div
              className="relative bg-white rounded-3xl shadow-xl p-4 border border-gray-100 overflow-hidden"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white p-4 rounded-t-2xl">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="font-medium">Coach MindWell</p>
                    <p className="text-sm opacity-80">En ligne</p>
                  </div>
                </div>
              </div>

              <div className="h-80 overflow-y-auto p-4 bg-gray-50">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`mb-4 flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                        message.isUser
                          ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white'
                          : 'bg-white text-gray-700 border border-gray-200'
                      }`}
                    >
                      <p>{message.text}</p>
                      <p className={`text-xs mt-1 ${message.isUser ? 'text-white/70' : 'text-gray-500'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-gray-100">
                <div className="flex">
                  <input
                    type="text"
                    placeholder="Écrivez votre message..."
                    className="flex-1 bg-gray-100 rounded-l-full px-4 py-2 focus:outline-none"
                    readOnly
                  />
                  <motion.button
                    onClick={handleDemoConversation}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-r-full px-4 py-2"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </motion.button>
                </div>
                <p className="text-xs text-center text-gray-500 mt-2">
                  Cliquez sur le bouton d'envoi pour simuler une conversation
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChatGPTFeature;
