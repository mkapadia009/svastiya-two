import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChoose } from './components/WhyChoose';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { InvestmentAdvisory } from './components/InvestmentAdvisory';
import { CorporateServices } from './components/CorporateServices';
import { AboutUs } from './components/AboutUs';
import { KnowledgeHub } from './components/KnowledgeHub';
import { ContactUs } from './components/ContactUs';
import { IntroVideo } from './components/IntroVideo';
import { AllDeals } from './components/AllDeals';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const PageTransition: React.FC<React.PropsWithChildren> = ({ children }) => {
  // Cast motion.div to any to handle potential type definition mismatches in the environment
  const MotionDiv = motion.div as any;
  
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {children}
    </MotionDiv>
  );
};

const HomePage = () => (
  <>
    <Hero />
    <Services />
    <WhyChoose />
    <CTA />
  </>
);

const App: React.FC = () => {
  const location = useLocation();
  
  // Initialize showIntro synchronously.
  // FOR TESTING: Always returning true to ensure video plays on every refresh.
  const [showIntro, setShowIntro] = useState(true);
  
  // Theme State Logic
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        // Changed default from 'dark' to 'light'
        return localStorage.getItem('theme') || 'light'; 
      } catch (e) {
        return 'light';
      }
    }
    return 'light';
  });

  const handleIntroComplete = () => {
    setShowIntro(false);
    // Session storage setting is skipped for testing to allow refresh replay
  };

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      {/* Intro Video Overlay */}
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroVideo key="intro" onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      {/* Main App Content */}
      <div 
        className={`min-h-screen bg-background selection:bg-primary selection:text-background flex flex-col transition-opacity duration-700 ${showIntro ? 'h-screen overflow-hidden opacity-0' : 'opacity-100'}`}
        aria-hidden={showIntro}
      >
        <ScrollToTop />
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route 
                path="/" 
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                } 
              />
              <Route 
                path="/home" 
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                } 
              />
              <Route 
                path="/investment" 
                element={
                  <PageTransition>
                    <InvestmentAdvisory />
                  </PageTransition>
                } 
              />
              <Route 
                path="/corporate" 
                element={
                  <PageTransition>
                    <CorporateServices />
                  </PageTransition>
                } 
              />
              <Route 
                path="/about" 
                element={
                  <PageTransition>
                    <AboutUs />
                  </PageTransition>
                } 
              />
              <Route 
                path="/hub" 
                element={
                  <PageTransition>
                    <KnowledgeHub />
                  </PageTransition>
                } 
              />
              <Route 
                path="/deals" 
                element={
                  <PageTransition>
                    <AllDeals />
                  </PageTransition>
                } 
              />
              <Route 
                path="/contact" 
                element={
                  <PageTransition>
                    <ContactUs />
                  </PageTransition>
                } 
              />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;