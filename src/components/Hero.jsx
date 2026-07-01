import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Calendar } from 'lucide-react'

export default function Hero({ onBookClick }) {
  const containerRef = useRef(null)
  
  // Track scroll position of the hero container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // Transform outputs for parallax layers
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const yText = useTransform(scrollYProgress, [0, 1], ["0px", "100px"])

  return (
    <div 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Parallax Background Image */}
      <motion.div 
        style={{ 
          y: yBg,
          backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1920')"
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      >
        {/* Dark overlays to enhance text contrast and premium vibe */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-luxury-black/60 to-luxury-black" />
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Hero Content (Centered) */}
      <motion.div 
        style={{ y: yText, opacity: opacityText }}
        className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center"
      >
        {/* Subtitle */}
        <motion.span 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="text-xs md:text-sm font-sans font-semibold tracking-[0.4em] text-gold uppercase mb-4"
        >
          Welcome to Addis Ababa's Sanctuary
        </motion.span>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight font-semibold tracking-wide"
        >
          Experience Luxury <br />
          <span className="italic gold-gradient-text font-serif">in Ethiopia</span>
        </motion.h1>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.6 }}
          className="mt-6 text-sm md:text-lg text-slate-300 font-sans tracking-wide max-w-xl font-light leading-relaxed"
        >
          Indulge in a world-class sanctuary blending five-star sophistication with Ethiopia's rich heritage.
        </motion.p>

        {/* Booking CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.8 }}
          className="mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(200, 162, 74, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onBookClick}
            className="flex items-center gap-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black px-8 py-4 rounded font-sans tracking-widest text-xs font-semibold uppercase shadow-lg transition-all duration-300"
          >
            <Calendar className="w-4 h-4 text-black" />
            Book Your Stay
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Floating Animated Mouse Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        <span className="text-[9px] tracking-[0.3em] font-sans text-gold/80 uppercase">Scroll Down</span>
        <div className="w-[22px] h-[36px] border-2 border-gold/45 rounded-full p-1 flex justify-center">
          <motion.div 
            animate={{ 
              y: [0, 12, 0],
            }}
            transition={{ 
              duration: 1.8, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
            className="w-1.5 h-1.5 bg-gold rounded-full"
          />
        </div>
      </motion.div>
    </div>
  )
}
