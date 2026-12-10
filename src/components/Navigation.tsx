// ============================================
// Navigation.tsx
// That way ->
// ============================================

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Orbit } from "lucide-react";
import { Logo } from '../components/Logo';
import { PortfolioButton } from '../components/Button';
import { contact } from '../data/portfolioData';

const navItems = [
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "principles", label: "Principles" },
  { id: "community", label: "Community" },
  { id: "myArt", label: "My Art" },
  { id: "contact", label: "Contact" },
];

export const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(""); // Track the active ID

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);

  // Intersection Observer for the active state
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Trigger when section is in the middle 20% of screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });

      // Clear selection if we are back at the very top (Hero)
      if (window.scrollY < 100) setActiveSection("");
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sectionsToObserve = [...navItems.map(({ id }) => id), "hero"];

    sectionsToObserve.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 
        ${scrolled ? "py-3 nav-glass" : "py-5 nav-base"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <Logo onClick={() => scrollTo("hero")} 
            className={`transition-colors ${activeSection === "hero" ? "text-primary" : "text-white"}`}/>
          
          <ul className="hidden md:flex gap-4 lg:gap-8 list-none m-0 p-0">
            {navItems.map(({ id, label }) => (
              <li key={id} className="flex flex-col items-center">
                <button
                  onClick={() => scrollTo(id)}
                  className={`whitespace-nowrap text-xs font-semibold tracking-widest uppercase transition-all duration-200
                    ${activeSection === id ? "nav-link-active" : "text-alt nav-hover"}`}>
                  {label}
                </button>
                
                {/* The Thematic Marker */}
                {activeSection === id && (
                  <motion.div 
                    layoutId="activeMarker" // Framer Motion magic to slide the icon between links
                    className="text-primary mt-1">
                    <Orbit size={15} className="nav-icon-pulse" aria-hidden="true" />
                  </motion.div>
                )}
              </li>
            ))}
          </ul>

          <PortfolioButton size="sm"
            label={`${contact.heading1} ${contact.heading2}`} 
            href={contact.links[0].href}
            icon="calendar"
          />

          <button
            className="md:hidden text-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 border-b py-4 px-6 space-y-3 nav-glass"
          >
            {navItems.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`block w-full text-left py-4 text-xs font-semibold tracking-widest uppercase border-b border-white/5 
                    ${activeSection === id ? "nav-link-active" : "text-alt nav-hover"}`}>
                  {label}
                </button>
              ),
            )}
          </motion.div>
        )}
    </nav>
  );
};
