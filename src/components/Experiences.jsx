import { motion } from 'framer-motion'
import { Utensils, Waves, Dumbbell, Hotel } from 'lucide-react'

const experiences = [
  {
    id: "dining",
    title: "The Blue Nile Restaurant",
    category: "FINE DINING",
    icon: Utensils,
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1000",
    description: "An exceptional culinary journey blending local Ethiopian flavors with international fine dining. Under the guidance of our Michelin-starred chef, every dish becomes a masterpiece of taste and presentation, served in a candlelit atmosphere overlooking the Addis Ababa skyline.",
    amenities: ["Sommelier Service", "Private Tasting Rooms", "Live Jazz Evenings", "Ethio-Modern Fusion Menu"]
  },
  {
    id: "pool",
    title: "The Onyx Heated Pool",
    category: "SWIMMING POOL",
    icon: Waves,
    img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1000",
    description: "Suspended high above the city, our heated infinity pool is a serene oasis. Flanked by luxury private cabanas and a premium cocktail bar, the pool offers a majestic space to relax at sunset while enjoying panoramic vistas of Addis Ababa.",
    amenities: ["Heated Water", "Private Cabanas", "Poolside Cocktail Bar", "Complimentary Valet Spa Towels"]
  },
  {
    id: "gym",
    title: "Serenity Spa & Fitness",
    category: "WELLNESS & GYM",
    icon: Dumbbell,
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000",
    description: "Restore balance to mind and body in our state-of-the-art wellness club. Featuring advanced Italian cardiovascular equipment, personal trainers, thermal suites, and custom therapeutic treatments combining traditional East-African herbs.",
    amenities: ["Technogym Equipment", "Swedish & Hot Stone Massage", "Finnish Sauna & Steam Rooms", "Personal Nutritionists"]
  },
  {
    id: "lobby",
    title: "The Grand Coffee Lobby",
    category: "LOBBY LOUNGE",
    icon: Hotel,
    img: "https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?auto=format&fit=crop&q=80&w=1000",
    description: "Step into a breathtaking entrance hall designed with vaulted marble ceilings and hand-woven Ethiopian tapestries. Home to our exclusive daily traditional coffee ceremony, the lobby is the perfect meeting spot for afternoon high tea or vintage spirits.",
    amenities: ["Daily Coffee Ceremony", "Luxury Concierge", "High Tea & Spirits Bar", "Traditional Ethiopian Art Gallery"]
  }
]

export default function Experiences() {
  return (
    <div id="experiences" className="py-24 bg-[#080B11] border-t border-gold/10 relative overflow-hidden">
      {/* Decorative Golden Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xs md:text-sm font-sans tracking-[0.4em] text-gold uppercase"
          >
            The Art of Living
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-5xl font-serif mt-3 text-white tracking-wide font-semibold"
          >
            Curated Hotel Experiences
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-16 h-[1px] bg-gold mx-auto mt-6"
          />
        </div>

        {/* Experiences List */}
        <div className="space-y-32">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon
            const isEven = idx % 2 === 0
            
            return (
              <div 
                key={exp.id} 
                className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center justify-between ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Image Section with hover zooms and scroll-reveals */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="w-full lg:w-1/2 group"
                >
                  <div className="relative overflow-hidden rounded-lg aspect-[4/3] border border-gold/10 shadow-xl shadow-black/40">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500 z-10" />
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6, ease: 'easeInOut' }}
                      src={exp.img} 
                      alt={exp.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Text Description Section */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                  className="w-full lg:w-1/2 flex flex-col align-left"
                >
                  <div className="flex items-center gap-3 text-gold text-xs tracking-[0.3em] font-sans font-bold">
                    <Icon className="w-4 h-4 text-gold/80" />
                    <span>{exp.category}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-serif font-semibold text-white tracking-wide mt-3 mb-6">
                    {exp.title}
                  </h3>

                  <p className="text-slate-300 font-sans font-light leading-relaxed mb-8 text-sm md:text-base">
                    {exp.description}
                  </p>

                  {/* Bullet features */}
                  <div className="grid grid-cols-2 gap-4">
                    {exp.amenities.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs font-sans tracking-wider text-slate-400">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>

      </div>
    </div>
  )
}
