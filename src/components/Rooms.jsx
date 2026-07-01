import { useState } from 'react'
import { motion } from 'framer-motion'
import RoomModal from './RoomModal'
import { Check, X, ArrowRight } from 'lucide-react'

export default function Rooms({ rooms, loading, onBookRoom }) {
  const [selected, setSelected] = useState(null)

  return (
    <div id="rooms" className="px-6 py-24 bg-luxury-black max-w-7xl mx-auto md:px-12 relative border-t border-gold/5">
      {/* Golden Ambient Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 relative z-10">
        <div>
          <span className="text-xs md:text-sm font-sans tracking-[0.4em] text-gold uppercase font-bold">
            Luxury Accommodation
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-white tracking-wide font-semibold">
            Residences & Suites
          </h2>
        </div>
        <div className="h-[1px] flex-grow bg-gold/10 mx-8 hidden md:block" />
        <p className="text-slate-400 font-sans font-light max-w-xs text-xs md:text-sm leading-relaxed">
          Each sanctuary is a masterpiece of design, combining absolute privacy, local artisan craftsmanship, and five-star bespoke amenities.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-sans tracking-widest text-gold/80">REVEALING SUITES...</span>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative border border-gold/10 bg-luxury-charcoal/45 backdrop-blur-sm rounded overflow-hidden cursor-pointer flex flex-col justify-between h-[420px] transition-all duration-300 hover:shadow-gold-glow hover:border-gold/30"
              onClick={() => setSelected(room)}
            >
              {/* Image Container with Hover zoom */}
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                <img 
                  src={room.img} 
                  alt={room.name} 
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                
                {/* Availability Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className={`flex items-center gap-1 text-[9px] tracking-widest font-semibold uppercase px-2.5 py-1 rounded shadow-md font-sans ${
                    room.availability 
                      ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/20' 
                      : 'bg-rose-950/90 text-rose-400 border border-rose-500/20'
                  }`}>
                    {room.availability ? (
                      <><Check className="w-2.5 h-2.5 text-emerald-400" /> Available</>
                    ) : (
                      <><X className="w-2.5 h-2.5 text-rose-400" /> Booked</>
                    )}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-serif font-semibold text-white tracking-wide group-hover:text-gold transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-[10px] font-sans tracking-[0.2em] text-gold font-medium mt-1 uppercase">
                    From ${room.price} / NIGHT
                  </p>
                  <p className="text-xs text-slate-400 mt-3 font-sans line-clamp-3 font-light leading-relaxed">
                    {room.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-6 border-t border-gold/5 pt-4">
                  <span className="text-[10px] tracking-[0.2em] text-gold font-sans font-semibold group-hover:underline">
                    VIEW DETAILS
                  </span>
                  <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {selected && (
        <RoomModal 
          room={selected} 
          onClose={() => setSelected(null)} 
          onBookNow={(id) => {
            setSelected(null);
            onBookRoom(id);
          }}
        />
      )}
    </div>
  )
}
