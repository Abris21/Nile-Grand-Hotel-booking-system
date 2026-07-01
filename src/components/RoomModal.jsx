import { motion } from 'framer-motion'
import { X, BedDouble, Check, Sparkles, Ban } from 'lucide-react'

export default function RoomModal({ room, onClose, onBookNow }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Semi-transparent Dark Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        className="relative w-full max-w-3xl glassmorphism rounded-lg overflow-hidden shadow-gold-glow-lg z-10 flex flex-col md:flex-row h-auto max-h-[90vh] md:max-h-[600px]"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-1.5 rounded-full bg-black/50 text-slate-300 hover:text-gold transition-colors border border-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Room Image */}
        <div className="w-full md:w-1/2 relative h-48 md:h-full bg-slate-900">
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-transparent to-transparent z-10" />
          <img 
            src={room.img} 
            alt={room.name} 
            className="w-full h-full object-cover"
          />
          {/* Ambient Room Specs Overlay */}
          <div className="absolute bottom-6 left-6 z-20 hidden md:block">
            <span className="text-[10px] tracking-[0.3em] text-gold font-sans font-bold uppercase block mb-1">Exclusive Residency</span>
            <h3 className="text-2xl font-serif text-white font-semibold">{room.name}</h3>
          </div>
        </div>

        {/* Room Info */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Title & Price for Mobile/Layout */}
            <div className="md:hidden mb-4">
              <span className="text-[9px] tracking-[0.2em] text-gold font-sans font-bold uppercase block mb-1">Exclusive Residency</span>
              <h3 className="text-xl font-serif text-white font-semibold">{room.name}</h3>
            </div>

            <div className="flex items-baseline justify-between mb-4 border-b border-gold/10 pb-4">
              <span className="text-2xl font-serif text-gold font-medium">
                ${room.price}
                <span className="text-xs font-sans text-slate-400 tracking-wider font-light uppercase ml-1">/ Night</span>
              </span>
              
              <span className={`text-[10px] tracking-wider font-semibold uppercase font-sans ${
                room.availability ? 'text-emerald-400' : 'text-rose-400'
              }`}>
                {room.availability ? '• Available' : '• Fully Booked'}
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-300 font-sans text-xs md:text-sm font-light leading-relaxed mb-6">
              {room.description}
            </p>

            {/* Amenities Grid */}
            <div className="mb-8">
              <span className="text-[10px] tracking-[0.2em] text-gold font-sans font-semibold uppercase block mb-3">Residence Amenities</span>
              <div className="grid grid-cols-2 gap-3">
                {room.amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-400 font-sans">
                    <Check className="w-3.5 h-3.5 text-gold/80 flex-shrink-0" />
                    <span className="font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Button inside Modal */}
          <div>
            {room.availability ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBookNow(room.id)}
                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-gold-dark to-gold text-black py-3 rounded font-sans tracking-widest text-xs font-semibold uppercase hover:brightness-110 transition-all duration-300"
              >
                <Sparkles className="w-4 h-4 text-black" />
                Book This Room
              </motion.button>
            ) : (
              <button
                disabled
                className="flex items-center justify-center gap-2 w-full bg-slate-800 text-slate-500 py-3 rounded font-sans tracking-widest text-xs font-semibold uppercase cursor-not-allowed border border-white/5"
              >
                <Ban className="w-4 h-4" />
                Currently Booked
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
