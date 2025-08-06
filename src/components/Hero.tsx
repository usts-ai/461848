import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E6E6FA] pt-24 pb-12 px-4 lg:px-8 flex items-center">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          className="z-10"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
                Prenez soin de votre esprit
              </span>
              <br />avec MindWell
            </h1>
          </motion.div>
          <motion.p variants={item} className="text-gray-600 text-lg md:text-xl mb-8 max-w-lg">
            Une application intuitive qui vous accompagne au quotidien dans votre bien-être mental, avec des notifications personnalisées et un coach virtuel basé sur l'IA.
          </motion.p>
          <motion.div variants={item} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              Télécharger l'application
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#007BFF] border border-[#007BFF] px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              En savoir plus
            </motion.button>
          </motion.div>
          <motion.div variants={item} className="mt-10 flex items-center space-x-2">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-154895${i * 236}4636-73b6-${i * 4}dd486?auto=format&fit=crop&w=100&q=80`}
                    alt={`User ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-bold text-[#007BFF]">+5000</span> utilisateurs satisfaits
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="relative z-0 flex justify-center"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative w-full max-w-md">
            <div className="absolute top-0 -right-4 w-72 h-72 bg-[#40E0D0] rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 -left-4 w-72 h-72 bg-[#007BFF] rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-[#7B1FA2] rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>
            
            <motion.div
              className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src="https://images.unsplash.com/photo-1600959907703-125ba1c757a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                alt="App screenshot"
                className="w-full rounded-xl"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
