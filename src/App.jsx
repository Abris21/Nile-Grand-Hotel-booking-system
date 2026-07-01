import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Rooms from './components/Rooms'
import Experiences from './components/Experiences'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'
import AdminDashboard from './components/AdminDashboard'
import { API_BASE_URL } from './config'

export default function App() {
  const [view, setView] = useState('hotel')
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedRoomId, setSelectedRoomId] = useState(null)

  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/rooms`)
      if (res.ok) {
        const data = await res.json()
        setRooms(data)
      }
    } catch (err) {
      console.error("Failed to fetch rooms:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRooms()
  }, [])

  const openBooking = (roomId = null) => {
    setSelectedRoomId(roomId)
    setIsBookingOpen(true)
  }

  const closeBooking = () => {
    setIsBookingOpen(false)
    setSelectedRoomId(null)
  }

  return (
    <div className="min-h-screen flex flex-col bg-luxury-black text-slate-200">
      <Navbar view={view} setView={setView} onBookClick={() => openBooking(null)} />
      
      {view === 'hotel' ? (
        <main className="flex-grow">
          <Hero onBookClick={() => openBooking(null)} />
          <Rooms 
            rooms={rooms} 
            loading={loading} 
            onBookRoom={(id) => openBooking(id)} 
          />
          <Experiences />
          <Footer setView={setView} />
          
          {/* Multi-step Booking Form Overlay */}
          {isBookingOpen && (
            <BookingForm 
              rooms={rooms}
              selectedRoomId={selectedRoomId} 
              onClose={closeBooking} 
              onBookingSuccess={fetchRooms}
            />
          )}
        </main>
      ) : (
        <main className="flex-grow pt-24 pb-12">
          <AdminDashboard 
            rooms={rooms} 
            onRoomsChange={fetchRooms} 
            onExit={() => setView('hotel')}
          />
        </main>
      )}
    </div>
  )
}
