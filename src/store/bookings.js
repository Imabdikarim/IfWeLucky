import { reactive, watch } from 'vue'
import { SLOTS, SEATS_PER_SLOT } from '../config'

const KEY = 'morla.bookings.v1'

const iso = (d) => {
  const x = new Date(d)
  x.setMinutes(x.getMinutes() - x.getTimezoneOffset())
  return x.toISOString().slice(0, 10)
}
export const today = () => iso(new Date())
export const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d) }

function seed() {
  const mk = (i, name, phone, date, time, guests, status, occasion = '', notes = '') => ({
    id: 'seed' + i, ref: 'MD-DEMO' + i, name, phone, email: '', date, time, guests,
    occasion, notes, status, source: 'online', createdAt: new Date().toISOString(),
  })
  return [
    mk(1, 'Hodan Ali', '+252 61 555 0101', today(), '19:00', 4, 'confirmed', 'Birthday'),
    mk(2, 'Abdi Warsame', '+252 61 555 0102', today(), '19:30', 2, 'pending'),
    mk(3, 'Fartun Omar', '+252 61 555 0103', today(), '13:00', 6, 'seated', 'Business lunch'),
    mk(4, 'Mohamed Nur', '+252 61 555 0104', addDays(1), '20:00', 8, 'pending', 'Family dinner', 'Needs a high chair'),
    mk(5, 'Ayaan Hassan', '+252 61 555 0105', addDays(2), '18:30', 3, 'confirmed'),
  ]
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* ignore */ }
  return seed()
}

export const store = reactive({ items: load() })

watch(() => store.items, (v) => {
  try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) { /* ignore */ }
}, { deep: true })

// Keep tabs in sync (guest books in one tab, staff sees it in another)
window.addEventListener('storage', (e) => {
  if (e.key === KEY && e.newValue) store.items = JSON.parse(e.newValue)
})

const ref = () => 'MD-' + Math.random().toString(36).slice(2, 7).toUpperCase()
const norm = (p) => (p || '').replace(/\D/g, '')

export function seatsTaken(date, time) {
  return store.items
    .filter((b) => b.date === date && b.time === time && b.status !== 'cancelled')
    .reduce((n, b) => n + Number(b.guests), 0)
}
export const seatsLeft = (date, time) => Math.max(0, SEATS_PER_SLOT - seatsTaken(date, time))

export function slotState(date, time, guests) {
  const now = new Date()
  if (date === today()) {
    const [h, m] = time.split(':').map(Number)
    if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) return 'past'
  }
  const left = seatsLeft(date, time)
  if (left < guests) return 'full'
  if (left <= 10) return 'few'
  return 'open'
}

export function createBooking(data, { source = 'online', status = 'pending' } = {}) {
  const b = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    ref: ref(),
    name: data.name.trim(),
    phone: data.phone.trim(),
    email: (data.email || '').trim(),
    date: data.date,
    time: data.time,
    guests: Number(data.guests),
    occasion: data.occasion || '',
    notes: (data.notes || '').trim(),
    status, source,
    createdAt: new Date().toISOString(),
  }
  store.items.unshift(b)
  return b
}

export function findBooking(code, phone) {
  const c = code.trim().toUpperCase()
  return store.items.find((b) => b.ref === c && norm(b.phone) === norm(phone))
}

export const setStatus = (id, status) => {
  const b = store.items.find((x) => x.id === id)
  if (b) b.status = status
}
export const removeBooking = (id) => {
  store.items = store.items.filter((x) => x.id !== id)
}

export const STATUSES = ['pending', 'confirmed', 'seated', 'completed', 'cancelled']
export { SLOTS }
