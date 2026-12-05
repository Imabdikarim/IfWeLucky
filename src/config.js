// Edit restaurant details here. Hours and capacity are placeholders: set the real ones.
export const RESTAURANT = {
  name: 'Morla Dining',
  tagline: 'Where your appetite finds its address',
  address: 'Wadada Masaarida, Kilax Business Park, Mogadishu',
  phone: '+252 610638625',
  email: 'info@morla.so',
  hours: [
    { days: 'Saturday to Thursday', time: '12:00 to 22:00' },
    { days: 'Friday', time: '14:00 to 22:00' },
  ],
}

// Booking rules
export const SLOTS = [
  '12:00','12:30','13:00','13:30','14:00','14:30','15:00','18:00',
  '18:30','19:00','19:30','20:00','20:30','21:00','21:30',
]
export const SEATS_PER_SLOT = 40   // total seats that can be booked per time slot
export const MAX_PARTY = 12

// Demo staff PIN for /admin-booking. Replace with real authentication + a backend before going live.
export const STAFF_PIN = 'morla2026'
