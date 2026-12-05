
import { reactive, watch } from 'vue'
import { SLOTS, SEATS_PER_SLOT } from '../config'

const KEY = 'morla.bookings.v1'

// ==========================================
// DATE UTILITIES
// ==========================================

const iso = (d) => {
  const x = new Date(d)
  x.setMinutes(x.getMinutes() - x.getTimezoneOffset())
  return x.toISOString().slice(0, 10)
}

export const today = () => iso(new Date())

export const addDays = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return iso(d)
}

// ==========================================
// DEMO BOOKINGS
// ==========================================

function seed() {
  const mk = (
    i,
    name,
    phone,
    date,
    time,
    guests,
    status,
    occasion = '',
    notes = ''
  ) => ({
    id: 'seed' + i,
    ref: 'MD-DEMO' + i,
    name,
    phone,
    email: '',
    date,
    time,
    guests,
    occasion,
    notes,
    status,
    source: 'online',
    createdAt: new Date().toISOString()
  })

  return [
    mk(
      1,
      'Hodan Ali',
      '+252 61 555 0101',
      today(),
      '19:00',
      4,
      'confirmed',
      'Birthday'
    ),

    mk(
      2,
      'Abdi Warsame',
      '+252 61 555 0102',
      today(),
      '19:30',
      2,
      'pending'
    ),

    mk(
      3,
      'Fartun Omar',
      '+252 61 555 0103',
      today(),
      '13:00',
      6,
      'seated',
      'Business lunch'
    ),

    mk(
      4,
      'Mohamed Nur',
      '+252 61 555 0104',
      addDays(1),
      '20:00',
      8,
      'pending',
      'Family dinner',
      'Needs a high chair'
    ),

    mk(
      5,
      'Ayaan Hassan',
      '+252 61 555 0105',
      addDays(2),
      '18:30',
      3,
      'confirmed'
    )
  ]
}

// ==========================================
// LOCAL STORAGE
// ==========================================

function load() {
  try {
    const raw = localStorage.getItem(KEY)

    if (raw) {
      const parsed = JSON.parse(raw)

      if (Array.isArray(parsed)) {
        return parsed
      }
    }
  } catch (error) {
    console.warn('Unable to load bookings:', error)
  }

  return seed()
}

export const store = reactive({
  items: load()
})

function save() {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify(store.items)
    )
  } catch (error) {
    console.error('Unable to save bookings:', error)
  }
}

// Automatically persist bookings
watch(
  () => store.items,
  save,
  { deep: true, flush: 'sync' }
)

// Persist initial demo records
save()

// Synchronize customer and staff tabs
window.addEventListener('storage', (event) => {
  if (event.key !== KEY) return

  try {
    const items = event.newValue
      ? JSON.parse(event.newValue)
      : []

    if (
      Array.isArray(items) &&
      JSON.stringify(items) !==
        JSON.stringify(store.items)
    ) {
      store.items = items
    }
  } catch (error) {
    console.warn('Unable to sync bookings:', error)
  }
})

// ==========================================
// PHONE NORMALIZATION
// ==========================================

export function normalizeBookingPhone(phone) {
  let digits = String(phone || '').replace(/\D/g, '')

  // International prefix: 00252
  if (
    digits.startsWith('00252') &&
    digits.length === 14
  ) {
    digits = digits.slice(5)
  }

  // International prefix: +252
  else if (
    digits.startsWith('252') &&
    digits.length === 12
  ) {
    digits = digits.slice(3)
  }

  // Local number with leading zero
  else if (
    digits.startsWith('0') &&
    digits.length === 10
  ) {
    digits = digits.slice(1)
  }

  return digits
}

// ==========================================
// GET BOOKINGS
// ==========================================

// All bookings — used by staff
export function getBookings() {
  return [...store.items]
}

// Customer bookings — verified phone only
export function getBookingsByPhone(phone) {
  const normalized = normalizeBookingPhone(phone)

  if (!/^\d{9}$/.test(normalized)) {
    return []
  }

  return store.items
    .filter((booking) =>
      normalizeBookingPhone(booking.phone) === normalized
    )
    .sort((a, b) => {
      return String(b.createdAt || '')
        .localeCompare(String(a.createdAt || ''))
    })
}

// Get individual booking
export function getBookingById(id) {
  return store.items.find((booking) =>
    booking.id === id
  ) || null
}

// ==========================================
// TABLE AVAILABILITY
// ==========================================

export function seatsTaken(date, time) {
  return store.items
    .filter((booking) =>
      booking.date === date &&
      booking.time === time &&
      booking.status !== 'cancelled'
    )
    .reduce(
      (total, booking) =>
        total + (Number(booking.guests) || 0),
      0
    )
}

export function seatsLeft(date, time) {
  return Math.max(
    0,
    SEATS_PER_SLOT - seatsTaken(date, time)
  )
}

export function slotState(date, time, guests = 1) {
  if (!date || date < today()) {
    return 'past'
  }

  if (!SLOTS.includes(time)) {
    return 'full'
  }

  const now = new Date()

  if (date === today()) {
    const [h, m] = time.split(':').map(Number)

    const slotMinutes = h * 60 + m
    const currentMinutes =
      now.getHours() * 60 + now.getMinutes()

    if (slotMinutes <= currentMinutes) {
      return 'past'
    }
  }

  const left = seatsLeft(date, time)

  if (left < Number(guests)) {
    return 'full'
  }

  if (left <= 10) {
    return 'few'
  }

  return 'open'
}

// ==========================================
// BOOKING REFERENCE
// ==========================================

function generateReference() {
  let code

  do {
    code =
      'MD-' +
      Math.random()
        .toString(36)
        .slice(2, 9)
        .toUpperCase()
  } while (
    store.items.some((booking) => booking.ref === code)
  )

  return code
}

function generateId() {
  return globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// ==========================================
// CREATE BOOKING
// ==========================================

export function createBooking(
  data,
  {
    source = 'online',
    status = 'pending'
  } = {}
) {
  const name = String(data.name || '').trim()
  const phone = normalizeBookingPhone(data.phone)
  const guests = Number(data.guests)

  if (name.length < 2) {
    throw new Error('Enter a valid customer name.')
  }

  if (!/^\d{9}$/.test(phone)) {
    throw new Error('Enter a valid phone number.')
  }

  if (!data.date || data.date < today()) {
    throw new Error('Choose a valid booking date.')
  }

  if (!SLOTS.includes(data.time)) {
    throw new Error('Choose a valid booking time.')
  }

  if (
    !Number.isInteger(guests) ||
    guests < 1 ||
    guests > SEATS_PER_SLOT
  ) {
    throw new Error('Invalid number of guests.')
  }

  const availability = slotState(
    data.date,
    data.time,
    guests
  )

  if (availability === 'past') {
    throw new Error('This booking time has passed.')
  }

  if (availability === 'full') {
    throw new Error(
      'This time is no longer available. Choose another.'
    )
  }

  if (!STATUSES.includes(status)) {
    throw new Error('Invalid booking status.')
  }

  const booking = {
    id: generateId(),
    ref: generateReference(),

    name,
    phone: '+252' + phone,

    email: String(data.email || '').trim(),
    date: data.date,
    time: data.time,
    guests,

    occasion: String(data.occasion || '').trim(),
    notes: String(data.notes || '').trim(),

    status,
    source,

    createdAt: new Date().toISOString()
  }

  store.items.unshift(booking)

  return booking
}

// ==========================================
// FIND BOOKING
// ==========================================

export function findBooking(code, phone) {
  const reference = String(code || '')
    .trim()
    .toUpperCase()

  const normalized = normalizeBookingPhone(phone)

  if (!reference || !/^\d{9}$/.test(normalized)) {
    return undefined
  }

  return store.items.find((booking) =>
    String(booking.ref).toUpperCase() === reference &&
    normalizeBookingPhone(booking.phone) === normalized
  )
}

// ==========================================
// STAFF MANAGEMENT
// ==========================================

export const STATUSES = [
  'pending',
  'confirmed',
  'seated',
  'completed',
  'cancelled'
]

export function setStatus(id, status) {
  if (!STATUSES.includes(status)) {
    return false
  }

  const booking = store.items.find(
    (item) => item.id === id
  )

  if (!booking) return false

  // Check capacity before restoring a cancelled booking
  if (
    booking.status === 'cancelled' &&
    status !== 'cancelled' &&
    status !== 'completed'
  ) {
    if (
      seatsLeft(booking.date, booking.time) <
      Number(booking.guests)
    ) {
      return false
    }
  }

  booking.status = status
  booking.updatedAt = new Date().toISOString()

  return true
}

export function removeBooking(id) {
  const exists = store.items.some(
    (booking) => booking.id === id
  )

  if (!exists) return false

  store.items = store.items.filter(
    (booking) => booking.id !== id
  )

  return true
}

// ==========================================
// EXPORT CONFIGURATION
// ==========================================

export { SLOTS }
