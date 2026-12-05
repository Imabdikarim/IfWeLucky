# Morla Dining: booking website

Vue 3 + Vite + Vue Router. Brand colours taken from the Morla logo and poster.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Pages
| Route | Who | What |
|---|---|---|
| `/` | Guests | Landing page |
| `/book` | Guests | Date, party size, live time slots, details, booking code |
| `/my-booking` | Guests | Look up or cancel a booking with code + phone |
| `/admin-booking` | Staff | All bookings, filters, status changes, walk-ins, CSV export |

Staff PIN (demo): `morla2026`. Change it in `src/config.js`.

## Edit your details
`src/config.js` holds the address, phone, email, opening hours, time slots, seats per slot and the staff PIN.
Hours and capacity are placeholders: set the real ones.

## Important: connecting a real backend
Bookings are saved in the browser (`localStorage`), so guests and staff on different devices will NOT see each other's data yet.
Before launch, replace the functions in `src/store/bookings.js` (`createBooking`, `setStatus`, `removeBooking`, `findBooking`)
with API calls (Node/Express, Laravel, Supabase, Firebase...) and replace the PIN with real staff login.
# IfWeLucky
