"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import CenterInfoPanel from "./CenterInfoPanel";

interface CenterLocation {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  dates: string;
  isActive: boolean;
  strength: number;
  description: string;
  details: {
    overview?: string[];
    strategy?: string[];
    highlights?: string[];
    challenges?: string[];
    statistics?: {
      ageDistribution?: { age: string; percentage: number; color: string }[];
      sdgProgress?: { subject: string; before: number; after: number }[];
      keyMetrics?: { label: string; value: string | number; icon: string }[];
    };
  };
}

const centerData: CenterLocation[] = [
  {
    id: "noornagar",
    name: "Noornagar",
    coordinates: { x: 77, y: 25 },
    dates: "Jan 2021 – June 2022",
    isActive: false,
    strength: 57,
    description: "Educational hub serving local community children with focus on basic education and developmental activities.",
    details: {
      highlights: [
        "Sharp increase in learning level observed; correlates with improved attendance",
        "Counselling sessions increased attendance and concentration in class",
        "Activity-based learning proved effective with continuous counselling",
        "Small events like drawing, story reading and drama made environment welcoming"
      ],
      challenges: [
        "Pandemic made the task difficult – many kids forgot what they had learned"
      ],
      statistics: {
        ageDistribution: [
          { age: "6-8 years", percentage: 35, color: "#4F46E5" },
          { age: "9-11 years", percentage: 40, color: "#7C3AED" },
          { age: "12-14 years", percentage: 25, color: "#EC4899" }
        ],
        sdgProgress: [
          { subject: "Reading", before: 25, after: 75 },
          { subject: "Mathematics", before: 30, after: 70 }
        ],
        keyMetrics: [
          { label: "Total Students", value: 57, icon: "👥" },
          { label: "Attendance Rate", value: "85%", icon: "📈" },
          { label: "Learning Improvement", value: "60%", icon: "🎯" }
        ]
      }
    }
  },
  {
    id: "okhla-vihar",
    name: "Okhla Vihar",
    coordinates: { x: 77.5, y: 25.5 },
    dates: "June 2022 – Oct 2023",
    isActive: false,
    strength: 60,
    description: "Center serving daily-wage families in temporary shelters with focus on holistic education.",
    details: {
      overview: [
        "New center serving largely daily-wage families living in temporary shelters",
        "Parents often seeking work; many kids miss breakfast/morning meals",
        "Slum cluster with 500+ families; surveyed 46 children; >60 visited the center",
        "Classes were run in a tent until August"
      ],
      strategy: [
        "Separate batches for boys and girls; TARL (English/Hindi/Math) methodology",
        "General awareness of professions; short dramas and storytelling",
        "Indoor sports every 6 months; weekly activities (drawing, painting, singing)",
        "Environment building from child's perspective; ethics and moral education",
        "Cards/games/books introduced"
      ],
      challenges: [
        "Center closed due to lack of funds",
        "Nutrition assessment gaps made learning difficult",
        "Missing resources: counselor, nutrition, refreshment, home visits"
      ],
      statistics: {
        keyMetrics: [
          { label: "Families Surveyed", value: "500+", icon: "🏠" },
          { label: "Children Reached", value: 60, icon: "👶" },
          { label: "Tent Classrooms", value: 1, icon: "⛺" }
        ]
      }
    }
  },
  {
    id: "dhondayi",
    name: "Dhondayi",
    coordinates: { x: 55, y: 45 },
    dates: "Active since Jan 2021",
    isActive: true,
    strength: 80,
    description: "Our currently active center empowering local children through holistic education programs.",
    details: {
      overview: [
        "Currently active center serving rural community in Madhya Pradesh",
        "Focus on holistic education programs and community engagement",
        "Continuous operation since January 2021",
        "Strong community support and parent involvement"
      ],
      highlights: [
        "Consistent educational delivery for over 3 years",
        "Strong community partnerships established",
        "Regular assessment and progress tracking",
        "Innovative teaching methodologies implemented"
      ],
      statistics: {
        keyMetrics: [
          { label: "Current Students", value: 80, icon: "👥" },
          { label: "Years Active", value: "3+", icon: "📅" },
          { label: "Community Reach", value: "200+", icon: "🌟" }
        ]
      }
    }
  }
];

const CentersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedCenter, setSelectedCenter] = useState<CenterLocation | null>(null);
  
  const handleCenterSelect = (center: CenterLocation | null) => {
    setSelectedCenter(center);
  };

  const totalStudents = centerData.reduce((sum, center) => sum + center.strength, 0);
  const activeCenters = centerData.filter(center => center.isActive).length;
  const totalCenters = centerData.length;
  
  return (
    <section id="centers" className="py-16 md:py-24 relative overflow-hidden bg-white" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_-20%,rgba(12,45,72,0.03),rgba(255,255,255,0))]"></div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 0.15, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[rgba(12,45,72,0.03)] rounded-full blur-[120px] -z-10"
      />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.1, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-40 right-0 w-[300px] h-[300px] bg-[rgba(244,128,77,0.03)] rounded-full blur-[100px] -z-10"
      />
      
      <motion.div 
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 1}}
        className="absolute top-0 right-0 w-40 h-40 md:w-72 md:h-72"
      >
        <Image
          src="/images/pattern-dots.png" 
          alt="Decorative Pattern"
          width={300}
          height={300}
          className="opacity-10"
        />
      </motion.div>
      
      <motion.div 
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 1}}
        className="absolute bottom-0 left-0 w-40 h-40 md:w-72 md:h-72"
      >
        <Image
          src="/images/pattern-circles.png" 
          alt="Decorative Pattern"
          width={300}
          height={300}
          className="opacity-10"
        />
      </motion.div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center justify-center mb-4">
            <motion.span 
              initial={{ scale: 0 }} 
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="px-4 py-1.5 bg-[rgba(244,128,77,0.1)] text-[#F4804D] text-sm font-medium rounded-full"
            >
              Explore Our Locations
            </motion.span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[rgb(12,45,72)]">
            Our <span className="text-[#F4804D] relative inline-block">
              Centers
              <motion.span 
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#F4804D]/50 to-[#F4804D]/10 rounded-full"
              />
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto"
          >
            We are dedicated to bringing quality education to communities in need.
            Explore our current and past center locations across India.
          </motion.p>
        </motion.div>
        
        {/* Map and Center Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Center Cards - Left Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-4 order-2 lg:order-1 lg:ml-8"
          >
            <div className="space-y-4">
              {centerData.map((center, index) => (
                <motion.div
                  key={center.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.5 + (index * 0.1) }}
                  className="group bg-white rounded-lg p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-blue-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        center.isActive ? 'bg-green-100' : 'bg-amber-100'
                      }`}>
                        <svg className={`w-4 h-4 ${
                          center.isActive ? 'text-green-600' : 'text-amber-600'
                        }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                          {center.name}
                        </h3>
                        <p className="text-sm text-gray-500">{center.dates}</p>
                      </div>
                    </div>
                    
                    {center.isActive ? (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center font-medium">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 animate-pulse"></span>
                        Active
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full flex items-center font-medium">
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-1"></span>
                        Past
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-600 mb-3 leading-relaxed text-sm">{center.description}</p>
                  
                  <div className="flex items-center justify-between mb-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">{center.strength}</div>
                      <div className="text-xs text-gray-500">Students</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">
                        {center.isActive ? '3+' : center.id === 'noornagar' ? '1.5' : '1.3'}
                      </div>
                      <div className="text-xs text-gray-500">Years</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">
                        {center.details.statistics?.keyMetrics?.length || 3}
                      </div>
                      <div className="text-xs text-gray-500">Programs</div>
                    </div>
                  </div>
                  
                  <motion.button
                    onClick={() => handleCenterSelect(center)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 group-hover:from-blue-700 group-hover:to-purple-700 text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>View Details</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* India Map - Right Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="lg:col-span-8 order-1 lg:order-2"
          >
            <div className="relative h-full min-h-[400px] lg:min-h-[500px] rounded-xl overflow-hidden flex items-center justify-center">
              <Image
                src="/images/indiamap.jpg"
                alt="India Map showing our center locations"
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </div>
        
        {/* Center Impact Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          <motion.div 
            className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <div className="text-4xl md:text-5xl font-bold text-[#F4804D] mb-2">{totalStudents}+</div>
            <p className="text-gray-600 font-medium">Children Educated</p>
            <p className="text-sm text-gray-500 mt-1">Across all centers</p>
          </motion.div>
          <motion.div 
            className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <div className="text-4xl md:text-5xl font-bold text-[#F4804D] mb-2">{totalCenters}</div>
            <p className="text-gray-600 font-medium">Total Centers</p>
            <p className="text-sm text-gray-500 mt-1">{activeCenters} currently active</p>
          </motion.div>
          <motion.div 
            className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <div className="text-4xl md:text-5xl font-bold text-[#F4804D] mb-2">4+</div>
            <p className="text-gray-600 font-medium">Years Active</p>
            <p className="text-sm text-gray-500 mt-1">Since January 2021</p>
          </motion.div>
        </motion.div>
        
        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="text-center"
        >
          <div className="max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[rgb(12,45,72)]">
              Join Our <span className="text-[#F4804D]">Journey</span>
            </h2>
            <p className="text-lg text-gray-700">
              Together, we can create brighter futures through education. Help us open more centers and reach more children.
            </p>
          </div>
          
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <a 
              href="#donate" 
              className="inline-flex items-center justify-center px-8 py-4 bg-[rgb(12,45,72)] text-white font-medium rounded-full shadow-xl hover:shadow-2xl hover:bg-[rgba(12,45,72,0.9)] transition-all duration-300 group"
            >
              <span className="mr-3">Support Our Mission</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      <CenterInfoPanel 
        center={selectedCenter}
        onClose={() => setSelectedCenter(null)}
      />
    </section>
  );
};

export default CentersSection;
