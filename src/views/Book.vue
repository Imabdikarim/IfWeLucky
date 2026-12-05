<template>
  <section class="booking-page">

    <!-- PAGE HEADER -->
    <header class="head">
      <div class="head-icon">
        <CalendarPlus :size="25" />
      </div>

      <div class="head-copy">
        <h1>Reserve a table</h1>
        <p>
          <MapPin :size="13" />
          {{ RESTAURANT.address }}
        </p>
      </div>
    </header>

    <!-- BOOKING CONFIRMATION -->
    <section v-if="done" class="done" aria-live="polite">

      <svg class="check" viewBox="0 0 80 80"
           aria-hidden="true">
        <circle cx="40" cy="40" r="36" />
        <path d="M24 41 L35 52 L57 29" />
      </svg>

      <span class="success-label">Request received</span>

      <h2>Thank you, {{ String(done.name || 'guest').trim().split(/\s+/)[0] }}!</h2>

      <p class="muted">
        {{ auth.user?.demo ? 'Demo request saved. No actual reservation or call is guaranteed.' : `We will call you on ${done.phone} to confirm your reservation.` }}
      </p>

      <div class="reference">
        <span>Your booking reference</span>

        <div class="reference-code">
          <strong>{{ done.ref }}</strong>

          <button
            type="button"
            class="copy-btn"
            aria-label="Copy booking reference"
            @click="copyReference"
          >
            <Check v-if="copied" :size="18" />
            <Copy v-else :size="18" />
          </button>
        </div>

        <small aria-live="polite">
          {{ copyError || (copied ? 'Copied to clipboard' : 'Keep this code to check your booking.') }}
        </small>
      </div>

      <div class="summary">
        <div class="summary-item">
          <CalendarDays :size="21" />
          <span>Date</span>
          <strong>{{ prettyDate(done.date) }}</strong>
        </div>

        <div class="summary-item">
          <Clock3 :size="21" />
          <span>Time</span>
          <strong>{{ done.time }}</strong>
        </div>

        <div class="summary-item">
          <UsersRound :size="21" />
          <span>Guests</span>
          <strong>{{ done.guests }}</strong>
        </div>
      </div>

      <div class="confirmation-actions">
        <RouterLink to="/my-booking" class="primary-btn">
          <CalendarCheck :size="18" />
          Check my booking
        </RouterLink>

        <button class="secondary-btn" @click="again">
          <Plus :size="18" />
          Make another booking
        </button>
      </div>

    </section>

    <!-- BOOKING FORM -->
    <form v-else @submit.prevent="submit" novalidate>
      <fieldset :disabled="busy" class="booking-fields">

      <!-- RESERVATION DETAILS -->
      <div class="block">

        <div class="section-heading">
          <span class="section-number">01</span>
          <div>
            <h2>Reservation details</h2>
            <p>Choose your date and party size.</p>
          </div>
        </div>

        <div class="row2">

          <label class="field">
            <span>Date</span>

            <div class="input-wrap">
              <input
                class="input"
                type="date"
                v-model="form.date"
                :min="today()"
                required
              />
            </div>

            <small v-if="errors.date" class="error">
              {{ errors.date }}
            </small>
          </label>

          <div class="field">
            <span>Number of guests</span>

            <div class="stepper">
              <button
                type="button"
                :disabled="form.guests <= 1"
                @click="form.guests--"
                aria-label="Fewer guests"
              >
                <Minus :size="18" />
              </button>

              <div class="guest-count">
                <UsersRound :size="17" />
                <output>{{ form.guests }}</output>
                <span>{{ form.guests === 1 ? 'Guest' : 'Guests' }}</span>
              </div>

              <button
                type="button"
                :disabled="form.guests >= MAX_PARTY"
                @click="form.guests++"
                aria-label="More guests"
              >
                <Plus :size="18" />
              </button>
            </div>

            <small v-if="errors.guests" class="error">
              {{ errors.guests }}
            </small>
          </div>

        </div>
      </div>

      <!-- AVAILABLE TIME -->
      <div class="block">

        <div class="section-heading">
          <span class="section-number">02</span>
          <div>
            <h2>Select a time</h2>
            <p>Choose an available reservation slot.</p>
          </div>
        </div>

        <TransitionGroup
          name="slot"
          tag="div"
          class="slots"
          aria-label="Available times"
        >
          <button
            v-for="(t, i) in SLOTS"
            :key="t + form.date"
            type="button"
            :aria-pressed="form.time === t"
            class="slot"
            :class="[
              getSlotState(t),
              { on: form.time === t }
            ]"
            :disabled="
              !form.date ||
              form.date < today() ||
              ['past', 'full'].includes(
                getSlotState(t)
              )
            "
            :style="{ '--i': i }"
            @click="form.time = t"
          >
            <span>{{ t }}</span>

            <small
              v-if="getSlotState(t) === 'full'"
            >
              Full
            </small>

            <small
              v-else-if="getSlotState(t) === 'few'"
            >
              Few left
            </small>

            <small
              v-else-if="getSlotState(t) === 'past'"
            >
              Closed
            </small>
          </button>
        </TransitionGroup>

        <div class="legend">
          <span><i class="available-dot"></i> Available</span>
          <span><i class="selected-dot"></i> Selected</span>
          <span><i class="unavailable-dot"></i> Unavailable</span>
        </div>

        <p v-if="errors.time" class="error">
          {{ errors.time }}
        </p>
      </div>

      <!-- CUSTOMER INFORMATION -->
      <div class="block">

        <div class="section-heading">
          <span class="section-number">03</span>
          <div>
            <h2>Your information</h2>
            <p>Tell us who will be joining us.</p>
          </div>
        </div>

        <div class="row2">

          <label class="field">
            <span>Full name</span>

            <div class="input-wrap with-icon">
              <UserRound :size="17" />

              <input
                class="input"
                v-model.trim="form.name"
                autocomplete="name"
                placeholder="Your full name"
                required
              />
            </div>

            <small v-if="errors.name" class="error">
              {{ errors.name }}
            </small>
          </label>

          <!-- VERIFIED PHONE -->
          <label class="field">

            <div class="field-heading">
              <span>Phone number</span>

              <span v-if="auth.user?.verified && auth.user?.phone" class="verified">
                <ShieldCheck :size="13" />
                {{ auth.user.demo ? 'Demo verified' : 'Verified' }}
              </span>
            </div>

            <div class="input-wrap with-icon phone-input">
              <Phone :size="17" />

              <input
                class="input"
                :value="auth.user?.phone || ''"
                type="tel"
                autocomplete="tel"
                readonly
              />

              <LockKeyhole :size="14" />
            </div>

            <small v-if="errors.phone" class="error">
              {{ errors.phone }}
            </small>

          </label>
        </div>

        <div class="row2">

          <label class="field">
            <span>Email <small>(optional)</small></span>

            <div class="input-wrap with-icon">
              <Mail :size="17" />

              <input
                class="input"
                v-model.trim="form.email"
                type="email"
                autocomplete="email"
                placeholder="you@example.com"
              />
            </div>

            <small v-if="errors.email" class="error">
              {{ errors.email }}
            </small>
          </label>

          <label class="field">
            <span>Occasion <small>(optional)</small></span>

            <div class="input-wrap with-icon">
              <PartyPopper :size="17" />

              <select class="input" v-model="form.occasion">
                <option value="">None</option>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Business meal</option>
                <option>Family dinner</option>
                <option>Other</option>
              </select>
            </div>
          </label>
        </div>

        <label class="field">
          <span>Special requests <small>(optional)</small></span>

          <textarea
            class="input notes"
            rows="3"
            v-model.trim="form.notes"
            placeholder="Allergies, seating preferences, high chair..."
            maxlength="500"
          ></textarea>

          <small class="character-count">
            {{ form.notes.length }}/500
          </small>
        </label>

      </div>

      <!-- BOOKING OVERVIEW -->
      <div class="booking-overview">

        <div class="overview-icon">
          <UtensilsCrossed :size="23" />
        </div>

        <div class="overview-details">
          <strong>Your reservation</strong>

          <p>
            {{ form.date ? prettyDate(form.date) : 'Select a date' }}
            · {{ form.time || 'Select time' }}
            · {{ form.guests }}
            {{ form.guests === 1 ? 'guest' : 'guests' }}
          </p>
        </div>

      </div>

      <div class="notice">
        <Info :size="17" />
        <p>
          {{ auth.user?.demo ? 'Demo mode: phone verification is simulated. Use test details only.' : 'Your reservation is subject to confirmation by the Morla Dining team.' }}
        </p>
      </div>

      <p v-if="errors.submit" class="error submit-error"
         role="alert">
        {{ errors.submit }}
      </p>

      </fieldset>

      <!-- SUBMIT BUTTON -->
      <button
        type="submit"
        class="primary-btn submit"
        :disabled="busy || !auth.user?.verified"
        :aria-busy="busy"
      >
        <LoaderCircle
          v-if="busy"
          :size="20"
          class="spinner"
        />

        <CalendarCheck v-else :size="20" />

        {{ busy ? 'Sending request...' : 'Request booking' }}

        <ArrowRight v-if="!busy" :size="18" class="submit-arrow" />
      </button>

    </form>
  </section>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

import {
  CalendarPlus,
  CalendarDays,
  CalendarCheck,
  Clock3,
  UsersRound,
  UserRound,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  LockKeyhole,
  PartyPopper,
  UtensilsCrossed,
  Plus,
  Minus,
  Copy,
  Check,
  Info,
  ArrowRight,
  LoaderCircle
} from 'lucide-vue-next'

import { RESTAURANT, MAX_PARTY } from '../config'

import {
  SLOTS,
  slotState,
  createBooking,
  today
} from '../store/bookings'

import { auth } from '../store/auth'

// Initial form data
const blank = () => ({
  date: today(),
  time: '',
  guests: Math.min(2, MAX_PARTY),
  name: auth.user?.name || '',
  phone: auth.user?.phone || '',
  email: auth.user?.email || '',
  occasion: '',
  notes: ''
})

const form = reactive(blank())
const errors = reactive({})
const busy = ref(false)
const done = ref(null)
const copied = ref(false)
const copyError = ref('')

function getSlotState(time) {
  if (!form.date || form.date < today()) return 'past'
  return slotState(form.date, time, form.guests)
}

// Keep phone synchronized with authenticated account
watch(
  () => auth.user?.phone,
  (phone) => {
    form.phone = phone || ''
  },
  { immediate: true }
)

// Clear selected time when date or guests change
watch(
  () => [form.date, form.guests],
  () => {
    if (
      !form.date ||
      form.date < today() ||
      (
        form.time &&
        ['past', 'full'].includes(
          slotState(form.date, form.time, form.guests)
        )
      )
    ) {
      form.time = ''
    }
  }
)

// Clear validation errors
function clearErrors() {
  Object.keys(errors).forEach((key) => {
    delete errors[key]
  })
}

// Validate booking
function validate() {
  clearErrors()

  if (!form.date || form.date < today()) {
    errors.date = 'Choose today or a future date.'
  }

  if (
    !Number.isInteger(form.guests) ||
    form.guests < 1 ||
    form.guests > MAX_PARTY
  ) {
    errors.guests = `Choose between 1 and ${MAX_PARTY} guests.`
  }

  if (!form.time || !SLOTS.includes(form.time)) {
    errors.time = 'Choose a time to continue.'
  } else if (
    !errors.date &&
    !errors.guests &&
    ['past', 'full'].includes(
      slotState(form.date, form.time, form.guests)
    )
  ) {
    errors.time = 'This time is unavailable. Choose another.'
  }

  if (form.name.trim().length < 2) {
    errors.name = 'Enter your full name.'
  }

  if (
    !auth.user?.verified ||
    !/^\+252\d{9}$/.test(auth.user?.phone || '')
  ) {
    errors.phone = 'Please verify your phone number first.'
  }

  if (
    form.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
  ) {
    errors.email = 'Enter a valid email address.'
  }

  return Object.keys(errors).length === 0
}

// Submit reservation
async function submit() {
  if (busy.value || !validate()) return

  busy.value = true

  try {
    // Keep existing booking store integration.
    const booking = await createBooking({
      ...form,
      phone: auth.user.phone
    })

    if (!booking || !booking.ref) {
      throw new Error('Booking could not be created.')
    }

    done.value = { ...form, ...booking, phone: auth.user.phone }

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

  } catch (error) {
    errors.submit =
      'Unable to submit your booking. Please try again.'
  } finally {
    busy.value = false
  }
}

// Reset booking form
function again() {
  Object.assign(form, blank())
  clearErrors()

  done.value = null
  copied.value = false
  copyError.value = ''
}

// Copy booking reference
async function copyReference() {
  if (!done.value?.ref) return

  copyError.value = ''
  try {
    await navigator.clipboard.writeText(String(done.value.ref))
    copied.value = true
  } catch {
    copied.value = false
    copyError.value = 'Copy unavailable. Select the reference code manually.'
  }
}

// Format reservation date
const prettyDate = (date) =>
  new Date(date + 'T00:00').toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'long'
  })
</script>

<style scoped>
/* ======================================
   MORLA DINING — BOOKING DASHBOARD
====================================== */

.booking-page {
  --wine: var(--maroon-900, #4a1015);
  --wine-light: var(--maroon-700, #6a1f25);
  --accent: var(--gold, #c9a24c);
  --accent-light: var(--gold-bright, #e6c978);
  --surface: #f7f2eb;
  --line: #e9dccb;
  --muted: #765e55;

  width: 100%;
  min-width: 0;
  color: var(--wine);
  background: transparent;
}

.booking-page *,
.booking-page *::before,
.booking-page *::after {
  box-sizing: border-box;
}

/* PAGE HEADER */

.head {
  display: flex;
  align-items: center;
  gap: 15px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--line);
}

.head-icon {
  width: 54px;
  height: 54px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: #f0e5d4;
  color: var(--wine);
}

.head h1 {
  margin: 0;
  font-family: var(--display, Georgia, serif);
  font-size: clamp(25px, 4vw, 34px);
  line-height: 1.15;
  font-weight: 500;
}

.head p {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--muted);
  margin: 7px 0 0;
}

/* FORM SECTIONS */

.block {
  display: grid;
  gap: 14px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
  animation: appear .4s ease both;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-number {
  width: 35px;
  height: 35px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #f0e5d4;
  color: var(--wine);
  font-size: 12px;
  font-weight: 600;
}

.section-heading h2 {
  font-family: var(--body, sans-serif);
  font-size: 15px;
  font-weight: 600;
  margin: 0;
}

.section-heading p {
  font-size: 12px;
  color: var(--muted);
  margin: 4px 0 0;
}

.row2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

/* FORM INPUTS */

.field {
  display: grid;
  gap: 8px;
  align-content: start;
  min-width: 0;
}

.field > span,
.field-heading > span:first-child {
  color: var(--wine);
  font-size: 13px;
  font-weight: 500;
}

.field span small {
  font-size: 11px;
  color: var(--muted);
  font-weight: 400;
}

.input-wrap {
  display: flex;
  align-items: center;
  min-width: 0;
  min-height: 47px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 10px;
  transition: border-color .2s, box-shadow .2s;
}

.input-wrap:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px #c9a24c15;
}

.input-wrap > svg {
  color: #967e71;
  flex-shrink: 0;
  margin-left: 13px;
}

.input {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 45px;
  padding: 12px 13px;
  background: transparent;
  color: var(--wine);
  border: none;
  outline: none;
  font-family: inherit;
  font-size: 14px;
  border-radius: 10px;
}

.input::placeholder {
  color: #806b62;
}

.with-icon .input {
  padding-left: 10px;
}

select.input {
  cursor: pointer;
}

select.input option {
  background: #fffaf2;
  color: var(--wine);
}

input[type="date"] {
  color-scheme: light;
}

input[type="date"]::-webkit-calendar-picker-indicator {
  cursor: pointer;
  opacity: .65;
}

/* VERIFIED PHONE */

.field-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.verified {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 600;
  color: #367349;
  background: #e6efe4;
  border-radius: 5px;
  padding: 3px 6px;
}

.phone-input {
  background: #efeae2;
}

.phone-input .input {
  cursor: default;
}

.phone-input > svg:last-child {
  margin-left: 0;
  margin-right: 12px;
}

/* GUEST STEPPER */

.stepper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 47px;
  padding: 4px;
  gap: 4px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 10px;
}

.stepper button {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  background: #fffaf2;
  color: var(--wine);
  border: 1px solid var(--line);
  border-radius: 8px;
  cursor: pointer;
  transition: .2s ease;
}

.stepper button:not(:disabled):hover {
  background: var(--wine);
  color: var(--accent-light);
  border-color: var(--wine);
}

.stepper button:disabled {
  opacity: .3;
  cursor: not-allowed;
}

.guest-count {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.guest-count svg {
  color: var(--muted);
}

.guest-count output {
  font-size: 17px;
  font-weight: 600;
}

.guest-count span {
  font-size: 11px;
  color: var(--muted);
}

/* AVAILABLE TIME SLOTS */

.slots {
  display: grid;
  grid-template-columns:
    repeat(auto-fill, minmax(90px, 1fr));
  gap: 9px;
}

.slot {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 4px;
  min-height: 46px;
  padding: 10px 6px;
  background: var(--surface);
  color: var(--wine);
  border: 1px solid var(--line);
  border-radius: 9px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: background .2s, border-color .2s,
              color .2s, transform .2s;
}

.slot small {
  font-size: 9px;
  font-weight: 400;
  color: var(--muted);
}

.slot.few small {
  color: #94651f;
}

.slot:not(:disabled):hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.slot.on {
  background: var(--wine);
  color: var(--accent-light);
  border-color: var(--wine);
  box-shadow: 0 4px 12px #4a10151a;
}

.slot.on small {
  color: var(--accent-light);
}

.slot:disabled {
  opacity: .4;
  background: #ece7df;
  cursor: not-allowed;
  text-decoration: line-through;
}

.slot-enter-active {
  transition: opacity .3s ease
              calc(var(--i) * 15ms),
              transform .3s ease
              calc(var(--i) * 15ms);
}

.slot-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

/* AVAILABILITY LEGEND */

.legend {
  display: flex;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
}

.legend span {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--muted);
  font-size: 10px;
}

.legend i {
  width: 9px;
  height: 9px;
  border-radius: 3px;
}

.available-dot {
  background: var(--surface);
  border: 1px solid var(--accent);
}

.selected-dot {
  background: var(--wine);
}

.unavailable-dot {
  background: #d5cec5;
}

/* SPECIAL REQUESTS */

.notes {
  background: var(--surface);
  border: 1px solid var(--line);
  resize: vertical;
  min-height: 90px;
  line-height: 1.6;
}

.notes:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px #c9a24c15;
}

.character-count {
  color: var(--muted);
  font-size: 10px;
  text-align: right;
}

/* BOOKING OVERVIEW */

.booking-overview {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: 24px;
  padding: 16px;
  background: #f0e5d4;
  border: 1px solid #e5d2b8;
  border-radius: 12px;
}

.overview-icon {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  flex-shrink: 0;
  border-radius: 10px;
  color: var(--accent-light);
  background: var(--wine);
}

.overview-details {
  min-width: 0;
}

.overview-details strong {
  font-size: 13px;
}

.overview-details p {
  margin: 5px 0 0;
  color: #80685e;
  font-size: 11px;
  line-height: 1.5;
}

/* INFORMATION NOTICE */

.notice {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 15px 0;
  color: var(--muted);
}

.notice svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--accent);
}

.notice p {
  margin: 0;
  font-size: 11px;
  line-height: 1.7;
}

/* BUTTONS */

.primary-btn,
.secondary-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 47px;
  padding: 13px 20px;
  border: 1px solid var(--wine);
  border-radius: 10px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background .2s, transform .2s;
}

.primary-btn {
  background: var(--wine);
  color: var(--accent-light);
}

.primary-btn:not(:disabled):hover {
  background: var(--wine-light);
  transform: translateY(-1px);
}

.primary-btn:disabled {
  opacity: .55;
  cursor: not-allowed;
}

.secondary-btn {
  background: transparent;
  color: var(--wine);
  border-color: var(--line);
}

.secondary-btn:hover {
  background: var(--surface);
  border-color: var(--accent);
}

.submit {
  width: 100%;
  min-height: 51px;
  margin-top: 5px;
}

.submit-arrow {
  position: absolute;
  right: 18px;
}

.spinner {
  animation: spin .8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* VALIDATION */

.error {
  color: #b12e35;
  font-size: 11px;
  font-style: normal;
  line-height: 1.5;
}

.submit-error {
  background: #f9e7e7;
  padding: 12px;
  border-radius: 8px;
  margin: 12px 0;
}

button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* CONFIRMATION */

.done {
  display: grid;
  justify-items: center;
  gap: 17px;
  text-align: center;
  padding: 40px 0 15px;
  animation: appear .5s ease both;
}

.check {
  width: 85px;
  height: 85px;
}

.check circle {
  fill: #f0e5d4;
  stroke: var(--accent);
  stroke-width: 2.5;
  stroke-dasharray: 227;
  stroke-dashoffset: 227;
  animation: draw .8s ease forwards;
}

.check path {
  fill: none;
  stroke: var(--wine);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 60;
  stroke-dashoffset: 60;
  animation: draw .5s ease .6s forwards;
}

@keyframes draw {
  to { stroke-dashoffset: 0; }
}

.success-label {
  padding: 6px 12px;
  background: #e6efe4;
  color: #367349;
  font-size: 11px;
  border-radius: 30px;
  font-weight: 500;
}

.done h2 {
  font-family: var(--display, Georgia, serif);
  font-size: clamp(25px, 4vw, 37px);
  font-weight: 500;
  margin: 0;
}

.muted {
  max-width: 390px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
  margin: 0;
}

/* REFERENCE CODE */

.reference {
  display: grid;
  gap: 8px;
  width: 100%;
  padding: 22px;
  background: var(--surface);
  border: 1px dashed var(--accent);
  border-radius: 12px;
}

.reference > span {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.reference-code {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.reference-code strong {
  font-family: var(--display, Georgia, serif);
  font-size: clamp(24px, 5vw, 36px);
  letter-spacing: 4px;
  overflow-wrap: anywhere;
}

.copy-btn {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  color: var(--wine);
  background: #fffaf2;
  border: 1px solid var(--line);
  border-radius: 8px;
  cursor: pointer;
}

.copy-btn:hover {
  border-color: var(--accent);
}

.reference small {
  font-size: 11px;
  color: var(--muted);
}

/* CONFIRMATION SUMMARY */

.summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  width: 100%;
}

.summary-item {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 9px;
  padding: 18px 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
}

.summary-item svg {
  color: var(--accent);
}

.summary-item span {
  color: var(--muted);
  font-size: 11px;
}

.summary-item strong {
  font-size: 13px;
  font-weight: 500;
}

.confirmation-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
  margin-top: 10px;
}

/* MOBILE RESPONSIVE */

@media (max-width: 600px) {
  .row2 {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .head {
    gap: 12px;
    padding-bottom: 20px;
  }

  .head-icon {
    width: 46px;
    height: 46px;
  }

  .head h1 {
    font-size: 26px;
  }

  .head p {
    font-size: 11px;
  }

  .block {
    padding: 20px 0;
  }

  .slots {
    grid-template-columns:
      repeat(auto-fill, minmax(75px, 1fr));
    gap: 7px;
  }

  .slot {
    font-size: 12px;
  }

  .summary-item {
    padding: 15px 5px;
  }

  .summary-item strong {
    font-size: 11px;
  }

  .confirmation-actions {
    flex-direction: column;
  }

  .confirmation-actions > * {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
/* Dashboard refinements */
.booking-fields { border: 0; padding: 0; margin: 0; min-width: 0; }
.booking-page { container-type: inline-size; }
.head { padding-bottom: 18px; }
.section-heading h2 { line-height: 1.3; }
.reference-code strong { user-select: all; }
.slot:disabled { opacity: .65; }
.slot.on { box-shadow: none; }
.verified { color: #664819; background: #f0e5d4; }
.success-label { color: #664819; background: #f0e5d4; }
@container (max-width: 440px) {
  .row2 { grid-template-columns: 1fr; }
  .summary { grid-template-columns: 1fr; }
  .guest-count svg { display: none; }
  .submit-arrow { display: none; }
}
</style>
