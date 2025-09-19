"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";

// Define team member data structure
interface TeamMember {
  name: string;
  role: string;
  center?: string;
  image: string;
  color?: 'cream' | 'mint' | 'blue' | 'purple' | 'yellow';
}

const TeamMembers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  // All team members with actual images and placeholders
  const allTeamMembers: TeamMember[] = [
    { 
      name: "Salabh Gupta", 
      role: "Director / Founder", 
      center: "Remote", 
      image: "/images/salabhimg.jpg",
      color: "blue" 
    },
    { 
      name: "Vinod Gupta", 
      role: "Director", 
      center: "Guna", 
      image: "/images/vinodimg.jpg",
      color: "blue" 
    },
    { 
      name: "Tusdeeq Sofi", 
      role: "Co‑Founder", 
      center: "Remote", 
      image: "/images/tusdeeq.jpg",
      color: "blue" 
    },
    { 
      name: "Bharat Parihar", 
      role: "Teacher & Project Manager", 
      center: "Dhondayi", 
      image: "/images/bharatimg.jpg",
      color: "cream" 
    },
    { 
      name: "Suresh Parihar", 
      role: "Teacher", 
      center: "Dhondayi", 
      image: "/images/sureshimg.jpg",
      color: "cream" 
    },
    { 
      name: "Bharti Parihar", 
      role: "Assistant Teacher", 
      center: "Dhondayi", 
      image: "/images/bharatiimg.jpg",
      color: "mint" 
    },
    { 
      name: "Suraj K George", 
      role: "Finance & Transversal Head", 
      center: "Remote", 
      image: "/images/surajimg.jpg",
      color: "mint" 
    },
    { 
      name: "Aditya Gupta", 
      role: "Volunteer", 
      center: "Remote", 
      image: "/images/adityaimg.jpg",
      color: "purple" 
    },
    { 
      name: "Asmi Goel", 
      role: "Intern", 
      center: "Remote", 
      image: "/images/asmiimg.jpg",
      color: "yellow" 
    },
  ];

  const colorClasses: Record<string, { bg: string; border: string; accent: string; shadow: string }> = {
    cream: { 
      bg: 'bg-gradient-to-br from-orange-50 via-white to-orange-100', 
      border: 'border-orange-200', 
      accent: 'text-orange-600',
      shadow: 'shadow-orange-100'
    },
    mint: { 
      bg: 'bg-gradient-to-br from-emerald-50 via-white to-emerald-100', 
      border: 'border-emerald-200', 
      accent: 'text-emerald-600',
      shadow: 'shadow-emerald-100'
    },
    blue: { 
      bg: 'bg-gradient-to-br from-blue-50 via-white to-blue-100', 
      border: 'border-blue-200', 
      accent: 'text-blue-600',
      shadow: 'shadow-blue-100'
    },
    purple: { 
      bg: 'bg-gradient-to-br from-purple-50 via-white to-purple-100', 
      border: 'border-purple-200', 
      accent: 'text-purple-600',
      shadow: 'shadow-purple-100'
    },
    yellow: { 
      bg: 'bg-gradient-to-br from-amber-50 via-white to-amber-100', 
      border: 'border-amber-200', 
      accent: 'text-amber-600',
      shadow: 'shadow-amber-100'
    },
  };

  return (
    <section ref={ref} className="py-20 md:py-28 overflow-hidden relative bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Clean Bold Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Meet Our Team
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Passionate educators and leaders dedicated to transforming lives through quality education
          </motion.p>
        </div>

        {/* Horizontal Scrollable Cards */}
        <div className="relative">
          <div className="overflow-x-auto pb-6 scrollbar-hide">
            <div className="flex gap-6 min-w-max px-4">
              {allTeamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.9 }}
                  transition={{ 
                    duration: 0.7, 
                    delay: index * 0.15,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    y: -12,
                    scale: 1.03,
                    transition: { duration: 0.4, ease: "easeOut" }
                  }}
                  className="group cursor-pointer flex-shrink-0 w-80"
                >
                  <div 
                    className={`
                      relative overflow-hidden rounded-3xl border-2 shadow-xl hover:shadow-2xl transition-all duration-500
                      ${member.color ? colorClasses[member.color].bg : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'}
                      ${member.color ? colorClasses[member.color].border : 'border-gray-200'}
                      ${member.color ? colorClasses[member.color].shadow : 'shadow-gray-100'}
                      hover:border-opacity-70 backdrop-blur-sm group-hover:shadow-3xl
                    `}
                  >
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 opacity-20 overflow-hidden">
                      <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/40 transform rotate-45 group-hover:scale-110 transition-transform duration-500"></div>
                      <div className="absolute top-8 right-8 w-16 h-16 rounded-full bg-white/30 transform -rotate-12 group-hover:rotate-12 transition-transform duration-500"></div>
                    </div>
                    
                    <div className="relative z-10 p-8 text-center">
                      {/* Professional Image */}
                      <div className="relative w-full h-48 mx-auto mb-6 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        />
                        {/* Color indicator dot */}
                        <div className={`absolute top-4 right-4 w-6 h-6 rounded-full border-3 border-white shadow-md ${member.color ? colorClasses[member.color].accent.replace('text-', 'bg-') : 'bg-gray-400'}`}></div>
                      </div>
                      
                      {/* Name */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors leading-tight">
                        {member.name}
                      </h3>
                      
                      {/* Role */}
                      <p className={`text-sm font-semibold mb-4 leading-relaxed ${member.color ? colorClasses[member.color].accent : 'text-gray-600'}`}>
                        {member.role}
                      </p>
                      
                      {/* Center Location */}
                      {member.center && (
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-sm group-hover:bg-white/90 transition-all duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
                          </svg>
                          <span className="text-sm text-gray-700 font-medium">{member.center}</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Subtle Border Glow */}
                    <div className="absolute inset-0 rounded-3xl border-2 border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Scroll Indicators */}
          <div className="flex justify-center mt-6 gap-2">
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
              </svg>
              <span className="text-xs text-gray-600 font-medium">Scroll to see all members</span>
            </div>
          </div>
        </div>

        {/* Optional: Add more team members message */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 font-medium">
            Our dedicated team continues to grow as we expand our mission
          </p>
        </motion.div>
      </div>
      
      <style jsx global>{`
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.15);
        }
      `}</style>
    </section>
  );
};

export default TeamMembers;