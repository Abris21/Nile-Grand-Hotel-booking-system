import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { KeyRound, Menu, X, Compass, BedDouble, Calendar, Home } from 'lucide-react'

export default function Navbar({ view, setView, onBookClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-4 bg-[#080B11]/90 backdrop-blur-md border-b border-gold/10 shadow-gold-glow/5' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex flex-col cursor-pointer"
          onClick={() => { setView('hotel'); setMobileMenuOpen(false); }}
        >
          <span className="text-xl md:text-2xl font-serif tracking-[0.2em] font-semibold text-white uppercase">
            Nile <span className="gold-gradient-text">Grand</span>
          </span>
          <span className="text-[9px] tracking-[0.4em] text-gold uppercase -mt-1 font-sans">
            Ethiopia
          </span>
        </div>

        {/* Desktop Menu */}
        {view === 'hotel' ? (
          <div className="hidden md:flex items-center gap-8 text-sm font-sans tracking-widest text-slate-300">
            <a href="#rooms" className="hover:text-gold transition-colors duration-300 flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-gold/60" /> ROOMS
            </a>
            <a href="#experiences" className="hover:text-gold transition-colors duration-300 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-gold/60" /> EXPERIENCES
            </a>
            <button 
              onClick={() => onBookClick()}
              className="hover:text-gold transition-colors duration-300 flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4 text-gold/60" /> BOOK STAY
            </button>
            <button 
              onClick={() => setView('admin')}
              className="hover:text-gold transition-colors duration-300 flex items-center gap-1.5 text-xs text-gold/80 border border-gold/30 px-3 py-1 rounded bg-gold/5"
            >
              <KeyRound className="w-3.5 h-3.5" /> STAFF PORTAL
            </button>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-8 text-sm font-sans tracking-widest text-slate-300">
            <button 
              onClick={() => setView('hotel')}
              className="hover:text-gold transition-colors duration-300 flex items-center gap-1.5"
            >
              <Home className="w-4 h-4 text-gold" /> HOTEL WEBSITE
            </button>
          </div>
        )}

        {/* CTA Button */}
        <div className="hidden md:block">
          {view === 'hotel' ? (
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(200, 162, 74, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onBookClick()}
              className="bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black px-6 py-2.5 rounded font-sans tracking-widest text-xs font-semibold uppercase hover:brightness-110 transition-all duration-300"
            >
              Book Now
            </motion.button>
          ) : (
            <span className="text-xs tracking-widest text-gold border border-gold/30 bg-gold/5 px-4 py-2 rounded uppercase font-semibold">
              Reception Console
            </span>
          )}
        </div>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-200 hover:text-gold transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden w-full bg-[#080B11] border-b border-gold/10 px-6 py-6"
          >
            <div className="flex flex-col gap-6 text-sm tracking-widest font-sans font-medium text-slate-300">
              {view === 'hotel' ? (
                <>
                  <a 
                    href="#rooms" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-gold flex items-center gap-2"
                  >
                    <BedDouble className="w-4 h-4 text-gold" /> ROOMS
                  </a>
                  <a 
                    href="#experiences" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-gold flex items-center gap-2"
                  >
                    <Compass className="w-4 h-4 text-gold" /> EXPERIENCES
                  </a>
                  <button 
                    onClick={() => { setMobileMenuOpen(false); onBookClick(); }}
                    className="hover:text-gold text-left flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4 text-gold" /> BOOK STAY
                  </button>
                  <button 
                    onClick={() => { setMobileMenuOpen(false); setView('admin'); }}
                    className="hover:text-gold text-left flex items-center gap-2 text-gold/90"
                  >
                    <KeyRound className="w-4 h-4" /> STAFF PORTAL
                  </button>
                  <button
                    onClick={() => { setMobileMenuOpen(false); onBookClick(); }}
                    className="bg-gold text-black text-center py-3 rounded tracking-widest text-xs font-semibold uppercase mt-4"
                  >
                    Book Now
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => { setMobileMenuOpen(false); setView('hotel'); }}
                    className="hover:text-gold text-left flex items-center gap-2"
                  >
                    <Home className="w-4 h-4 text-gold" /> HOTEL WEBSITE
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
