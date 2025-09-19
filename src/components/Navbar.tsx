"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState("/");
  const router = useRouter();

  useEffect(() => {
    // Set initial path
    setCurrentPath(window.location.pathname);

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Listen for route changes
    const handleRouteChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Listen for custom navigation events from footer
    const handleCustomNavigation = (event: CustomEvent) => {
      setCurrentPath(event.detail.path);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("popstate", handleRouteChange);
    window.addEventListener("customNavigation", handleCustomNavigation as EventListener);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("popstate", handleRouteChange);
      window.removeEventListener("customNavigation", handleCustomNavigation as EventListener);
    };
  }, []);

  const navItems = [
    { name: "HOME", href: "/" },
    { name: "ABOUT US", href: "/about-us" },
    { name: "CENTERS", href: "/centers" },
    { name: "GET INVOLVED", href: "/get-involved" },
  ];

  const isActive = (href: string) => {
    return currentPath === href;
  };

  const handleNavClick = (href: string) => {
    setCurrentPath(href);
    // Dispatch custom event to sync with footer
    window.dispatchEvent(new CustomEvent('customNavigation', { detail: { path: href } }));
    router.push(href);
  };

  // Animation variants
  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const logoVariants = {
    normal: { scale: 1 },
    hover: { 
      scale: 1.05, 
      transition: { 
        type: "spring", 
        stiffness: 300 
      } 
    }
  };

  const navItemVariants = {
    hover: { 
      scale: 1.1, 
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      transition: { 
        type: "spring", 
        stiffness: 300 
      }
    }
  };

  const donateButtonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      boxShadow: "0px 0px 12px rgba(255, 255, 255, 0.5)"
    },
    tap: { scale: 0.95 }
  };

  return (
    <>
      <motion.nav 
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'bg-[var(--primary)]/95' : 'bg-[var(--primary)]'} shadow-lg backdrop-blur-sm ${isScrolled ? 'py-2' : 'py-2'} transition-all duration-300`}
      >
        <div className="container-custom flex justify-between items-center">
          <Link href="/" className="logo-container group" onClick={() => handleNavClick("/")}>
            <motion.div 
              variants={logoVariants}
              initial="normal"
              whileHover="hover"
              className="relative w-12 h-12 md:w-14 md:h-14 logo-image transition-transform duration-300"
            >
              <Image
                src="/images/circle-logo.jpg"
                alt="Mohalla Paatshala Logo"
                width={56}
                height={56}
                className="object-contain"
                priority
              />
            </motion.div>
            <div className="logo-text">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="logo-title text-lg md:text-xl tracking-wide font-semibold text-white"
              >
                Mohalla Paatshala
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="logo-subtitle text-xs md:text-sm tracking-wide font-light text-white/80"
              >
                Empowering through education
              </motion.div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              >
                <motion.div
                  variants={navItemVariants}
                  whileHover="hover"
                  whileTap={{ scale: 0.95 }}
                >
                  <button 
                    onClick={() => handleNavClick(item.href)}
                    className={`relative font-medium text-sm tracking-wider px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive(item.href) 
                        ? "text-white font-semibold" 
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                    {/* Simple active indicator - clean underline */}
                    {isActive(item.href) && (
                      <motion.div
                        layoutId="activeNavTab"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white rounded-full"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    )}
                  </button>
                </motion.div>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <motion.div
                variants={donateButtonVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="relative overflow-hidden"
              >
                <motion.span
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 1.5,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full pointer-events-none"
                />
                <button 
                  onClick={() => handleNavClick("/donate")}
                  className="bg-[var(--secondary)] text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-[var(--secondary-dark)] transition-all flex items-center shadow-lg hover:shadow-xl transform duration-200 ml-2 relative z-10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                  </svg>
                  DONATE
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-white focus:outline-none hover:bg-white/10 p-1.5 rounded-lg transition-colors duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
              <FiX className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
              <FiMenu className="h-5 w-5" />
                </motion.div>
            )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>
      
      {/* Mobile Menu - Full Screen Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 32px) 32px)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 32px) 32px)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 32px) 32px)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="md:hidden fixed inset-0 bg-[var(--primary)]/98 backdrop-blur-md z-40 flex flex-col"
            style={{ paddingTop: '4rem' }}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="container-custom flex flex-col py-6 h-full"
            >
              <div className="flex flex-col space-y-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + (index * 0.1) }}
                  >
                    <motion.div
                      whileHover={{ 
                        x: 10, 
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        transition: { type: "spring", stiffness: 300 }
                      }}
                      whileTap={{ scale: 0.95 }}
                  >
                    <button
                      onClick={() => {
                        handleNavClick(item.href);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`relative text-white text-lg font-bold py-3 px-4 block rounded-lg transition-all duration-300 w-full text-left ${
                        isActive(item.href) 
                          ? "font-bold" 
                          : "hover:bg-white/10"
                      }`}
                    >
                      {item.name}
                      {/* Simple mobile active indicator */}
                      {isActive(item.href) && (
                        <motion.div
                          className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"
                          initial={{ opacity: 0, scaleY: 0 }}
                          animate={{ opacity: 1, scaleY: 1 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      )}
                    </button>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                className="mt-8"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden"
                >
                  <motion.span
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 1.5,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                <button
                  onClick={() => {
                    handleNavClick("/donate");
                    setIsMobileMenuOpen(false);
                  }}
                    className="bg-[var(--secondary)] w-full text-center flex items-center justify-center gap-2 py-3 text-white text-base font-medium rounded-lg shadow-lg hover:bg-[var(--secondary-dark)] transition-all duration-300 relative z-10"
                >
                    <motion.svg 
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "loop"
                      }}
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      strokeWidth={1.5} 
                      stroke="currentColor" 
                      className="w-5 h-5"
                    >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                    </motion.svg>
                  DONATE NOW
                </button>
                </motion.div>
              </motion.div>
              
              <div className="mt-auto">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.6 }}
                  className="text-white/70 text-xs text-center"
                >
                  <motion.p
                    animate={{ 
                      opacity: [0.7, 1, 0.7] 
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity 
                    }}
                  >
                    2025 Mohalla Paatshala Foundation
                  </motion.p>
                  <motion.p 
                    animate={{ 
                      opacity: [0.7, 1, 0.7] 
                    }}
                    transition={{ 
                      duration: 4, 
                      delay: 2,
                      repeat: Infinity 
                    }}
                    className="mt-1"
                  >
                    Empowering children through education
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;