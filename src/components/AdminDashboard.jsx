import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  KeyRound, LogOut, ShieldCheck, Users, CalendarCheck, TrendingUp,
  Check, X, Trash2, BedDouble, Loader2, Inbox, RefreshCw, Mail
} from 'lucide-react'
import { API_BASE_URL } from '../config'

const PASSCODE = '1234'

export default function AdminDashboard({ rooms, onRoomsChange, onExit }) {
  const [authed, setAuthed] = useState(false)
  const [passcode, setPasscode] = useState('')
  const [authError, setAuthError] = useState(false)

  const [bookings, setBookings] = useState([])
  const [loadingBookings, setLoadingBookings] = useState(true)
  const [busyId, setBusyId] = useState(null)

  const fetchBookings = async () => {
    setLoadingBookings(true)
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings`)
      if (res.ok) {
        const data = await res.json()
        setBookings(data.slice().reverse())
      }
    } catch (err) {
      console.error('Failed to fetch bookings:', err)
    } finally {
      setLoadingBookings(false)
    }
  }

  useEffect(() => {
    if (authed) fetchBookings()
  }, [authed])

  const handleLogin = (e) => {
    e.preventDefault()
    if (passcode === PASSCODE) {
      setAuthError(false)
      setAuthed(true)
    } else {
      setAuthError(true)
    }
  }

  const updateBookingStatus = async (id, status) => {
    setBusyId(id)
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      if (res.ok) {
        const updated = await res.json()
        setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)))
        onRoomsChange?.()
      }
    } catch (err) {
      console.error('Failed to update booking:', err)
    } finally {
      setBusyId(null)
    }
  }

  const deleteBooking = async (id) => {
    setBusyId(id)
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings/${id}`, {
        method: 'DELETE'
      })
      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b.id !== id))
      }
    } catch (err) {
      console.error('Failed to delete booking:', err)
    } finally {
      setBusyId(null)
    }
  }

  const toggleRoomAvailability = async (room) => {
    setBusyId(room.id)
    try {
      const res = await fetch(`${API_BASE_URL}/api/rooms/${room.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ availability: !room.availability })
      })
      if (res.ok) {
        onRoomsChange?.()
      }
    } catch (err) {
      console.error('Failed to update room availability:', err)
    } finally {
      setBusyId(null)
    }
  }

  // ---------- LOGIN SCREEN ----------
  if (!authed) {
    return (
      <div className="max-w-md mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border border-gold/10 bg-luxury-charcoal/60 backdrop-blur-sm rounded p-8 relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center mb-4">
              <KeyRound className="w-6 h-6 text-gold" />
            </div>
            <span className="text-xs font-sans tracking-[0.4em] text-gold uppercase font-bold">
              Staff Portal
            </span>
            <h2 className="text-2xl md:text-3xl font-serif mt-2 text-white tracking-wide font-semibold">
              Reception Console
            </h2>
            <p className="text-slate-400 font-sans font-light text-xs mt-3 leading-relaxed">
              Restricted access. Enter the staff passcode to manage bookings and room availability.
            </p>
          </div>

          <form onSubmit={handleLogin} className="relative z-10 flex flex-col gap-4">
            <input
              type="password"
              inputMode="numeric"
              value={passcode}
              onChange={(e) => { setPasscode(e.target.value); setAuthError(false) }}
              placeholder="Enter passcode"
              autoFocus
              className={`w-full bg-luxury-black/60 border rounded px-4 py-3 text-center text-lg tracking-[0.5em] font-sans text-white placeholder:text-slate-500 placeholder:tracking-normal placeholder:text-sm outline-none transition-colors ${
                authError ? 'border-rose-500/60' : 'border-gold/20 focus:border-gold/60'
              }`}
            />

            {authError && (
              <p className="text-rose-400 text-xs font-sans text-center -mt-1">
                Incorrect passcode. Please try again.
              </p>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: '0 0 15px rgba(200, 162, 74, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black px-6 py-3 rounded font-sans tracking-widest text-xs font-semibold uppercase hover:brightness-110 transition-all duration-300"
            >
              Unlock Console
            </motion.button>

            <button
              type="button"
              onClick={() => setAuthed(true)}
              className="text-[10px] font-sans tracking-[0.2em] text-slate-500 hover:text-gold transition-colors uppercase text-center mt-1"
            >
              Demo Bypass &rarr;
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  // ---------- DASHBOARD ----------
  const totalBookings = bookings.length
  const activeBookings = bookings.filter((b) => b.status === 'confirmed').length
  const pendingBookings = bookings.filter((b) => b.status === 'pending').length
  const occupiedRooms = rooms.filter((r) => !r.availability).length
  const occupancyRate = rooms.length ? Math.round((occupiedRooms / rooms.length) * 100) : 0

  const statusStyles = {
    pending: 'bg-amber-950/80 text-amber-300 border-amber-500/20',
    confirmed: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/20',
    rejected: 'bg-rose-950/80 text-rose-400 border-rose-500/20'
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs md:text-sm font-sans tracking-[0.4em] text-gold uppercase font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Staff Portal
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-white tracking-wide font-semibold">
            Reception Dashboard
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => { fetchBookings(); onRoomsChange?.() }}
            className="flex items-center gap-2 text-[10px] font-sans tracking-widest uppercase text-slate-300 border border-gold/10 hover:border-gold/30 hover:text-gold px-4 py-2.5 rounded transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
          <button
            onClick={() => { setAuthed(false); setPasscode(''); onExit?.() }}
            className="flex items-center gap-2 text-[10px] font-sans tracking-widest uppercase text-slate-300 border border-gold/10 hover:border-rose-500/40 hover:text-rose-400 px-4 py-2.5 rounded transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid sm:grid-cols-3 gap-6 mb-12">
        {[
          { label: 'Total Bookings', value: totalBookings, icon: Users, note: `${pendingBookings} awaiting review` },
          { label: 'Active Stays', value: activeBookings, icon: CalendarCheck, note: 'Confirmed reservations' },
          { label: 'Occupancy Rate', value: `${occupancyRate}%`, icon: TrendingUp, note: `${occupiedRooms} of ${rooms.length} rooms booked` }
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="border border-gold/10 bg-luxury-charcoal/45 backdrop-blur-sm rounded p-6 relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-sans tracking-[0.3em] text-slate-400 uppercase">
                {stat.label}
              </span>
              <stat.icon className="w-4 h-4 text-gold/70" />
            </div>
            <p className="text-3xl font-serif text-white mt-3 font-semibold">{stat.value}</p>
            <p className="text-xs text-slate-500 font-sans mt-1 font-light">{stat.note}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Bookings Table */}
        <div className="lg:col-span-2 border border-gold/10 bg-luxury-charcoal/45 backdrop-blur-sm rounded overflow-hidden">
          <div className="px-6 py-5 border-b border-gold/10 flex items-center justify-between">
            <h3 className="text-lg font-serif text-white font-semibold tracking-wide">
              Booking Requests
            </h3>
            <span className="text-[10px] font-sans tracking-widest text-gold uppercase">
              {totalBookings} total
            </span>
          </div>

          {loadingBookings ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="w-6 h-6 text-gold animate-spin" />
              <span className="text-xs font-sans tracking-widest text-gold/80">LOADING RECORDS...</span>
            </div>
          ) : bookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-500">
              <Inbox className="w-8 h-8 text-slate-600" />
              <span className="text-xs font-sans tracking-widest uppercase">No bookings yet</span>
            </div>
          ) : (
            <div className="divide-y divide-gold/5 max-h-[640px] overflow-y-auto">
              <AnimatePresence initial={false}>
                {bookings.map((b) => (
                  <motion.div
                    key={b.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
                  >
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h4 className="font-serif text-white font-semibold tracking-wide">
                          {b.roomName}
                        </h4>
                        <span className={`text-[9px] tracking-widest font-semibold uppercase px-2 py-0.5 rounded border font-sans ${statusStyles[b.status] || statusStyles.pending}`}>
                          {b.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-sans mt-1.5 font-light">
                        {b.guestName} &middot; {b.guestEmail} &middot; {b.guestPhone}
                      </p>
                      {b.status === 'confirmed' && (
                        <p className="text-[10px] text-emerald-400/80 font-sans mt-1 flex items-center gap-1.5">
                          <Mail className="w-3 h-3" />
                          {b.emailSent === false ? 'Confirmation email failed to send' : 'Confirmation email sent'}
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500 font-sans mt-1 tracking-wide">
                        {b.checkIn} &rarr; {b.checkOut} &middot; {b.guests} guest{b.guests > 1 ? 's' : ''} &middot; ${b.roomPrice}/night
                      </p>
                      <p className="text-[10px] text-slate-600 font-sans mt-1 tracking-wide">
                        Ref: {b.id}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {b.status !== 'confirmed' && (
                        <button
                          disabled={busyId === b.id}
                          onClick={() => updateBookingStatus(b.id, 'confirmed')}
                          title="Approve"
                          className="p-2.5 rounded border border-emerald-500/20 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-950/70 transition-colors disabled:opacity-40"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      {b.status !== 'rejected' && (
                        <button
                          disabled={busyId === b.id}
                          onClick={() => updateBookingStatus(b.id, 'rejected')}
                          title="Reject"
                          className="p-2.5 rounded border border-rose-500/20 bg-rose-950/40 text-rose-400 hover:bg-rose-950/70 transition-colors disabled:opacity-40"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        disabled={busyId === b.id}
                        onClick={() => deleteBooking(b.id)}
                        title="Delete"
                        className="p-2.5 rounded border border-gold/10 bg-luxury-black/40 text-slate-400 hover:text-white hover:border-slate-500/30 transition-colors disabled:opacity-40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Room Availability Panel */}
        <div className="border border-gold/10 bg-luxury-charcoal/45 backdrop-blur-sm rounded overflow-hidden h-fit">
          <div className="px-6 py-5 border-b border-gold/10 flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-gold" />
            <h3 className="text-lg font-serif text-white font-semibold tracking-wide">
              Room Availability
            </h3>
          </div>

          <div className="divide-y divide-gold/5">
            {rooms.map((room) => (
              <div key={room.id} className="p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-serif text-white font-medium tracking-wide truncate">
                    {room.name}
                  </p>
                  <p className="text-[10px] text-gold font-sans tracking-wider mt-0.5 uppercase">
                    ${room.price} / night
                  </p>
                </div>

                <button
                  disabled={busyId === room.id}
                  onClick={() => toggleRoomAvailability(room)}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-300 shrink-0 disabled:opacity-50 ${
                    room.availability ? 'bg-emerald-600/80' : 'bg-rose-800/70'
                  }`}
                >
                  <motion.span
                    layout
                    className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md"
                    animate={{ left: room.availability ? '26px' : '2px' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
