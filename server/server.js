import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { getRooms, saveRooms, getBookings, saveBookings } from './db.js'
import { sendBookingConfirmationEmail } from './emailService.js'

const app = express()
const PORT = process.env.PORT || 5000

// If FRONTEND_URL is set, restrict CORS to that origin; otherwise allow all (dev default).
app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}))
app.use(express.json())

// Log requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
  next()
})

// 1. GET /api/rooms
app.get('/api/rooms', (req, res) => {
  const rooms = getRooms()
  res.json(rooms)
})

// 2. PATCH /api/rooms/:id (update availability)
app.patch('/api/rooms/:id', (req, res) => {
  const { id } = req.params
  const { availability } = req.body

  if (availability === undefined) {
    return res.status(400).json({ error: "Missing 'availability' field in request body" })
  }

  const rooms = getRooms()
  const roomIndex = rooms.findIndex(r => r.id === id)

  if (roomIndex === -1) {
    return res.status(404).json({ error: "Room not found" })
  }

  rooms[roomIndex].availability = !!availability
  saveRooms(rooms)

  res.json(rooms[roomIndex])
})

// 3. GET /api/bookings
app.get('/api/bookings', (req, res) => {
  const bookings = getBookings()
  res.json(bookings)
})

// 4. POST /api/booking
app.post('/api/booking', (req, res) => {
  const { roomId, guestName, guestEmail, guestPhone, checkIn, checkOut, guests } = req.body

  if (!roomId || !guestName || !guestEmail || !guestPhone || !checkIn || !checkOut || !guests) {
    return res.status(400).json({ error: "All booking fields are required (roomId, guestName, guestEmail, guestPhone, checkIn, checkOut, guests)" })
  }

  const rooms = getRooms()
  const room = rooms.find(r => r.id === roomId)

  if (!room) {
    return res.status(404).json({ error: "Room not found" })
  }

  if (!room.availability) {
    return res.status(400).json({ error: "Selected room is currently unavailable" })
  }

  const bookings = getBookings()
  const newBooking = {
    id: `BKG-${Math.floor(100000 + Math.random() * 900000)}`,
    roomId,
    roomName: room.name,
    roomPrice: room.price,
    guestName,
    guestEmail,
    guestPhone,
    checkIn,
    checkOut,
    guests: parseInt(guests),
    status: 'pending',
    createdAt: new Date().toISOString()
  }

  bookings.push(newBooking)
  saveBookings(bookings)

  res.status(201).json(newBooking)
})

// 5. PATCH /api/bookings/:id (confirm / reject status)
app.patch('/api/bookings/:id', async (req, res) => {
  const { id } = req.params
  const { status } = req.body

  if (!status || !['confirmed', 'rejected', 'pending'].includes(status)) {
    return res.status(400).json({ error: "Invalid status value. Must be 'confirmed', 'rejected', or 'pending'" })
  }

  const bookings = getBookings()
  const bookingIndex = bookings.findIndex(b => b.id === id)

  if (bookingIndex === -1) {
    return res.status(404).json({ error: "Booking not found" })
  }

  const wasAlreadyConfirmed = bookings[bookingIndex].status === 'confirmed'
  bookings[bookingIndex].status = status
  saveBookings(bookings)

  // Only fire the email the first time a booking transitions into 'confirmed'.
  // Awaited (rather than fire-and-forget) so it reliably completes even on
  // serverless hosts, which can suspend the function right after a response is sent.
  let emailResult = null
  if (status === 'confirmed' && !wasAlreadyConfirmed) {
    emailResult = await sendBookingConfirmationEmail(bookings[bookingIndex])
    if (!emailResult.sent) {
      console.warn(`[booking ${id}] Confirmation email not sent: ${emailResult.reason}`)
    } else {
      console.log(`[booking ${id}] Confirmation email sent to ${bookings[bookingIndex].guestEmail}`)
    }
  }

  res.json({ ...bookings[bookingIndex], emailSent: emailResult?.sent ?? undefined })
})

// 6. DELETE /api/bookings/:id (remove booking record)
app.delete('/api/bookings/:id', (req, res) => {
  const { id } = req.params
  const bookings = getBookings()
  const filteredBookings = bookings.filter(b => b.id !== id)

  if (bookings.length === filteredBookings.length) {
    return res.status(404).json({ error: "Booking not found" })
  }

  saveBookings(filteredBookings)
  res.json({ message: "Booking deleted successfully" })
})

app.listen(PORT, () => {
  console.log(`Luxury Hotel Server running at http://localhost:${PORT}`)
})
