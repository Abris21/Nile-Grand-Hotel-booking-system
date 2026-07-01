import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, User, Compass, CheckCircle2, ArrowRight, ArrowLeft, Plus, Phone } from 'lucide-react'
import { API_BASE_URL } from '../config'

const upgradeOptions = [
  { id: 'shuttle', name: 'Luxury Airport VIP Shuttle (Addis Ababa Bole International)', price: 45 },
  { id: 'champagne', name: 'Chilled Champagne & Premium Truffles on arrival', price: 90 },
  { id: 'spa', name: 'Nile Grand Spa 60-Min massage credit', price: 75 }
]

export default function BookingForm({ rooms, selectedRoomId, onClose, onBookingSuccess }) {
  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [successBooking, setSuccessBooking] = useState(null)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    roomId: selectedRoomId || '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    upgrades: []
  })

  // If a room is pre-selected, select it in the form.
  useEffect(() => {
    if (selectedRoomId) {
      setFormData(prev => ({ ...prev, roomId: selectedRoomId }))
      setStep(2) // Skip room selection step if they preselected
    }
  }, [selectedRoomId])

  const selectedRoom = rooms.find(r => r.id === formData.roomId)

  // Calculations
  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 0
    const start = new Date(formData.checkIn)
    const end = new Date(formData.checkOut)
    const diff = end.getTime() - start.getTime()
    return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0
  }

  const nights = calculateNights()
  const basePrice = selectedRoom ? selectedRoom.price * nights : 0
  const upgradesPrice = formData.upgrades.reduce((acc, upgradeId) => {
    const item = upgradeOptions.find(opt => opt.id === upgradeId)
    return acc + (item ? item.price : 0)
  }, 0)
  const taxRate = 0.15 // 15% luxury service VAT
  const subtotal = basePrice + upgradesPrice
  const tax = subtotal * taxRate
  const total = subtotal + tax

  const handleNext = () => {
    setError('')
    if (step === 1 && !formData.roomId) {
      setError('Please select your suite to proceed.')
      return
    }
    if (step === 2) {
      if (!formData.checkIn || !formData.checkOut) {
        setError('Both Check-In and Check-Out dates are required.')
        return
      }
      if (nights <= 0) {
        setError('Check-Out date must be after the Check-In date.')
        return
      }
    }
    if (step === 3) {
      if (!formData.guestName.trim()) {
        setError('Please enter your full name.')
        return
      }
      if (!formData.guestEmail.trim() || !formData.guestEmail.includes('@')) {
        setError('Please enter a valid email address.')
        return
      }
      if (!formData.guestPhone.trim() || formData.guestPhone.trim().length < 7) {
        setError('Please enter a valid phone number.')
        return
      }
    }
    setStep(prev => prev + 1)
  }

  const handleBack = () => {
    setError('')
    setStep(prev => prev - 1)
  }

  const handleUpgradeToggle = (upgradeId) => {
    setFormData(prev => {
      const alreadySelected = prev.upgrades.includes(upgradeId)
      const updated = alreadySelected
        ? prev.upgrades.filter(id => id !== upgradeId)
        : [...prev.upgrades, upgradeId]
      return { ...prev, upgrades: updated }
    })
  }

  const handleSubmit = async () => {
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch(`${API_BASE_URL}/api/booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: formData.roomId,
          guestName: formData.guestName,
          guestEmail: formData.guestEmail,
          guestPhone: formData.guestPhone,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          guests: formData.guests
        })
      })

      const data = await res.json()
      if (res.ok) {
        setSuccessBooking(data)
        onBookingSuccess()
      } else {
        setError(data.error || 'Server error creating booking.')
      }
    } catch (err) {
      setError('Connection failed. Is the backend server running?')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Main Drawer Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-xl h-full bg-luxury-black border-l border-gold/15 shadow-gold-glow-lg flex flex-col justify-between z-10 overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="p-6 md:p-8 border-b border-gold/10 flex justify-between items-center bg-luxury-charcoal/80 backdrop-blur-md">
          <div>
            <span className="text-[9px] tracking-[0.3em] text-gold uppercase font-sans font-bold">RESERVATIONS DESK</span>
            <h2 className="text-xl font-serif text-white font-semibold mt-1">Book Your Sanctuary</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/40 text-slate-400 hover:text-gold transition-colors border border-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Tracker (If not Success) */}
        {!successBooking && (
          <div className="px-8 pt-6 pb-2">
            <div className="flex justify-between items-center relative mb-2">
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-slate-800 -z-10" />
              <div 
                className="absolute left-0 top-1/2 h-[1px] bg-gold -z-10 transition-all duration-300"
                style={{ width: `${((step - 1) / 3) * 100}%` }}
              />
              {[1, 2, 3, 4].map(s => (
                <div 
                  key={s} 
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-sans text-xs font-semibold border ${
                    step >= s 
                      ? 'bg-gold text-black border-gold' 
                      : 'bg-luxury-black text-slate-500 border-slate-800'
                  } transition-colors duration-300`}
                >
                  {s}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[9px] tracking-wider text-slate-400 font-sans uppercase font-bold px-1">
              <span>Suite</span>
              <span>Dates</span>
              <span>Details</span>
              <span>Confirm</span>
            </div>
          </div>
        )}

        {/* Form Body / Step Views */}
        <div className="flex-grow p-6 md:p-8 overflow-y-auto">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded bg-rose-950/60 border border-rose-500/25 text-rose-300 text-xs font-sans"
            >
              {error}
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {successBooking ? (
              /* Success Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center justify-center h-full"
              >
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-6" />
                <span className="text-[10px] tracking-[0.3em] text-emerald-400 font-sans font-bold uppercase">RESERVATION REQUESTED</span>
                <h3 className="text-3xl font-serif text-white font-semibold mt-2 mb-4">Request Received</h3>
                <p className="text-slate-300 font-sans font-light leading-relaxed max-w-sm text-xs md:text-sm mb-6">
                  Thank you, <span className="font-semibold text-white">{successBooking.guestName}</span>. Your booking request is currently pending approval. We will contact you at <span className="font-semibold text-white">{successBooking.guestEmail}</span> shortly.
                </p>

                <div className="glassmorphism p-6 rounded w-full max-w-xs text-left text-xs space-y-3 font-sans">
                  <div className="flex justify-between border-b border-gold/10 pb-2">
                    <span className="text-slate-400">Reference ID:</span>
                    <span className="font-semibold text-gold tracking-widest">{successBooking.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Suite:</span>
                    <span className="text-white">{successBooking.roomName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Arrival:</span>
                    <span className="text-white">{successBooking.checkIn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Departure:</span>
                    <span className="text-white">{successBooking.checkOut}</span>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="mt-8 bg-slate-900 border border-gold/30 hover:border-gold hover:text-gold text-slate-300 px-8 py-3 rounded font-sans tracking-widest text-xs font-semibold uppercase transition-colors"
                >
                  Close desk
                </button>
              </motion.div>
            ) : (
              /* Step Views */
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {step === 1 && (
                  /* Step 1: Select Room */
                  <div className="space-y-4">
                    <span className="text-xs font-sans tracking-widest text-gold uppercase font-semibold">Step 1: Select Residence</span>
                    <div className="space-y-4">
                      {rooms.map(room => (
                        <div
                          key={room.id}
                          onClick={() => room.availability && setFormData(prev => ({ ...prev, roomId: room.id }))}
                          className={`flex items-center gap-4 p-4 border rounded cursor-pointer transition-all duration-300 ${
                            !room.availability 
                              ? 'opacity-40 cursor-not-allowed border-slate-900 bg-slate-950/20' 
                              : formData.roomId === room.id
                                ? 'border-gold bg-luxury-goldBg/40 shadow-gold-glow'
                                : 'border-gold/10 bg-luxury-charcoal hover:border-gold/35'
                          }`}
                        >
                          <img src={room.img} alt={room.name} className="w-16 h-16 object-cover rounded" />
                          <div className="flex-grow">
                            <h4 className="font-serif text-sm font-semibold text-white">{room.name}</h4>
                            <p className="text-xs text-gold/80 font-sans mt-0.5">${room.price} / night</p>
                          </div>
                          <div className="text-[10px] tracking-wider uppercase font-semibold text-slate-400 font-sans">
                            {room.availability ? 'Select' : 'Booked'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  /* Step 2: Choose Dates */
                  <div className="space-y-5">
                    <span className="text-xs font-sans tracking-widest text-gold uppercase font-semibold">Step 2: Dates & Occupancy</span>
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-slate-400 uppercase font-sans font-bold">Check-In Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gold/75" />
                        <input
                          type="date"
                          value={formData.checkIn}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setFormData(prev => ({ ...prev, checkIn: e.target.value }))}
                          className="w-full p-3 pl-11 rounded bg-luxury-charcoal border border-gold/15 text-white text-sm focus:border-gold outline-none font-sans"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-slate-400 uppercase font-sans font-bold">Check-Out Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gold/75" />
                        <input
                          type="date"
                          value={formData.checkOut}
                          min={formData.checkIn || new Date().toISOString().split('T')[0]}
                          onChange={(e) => setFormData(prev => ({ ...prev, checkOut: e.target.value }))}
                          className="w-full p-3 pl-11 rounded bg-luxury-charcoal border border-gold/15 text-white text-sm focus:border-gold outline-none font-sans"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-slate-400 uppercase font-sans font-bold">Guests Count</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gold/75" />
                        <select
                          value={formData.guests}
                          onChange={(e) => setFormData(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                          className="w-full p-3 pl-11 rounded bg-luxury-charcoal border border-gold/15 text-white text-sm focus:border-gold outline-none font-sans appearance-none"
                        >
                          {[1, 2, 3, 4].map(g => (
                            <option key={g} value={g} className="bg-luxury-charcoal">{g} {g === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {nights > 0 && (
                      <div className="bg-luxury-goldBg/10 border border-gold/10 p-4 rounded text-xs font-sans text-slate-300 flex justify-between items-center mt-4">
                        <span>Duration of Stay:</span>
                        <span className="font-semibold text-gold">{nights} {nights === 1 ? 'Night' : 'Nights'}</span>
                      </div>
                    )}
                  </div>
                )}

                {step === 3 && (
                  /* Step 3: Details & Upgrades */
                  <div className="space-y-6">
                    <span className="text-xs font-sans tracking-widest text-gold uppercase font-semibold">Step 3: Personal Information & Upgrades</span>

                    <div className="space-y-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] tracking-widest text-slate-400 uppercase font-sans font-bold">Full Name</label>
                        <input
                          type="text"
                          placeholder="e.g. John Doe"
                          value={formData.guestName}
                          onChange={(e) => setFormData(prev => ({ ...prev, guestName: e.target.value }))}
                          className="w-full p-3 rounded bg-luxury-charcoal border border-gold/15 text-white text-sm focus:border-gold outline-none font-sans"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] tracking-widest text-slate-400 uppercase font-sans font-bold">Email Address</label>
                        <input
                          type="email"
                          placeholder="e.g. john@luxury.com"
                          value={formData.guestEmail}
                          onChange={(e) => setFormData(prev => ({ ...prev, guestEmail: e.target.value }))}
                          className="w-full p-3 rounded bg-luxury-charcoal border border-gold/15 text-white text-sm focus:border-gold outline-none font-sans"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] tracking-widest text-slate-400 uppercase font-sans font-bold">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gold/75" />
                          <input
                            type="tel"
                            placeholder="e.g. +251 91 234 5678"
                            value={formData.guestPhone}
                            onChange={(e) => setFormData(prev => ({ ...prev, guestPhone: e.target.value }))}
                            className="w-full p-3 pl-11 rounded bg-luxury-charcoal border border-gold/15 text-white text-sm focus:border-gold outline-none font-sans"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Premium Upgrades */}
                    <div>
                      <span className="text-[10px] tracking-[0.2em] text-gold font-sans font-bold uppercase block mb-3">Optional VIP Upgrades</span>
                      <div className="space-y-3">
                        {upgradeOptions.map(opt => (
                          <div
                            key={opt.id}
                            onClick={() => handleUpgradeToggle(opt.id)}
                            className={`flex items-center justify-between p-3.5 border rounded cursor-pointer transition-all ${
                              formData.upgrades.includes(opt.id)
                                ? 'border-gold bg-luxury-goldBg/25'
                                : 'border-gold/5 bg-luxury-charcoal/30 hover:border-gold/15'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 border flex items-center justify-center rounded-sm ${
                                formData.upgrades.includes(opt.id) 
                                  ? 'bg-gold border-gold text-black' 
                                  : 'border-gold/30 text-transparent'
                              }`}>
                                <Plus className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-xs text-slate-300 font-sans">{opt.name}</span>
                            </div>
                            <span className="text-xs text-gold font-sans font-semibold">+${opt.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  /* Step 4: Invoice Summary & Confirm */
                  <div className="space-y-6">
                    <span className="text-xs font-sans tracking-widest text-gold uppercase font-semibold">Step 4: Reservation Summary</span>

                    {selectedRoom && (
                      <div className="glassmorphism p-6 rounded font-sans space-y-4">
                        {/* Selected Room Header */}
                        <div className="flex gap-4 border-b border-gold/10 pb-4">
                          <img src={selectedRoom.img} alt={selectedRoom.name} className="w-16 h-16 object-cover rounded" />
                          <div>
                            <h4 className="font-serif text-sm font-semibold text-white">{selectedRoom.name}</h4>
                            <p className="text-[10px] tracking-wider text-slate-400 font-light mt-0.5">
                              {formData.guests} Guest(s) • {nights} Night(s)
                            </p>
                            <p className="text-[10px] text-gold/80 mt-0.5">
                              Arrival: {formData.checkIn} | Departure: {formData.checkOut}
                            </p>
                          </div>
                        </div>

                        {/* Invoice Items */}
                        <div className="text-xs space-y-2.5">
                          <div className="flex justify-between text-slate-400">
                            <span>Base Stay (${selectedRoom.price} x {nights} nights)</span>
                            <span className="text-white">${basePrice}</span>
                          </div>
                          
                          {formData.upgrades.length > 0 && (
                            <div className="flex justify-between text-slate-400">
                              <span>VIP Upgrade Packages</span>
                              <span className="text-white">${upgradesPrice}</span>
                            </div>
                          )}

                          <div className="flex justify-between text-slate-400">
                            <span>Subtotal</span>
                            <span className="text-white">${subtotal}</span>
                          </div>

                          <div className="flex justify-between text-slate-400">
                            <span>Luxury Service VAT (15%)</span>
                            <span className="text-white">${tax.toFixed(2)}</span>
                          </div>

                          <div className="flex justify-between border-t border-gold/15 pt-3 text-sm font-semibold">
                            <span className="text-gold uppercase tracking-wider">Estimated Total</span>
                            <span className="text-gold">${total.toFixed(2)}</span>
                          </div>
                        </div>

                        {/* Guest info card */}
                        <div className="border-t border-gold/5 pt-4 text-[11px] text-slate-400 space-y-1">
                          <div>Guest Name: <span className="text-white font-medium">{formData.guestName}</span></div>
                          <div>Contact Email: <span className="text-white font-medium">{formData.guestEmail}</span></div>
                          <div>Phone Number: <span className="text-white font-medium">{formData.guestPhone}</span></div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Drawer Footer Actions (If not success screen) */}
        {!successBooking && (
          <div className="p-6 md:p-8 border-t border-gold/10 bg-luxury-charcoal/80 flex gap-4">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex items-center justify-center gap-2 border border-gold/30 hover:border-gold text-slate-300 hover:text-gold px-5 py-3 rounded font-sans tracking-widest text-xs font-semibold uppercase transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            )}
            
            {step < 4 ? (
              <button
                onClick={handleNext}
                className="flex-grow flex items-center justify-center gap-2 bg-gold text-black py-3 rounded font-sans tracking-widest text-xs font-semibold uppercase hover:brightness-110 transition-all duration-300"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-grow flex items-center justify-center gap-2 bg-gradient-to-r from-gold-dark to-gold text-black py-3 rounded font-sans tracking-widest text-xs font-semibold uppercase hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
              >
                {submitting ? (
                  <div className="w-4 h-4 border border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>Confirm Stay Request</>
                )}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  )
}
