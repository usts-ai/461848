import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-20 px-4 lg:px-8 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] overflow-hidden">
      <div className="container mx-auto relative">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white opacity-10 rounded-full"></div>
        <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-white opacity-10 rounded-full"></div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Commencez votre parcours de bien-être mental dès aujourd'hui
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-lg">
              Téléchargez MindWell et découvrez comment une application simple peut vous aider à améliorer votre santé mentale au quotidien, avec un accompagnement personnalisé.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#007BFF] font-medium px-8 py-3 rounded-full shadow-lg hover:shadow-xl flex items-center"
              >
                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.707,9.293l-5-5c-0.391-0.391-1.023-0.391-1.414,0l-5,5c-0.391,0.391-0.391,1.023,0,1.414 C6.488,10.902,6.744,11,7,11s0.512-0.098,0.707-0.293L11,7.414V20c0,0.552,0.447,1,1,1s1-0.448,1-1V7.414l3.293,3.293 C16.488,10.902,16.744,11,17,11s0.512-0.098,0.707-0.293C18.098,10.316,18.098,9.684,17.707,9.293z" />
                </svg>
                Télécharger sur iOS
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#007BFF] font-medium px-8 py-3 rounded-full shadow-lg hover:shadow-xl flex items-center"
              >
                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.707,9.293l-5-5c-0.391-0.391-1.023-0.391-1.414,0l-5,5c-0.391,0.391-0.391,1.023,0,1.414 C6.488,10.902,6.744,11,7,11s0.512-0.098,0.707-0.293L11,7.414V20c0,0.552,0.447,1,1,1s1-0.448,1-1V7.414l3.293,3.293 C16.488,10.902,16.744,11,17,11s0.512-0.098,0.707-0.293C18.098,10.316,18.098,9.684,17.707,9.293z" />
                </svg>
                Télécharger sur Android
              </motion.button>
            </div>
          </motion.div>
          
          <motion.div 
            className="flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-white/10 rounded-full filter blur-xl"></div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-white/10 rounded-full filter blur-xl"></div>
              
              <motion.div
                className="relative bg-gradient-to-r p-1 rounded-3xl from-white/20 to-white/10 backdrop-blur-sm shadow-2xl"
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1612115819136-48a53ebd99e1?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" 
                  alt="MindWell App Interface"
                  className="w-full max-w-xs rounded-3xl"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <div className="flex items-center space-x-3 text-white/90">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12,17.27L18.18,21l-1.64-7.03L22,9.24l-7.19-0.61L12,2L9.19,8.63L2,9.24l5.46,4.73L5.82,21L12,17.27z" />
            </svg>
            <p className="font-medium">Note moyenne de 4.8/5 basée sur plus de 5000 avis</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
