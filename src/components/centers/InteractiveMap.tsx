"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export interface CenterLocation {
  id: string;
  name: string;
  coordinates: { x: number; y: number }; // Percentage coordinates on the map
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
    coordinates: { x: 77, y: 25 }, // Delhi area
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
    coordinates: { x: 77.5, y: 25.5 }, // Delhi area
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
    coordinates: { x: 55, y: 45 }, // Madhya Pradesh area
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

interface InteractiveMapProps {
  onCenterSelect: (center: CenterLocation | null) => void;
  selectedCenter: CenterLocation | null;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ onCenterSelect, selectedCenter }) => {
  const [hoveredCenter, setHoveredCenter] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl overflow-hidden">
      {/* India Map Background */}
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="relative w-full h-full bg-white rounded-xl shadow-lg border-2 border-gray-200 overflow-hidden">
          {/* India Map Image */}
          <Image
            src="/images/indiamap.jpeg"
            alt="India Map"
            fill
            className="object-contain"
            priority
          />
          
          {/* Center pins overlay */}
          <div className="absolute inset-0">
            {centerData.map((center) => {
              const isSelected = selectedCenter?.id === center.id;
              const isHovered = hoveredCenter === center.id;
              
              return (
                <div key={center.id}>
                  {/* Pin */}
                  <motion.div
                    className="absolute cursor-pointer"
                    style={{
                      left: `${center.coordinates.x}%`,
                      top: `${center.coordinates.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onCenterSelect(center)}
                    onMouseEnter={() => setHoveredCenter(center.id)}
                    onMouseLeave={() => setHoveredCenter(null)}
                  >
                    {/* Pin shadow */}
                    <div 
                      className={`absolute w-6 h-6 rounded-full bg-black/20 blur-sm transform translate-x-0.5 translate-y-0.5 ${
                        isSelected || isHovered ? 'w-8 h-8' : 'w-6 h-6'
                      } transition-all duration-200`}
                    />
                    
                    {/* Main pin */}
                    <div 
                      className={`relative w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-all duration-200 ${
                        center.isActive ? 'bg-green-500' : 'bg-amber-500'
                      } ${isSelected || isHovered ? 'w-8 h-8' : 'w-6 h-6'}`}
                    >
                      <svg 
                        className={`text-white ${isSelected || isHovered ? 'w-4 h-4' : 'w-3 h-3'}`} 
                        fill="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                    </div>
                    
                    {/* Ripple effect for active centers */}
                    {center.isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-green-500"
                        animate={{
                          scale: [1, 1.8, 1],
                          opacity: [0.6, 0, 0.6]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    )}
                    
                    {/* Center label */}
                    <motion.div
                      className={`absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md shadow-lg text-xs font-semibold text-gray-700 whitespace-nowrap transition-all duration-200 ${
                        isSelected || isHovered ? 'opacity-100 translate-y-0' : 'opacity-80 translate-y-1'
                      }`}
                    >
                      {center.name}
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white/90 rotate-45"></div>
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-700">Active</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <span className="text-gray-700">Past</span>
          </div>
        </div>
      </div>
      
      {/* Instructions */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs">
        <p className="text-sm text-gray-700 flex items-center">
          <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Click on pins to view center details
        </p>
      </div>
    </div>
  );
};

export default InteractiveMap;
export { centerData };
export type { CenterLocation };
