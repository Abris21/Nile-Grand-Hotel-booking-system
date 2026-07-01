import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const roomsPath = path.join(__dirname, 'data', 'rooms.json')
const bookingsPath = path.join(__dirname, 'data', 'bookings.json')

export const getRooms = () => {
  try {
    const data = fs.readFileSync(roomsPath, 'utf8')
    return JSON.parse(data)
  } catch (err) {
    console.error("Error reading rooms db:", err)
    return []
  }
}

export const saveRooms = (rooms) => {
  try {
    fs.writeFileSync(roomsPath, JSON.stringify(rooms, null, 2))
  } catch (err) {
    console.error("Error writing rooms db:", err)
  }
}

export const getBookings = () => {
  try {
    const data = fs.readFileSync(bookingsPath, 'utf8')
    return JSON.parse(data)
  } catch (err) {
    console.error("Error reading bookings db:", err)
    return []
  }
}

export const saveBookings = (bookings) => {
  try {
    fs.writeFileSync(bookingsPath, JSON.stringify(bookings, null, 2))
  } catch (err) {
    console.error("Error writing bookings db:", err)
  }
}
