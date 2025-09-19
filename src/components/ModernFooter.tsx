"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiInstagram, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const ModernFooter = () => {
  const currentYear = new Date().getFullYear();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const router = useRouter();
  
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  
  const sections = [
    {
      title: "About",
      links: [
        { name: "Our Story", href: "/about-us" },
        { name: "Centers", href: "/centers" },
        { name: "Impact", href: "/about-us" },
        { name: "Team", href: "/about-us" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Donate", href: "/donate" },
        { name: "Volunteer", href: "/get-involved" },
        { name: "Collaborate", href: "/get-involved" },
        { name: "Jobs/Internship", href: "/get-involved" }
      ]
    }
  ];

  const handleNavigation = (href: string) => {
    // Dispatch custom event to sync with navbar
    window.dispatchEvent(new CustomEvent('customNavigation', { detail: { path: href } }));
    router.push(href);
  };
  
  return (
    <footer className="bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl -z-10 opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-100/30 rounded-full blur-3xl -z-10 opacity-70"></div>
      
      {/* Top wave divider */}
      <div className="relative h-10 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-full" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
            style={{ transform: 'rotate(180deg)' }}
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-white"
          ></path>
        </svg>
      </div>
      
      <div className="py-8">
        <motion.div 
          className="container-custom"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
            {/* Logo & info - 4 columns */}
            <motion.div 
              variants={itemVariants}
              className="md:col-span-4"
            >
              <button 
                onClick={() => handleNavigation("/")}
                className="logo-container group flex items-center gap-3 mb-4"
              >
                <motion.div 
                  className="relative w-16 h-16"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Image
                    src="/images/circle-logo.jpg"
                    alt="Mohalla Paatshala Logo"
                    fill
                    className="object-contain"
                    priority
                    sizes="(max-width: 768px) 48px, 56px"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-2xl font-semibold text-[rgb(12,45,72)]">
                    Mohalla Paatshala
                  </span>
                  <span className="text-sm text-gray-500">
                    Empowering through education
                  </span>
                </div>
              </button>
              
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                A government registered NGO, empowering children through quality education and creating brighter futures. Join us in our mission!
              </p>
              
              <div className="flex items-center gap-4">
                <motion.a 
                  href="https://www.instagram.com/mohalla.paatshala/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#E1306C] transition-colors"
                >
                  <FiInstagram size={18} />
                </motion.a>
                <motion.a 
                  href="https://www.linkedin.com/company/mohalla-paatshala-foundation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#0077B5] transition-colors"
                >
                  <FiLinkedin size={18} />
                </motion.a>
              </div>
            </motion.div>
            
            {/* Quick Links - 4 columns (2 sections of 2 columns each) */}
            <motion.div variants={itemVariants} className="md:col-span-4">
              <div className="grid grid-cols-2 gap-6">
                {sections.map((section, idx) => (
                  <div key={idx}>
                    <h3 className="text-base font-semibold mb-3 text-gray-800 relative">
                      {section.title}
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "1.5rem" }}
                        viewport={{ once: true }}
                        className="absolute -bottom-1 left-0 h-0.5 bg-[var(--secondary)] rounded-full"
                      />
                    </h3>
                    <ul className="space-y-2">
                      {section.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <button 
                            onClick={() => handleNavigation(link.href)}
                            className="text-gray-600 hover:text-[var(--primary)] transition-colors text-sm group flex items-center"
                            onMouseEnter={() => setHoveredLink(`${section.title}-${link.name}`)}
                            onMouseLeave={() => setHoveredLink(null)}
                          >
                            <motion.span 
                              animate={hoveredLink === `${section.title}-${link.name}` ? { x: 3 } : { x: 0 }}
                              className="inline-block"
                            >
                              <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                className={`h-2.5 w-2.5 mr-1.5 transition-colors ${
                                  hoveredLink === `${section.title}-${link.name}` 
                                    ? "text-[var(--primary)]" 
                                    : "text-gray-400"
                                }`} 
                                viewBox="0 0 20 20" 
                                fill="currentColor"
                              >
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                            </motion.span>
                            {link.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* Contact Info - 4 columns */}
            <motion.div variants={itemVariants} className="md:col-span-4">
              <h3 className="text-base font-semibold mb-3 text-gray-800 relative">
                Contact Us
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "1.5rem" }}
                  viewport={{ once: true }}
                  className="absolute -bottom-1 left-0 h-0.5 bg-[var(--secondary)] rounded-full"
                />
              </h3>
              
              <ul className="space-y-3">
                <li>
                  <motion.div 
                    whileHover={{ x: 2 }}
                    className="flex items-start gap-2 group"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">House no. 3/900, Head Post office Road, Guna 473001, INDIA</p>
                    </div>
                  </motion.div>
                </li>
                
                <li>
                  <motion.a 
                    href="mailto:info@mohallapaatshala.org"
                    whileHover={{ x: 2 }}
                    className="flex items-start gap-2 group"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-gray-600 text-sm">Email</span>
                      <p className="text-[var(--primary)] group-hover:text-[var(--primary-dark)] transition-colors">info@mohallapaatshala.org</p>
                    </div>
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          </div>
          
          {/* Bottom Footer */}
          <motion.div 
            variants={itemVariants}
            className="border-t border-gray-200 pt-4"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-center md:text-left">
              <p className="text-xs text-gray-500">
                {currentYear} Mohalla Paatshala Foundation. All rights reserved.
              </p>
              
              <p className="text-xs text-gray-500">
                CIN- U80902DL2021NPL381343
              </p>
              
              <div className="flex space-x-4 text-xs">
                <button 
                  onClick={() => handleNavigation("/privacy")}
                  className="text-gray-500 hover:text-[var(--primary)] transition-colors"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => handleNavigation("/terms")}
                  className="text-gray-500 hover:text-[var(--primary)] transition-colors"
                >
                  Terms of Service
                </button>
              </div>
            </div>
            
            <motion.p 
              className="text-xs text-gray-400 text-center mt-2"
              animate={{ 
                opacity: [0.6, 1, 0.6],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Designed and Developed by{" "}
              <a 
                href="https://algodream.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="font-medium text-[var(--primary)] hover:text-[var(--secondary)] transition-colors"
              >
                Team ADTS
              </a>
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Bottom wave divider */}
      <div className="relative h-8">
        <svg className="absolute top-0 w-full h-full" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-white"
          ></path>
        </svg>
      </div>
    </footer>
  );
};

export default ModernFooter;