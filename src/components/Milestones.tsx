"use client";

import { useRef } from "react";
import { motion, useInView, useAnimationControls } from "framer-motion";

const Milestones = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const milestones = [
    { 
      number: "3", 
      text: "Centers",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
        </svg>
      ),
      color: "#4e73df",
      secondaryColor: "#f1f5ff"
    },
    { 
      number: "230", 
      text: "Children",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
        </svg>
      ),
      color: "#FF7846",
      secondaryColor: "#fff5f1"
    },
    { 
      number: "75%", 
      text: "Language and Mathematics proficiency increased to 75% (from 23%)",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
      ),
      color: "#0B2B4A",
      secondaryColor: "#f0f4f8"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const numberVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: (custom: number) => ({
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.7, 
        delay: 0.3 + (custom * 0.1),
        ease: [0.34, 1.56, 0.64, 1] // Spring-like effect
      }
    })
  };

  const countingAnimation = (index: number) => {
    return {
      initial: { opacity: 0 },
      animate: isInView ? {
        opacity: 1,
        transition: { duration: 0.5, delay: 0.8 + (index * 0.1) }
      } : { opacity: 0 },
      whileHover: { scale: 1.05, transition: { duration: 0.2 } }
    };
  };

  return (
    <section className="py-16 sm:py-20 md:py-28 relative overflow-hidden">
      {/* Background elements - simplified for mobile */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50"></div>
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#4e73df]/20 to-transparent"></div>
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#4e73df]/5 blur-3xl hidden sm:block"></div>
      <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-[#FF7846]/5 blur-3xl hidden sm:block"></div>
      
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16 sm:mb-20 md:mb-24"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#0B2B4A] relative inline-block"
          >
            Our <span className="text-[#4e73df] relative inline-block">
              Milestones
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4 relative"
          >
            We're proud of the impact we've made in our communities, transforming lives through education.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12"
        >
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              custom={index}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.15)",
                transition: { duration: 0.3 }
              }}
              className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg border border-gray-100 flex flex-col h-full relative overflow-hidden group"
              style={{
                background: `linear-gradient(135deg, white 0%, ${milestone.secondaryColor} 200%)`,
              }}
            >
              {/* Glowing background effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at center, ${milestone.color}10 0%, transparent 70%)`
                }}
              />
              
              <div className="flex flex-col items-center text-center relative z-10">
                <div 
                  className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center rounded-2xl mb-6 relative transform transition-transform duration-300 group-hover:scale-110"
                  style={{ 
                    background: `linear-gradient(135deg, ${milestone.secondaryColor}, white)`,
                    boxShadow: `0 12px 24px -8px ${milestone.color}30`
                  }}
                >
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                    className="w-12 h-12 sm:w-14 sm:h-14"
                    style={{ color: milestone.color }}
                  >
                    {milestone.icon}
                  </motion.div>
                  
                  {/* Decorative ring */}
                  <div 
                    className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-110 group-hover:scale-105"
                    style={{ borderColor: `${milestone.color}20` }}
                  />
                </div>
                
                <motion.div
                  variants={numberVariants}
                  custom={index}
                  className="relative mb-4"
                >
                  <motion.h3
                    {...countingAnimation(index)}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold relative z-10 mb-2"
                    style={{ color: milestone.color }}
                  >
                    {milestone.number}
              
                    {/* Decorative underline */}
                    <div 
                      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 rounded-full transition-all duration-300 group-hover:h-2"
                      style={{ 
                        background: `linear-gradient(90deg, transparent, ${milestone.color}, transparent)`,
                        width: "80%"
                      }}
                    />
                </motion.h3>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + (index * 0.1) }}
                  className="text-gray-600 text-lg font-medium leading-relaxed"
              >
                {milestone.text}
              </motion.p>
              </div>
              
              {/* Enhanced decorative elements */}
              <div 
                className="absolute top-0 right-0 w-32 h-32 opacity-10 transform rotate-45 translate-x-16 -translate-y-16 transition-transform duration-300 group-hover:translate-x-14 group-hover:-translate-y-14"
                style={{ 
                  background: `linear-gradient(135deg, ${milestone.color}20, transparent)`,
                  borderRadius: "50%"
                }}
              />
              
              <div 
                className="absolute bottom-0 left-0 w-24 h-24 opacity-10 transform -rotate-45 -translate-x-12 translate-y-12 transition-transform duration-300 group-hover:-translate-x-10 group-hover:translate-y-10"
                style={{ 
                  background: `linear-gradient(135deg, transparent, ${milestone.color}20)`,
                  borderRadius: "50%"
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Milestones; 