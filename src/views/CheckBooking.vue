
<template>
  <main class="check-page">

    <div class="check-container">

      <!-- PAGE INTRO -->
      <header class="page-heading">
        <div class="heading-icon">
          <CircleCheck v-if="found" :size="30" />
          <CalendarSearch v-else :size="30" />
        </div>

        <span class="eyebrow">MORLA DINING</span>

        <h1>{{ found ? 'Your reservation' : 'Check your booking' }}</h1>

        <p>
          {{ found
            ? 'Here are your reservation details at Morla Dining.'
            : 'Enter your booking reference and phone number to view the status of your reservation.' }}
        </p>
      </header>

      <!-- SEARCH FORM -->
      <form
        v-if="!found"
        class="search-card"
        @submit.prevent="checkBooking"
        novalidate
      >

        <label class="field">
          <span>Booking reference</span>

          <div class="input-wrapper">
            <Ticket :size="19" />

            <input
              ref="referenceInput"
              v-model.trim="code"
              type="text"
              placeholder="MD-XXXXX"
              autocapitalize="characters"
              autocomplete="off"
              :disabled="loading"
              @input="resetResult"
            />
          </div>

          <small v-if="errors.code" class="error">
            {{ errors.code }}
          </small>
        </label>

        <label class="field">
          <span>Phone number</span>

          <div class="input-wrapper">
            <div class="prefix">
              🇸🇴 +252
            </div>

            <input
              v-model="phone"
              type="tel"
              inputmode="tel"
              autocomplete="tel"
              placeholder="61 555 0101"
              :disabled="loading"
              @input="resetResult"
            />
          </div>

          <small v-if="errors.phone" class="error">
            {{ errors.phone }}
          </small>
        </label>

        <button
          type="submit"
          class="primary-btn"
          :disabled="loading"
        >
          <LoaderCircle
            v-if="loading"
            :size="20"
            class="spinner"
          />

          <Search v-else :size="20" />

          {{ loading ? 'Checking booking...' : 'Check booking' }}
        </button>

        <button
          type="button"
          class="demo-btn"
          :disabled="loading"
          @click="useDemo"
        >
          Use demo booking
        </button>

        <div class="privacy-note">
          <ShieldCheck :size="15" />

          No account or SMS verification required.
        </div>

      </form>

      <!-- BOOKING NOT FOUND -->
      <Transition name="rise">
        <section
          v-if="searched && !found && !loading"
          class="not-found"
          role="alert"
        >
          <SearchX :size="35" />

          <h2>Booking not found</h2>

          <p>
            We could not find a reservation matching
            those details. Please check your booking
            reference and phone number.
          </p>

          <button
            type="button"
            class="text-btn"
            @click="reset"
          >
            Try again
          </button>
        </section>
      </Transition>

      <p v-if="errors.submit" class="error" role="alert">
        {{ errors.submit }}
      </p>

      <!-- BOOKING RESULT -->
      <Transition name="rise">

        <article
          v-if="found"
          ref="bookingTicket"
          tabindex="-1"
          class="booking-ticket"
          :key="found.id"
          aria-live="polite"
        >

          <!-- TICKET HEADER -->
          <div class="ticket-heading">

            <div class="ticket-success">
              <CircleCheck :size="22" />
              Booking found
            </div>

            <span
              class="status"
              :class="found.status"
            >
              <i></i>
              {{ statusLabel(found.status) }}
            </span>

          </div>

          <!-- BOOKING REFERENCE -->
          <div class="reference-section">

            <span>Booking reference</span>

            <div class="reference-row">
              <strong>{{ found.ref }}</strong>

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

            <small v-if="copyMessage" role="status">
              {{ copyMessage }}
            </small>

          </div>

          <div class="customer">
            <div class="customer-icon">
              <UserRound :size="23" />
            </div>

            <div>
              <span>Guest name</span>
              <h2>{{ found.name }}</h2>
            </div>
          </div>

          <!-- RESERVATION DETAILS -->
          <div class="details">

            <div class="detail">
              <CalendarDays :size="22" />

              <span>Date</span>

              <strong>
                {{ prettyDate(found.date) }}
              </strong>
            </div>

            <div class="detail">
              <Clock3 :size="22" />

              <span>Time</span>

              <strong>{{ found.time }}</strong>
            </div>

            <div class="detail">
              <UsersRound :size="22" />

              <span>Guests</span>

              <strong>
                {{ found.guests }}
                {{ Number(found.guests) === 1
                  ? 'guest'
                  : 'guests' }}
              </strong>
            </div>

          </div>

          <!-- EXTRA INFORMATION -->
          <div class="extra-details">

            <div>
              <Phone :size="17" />

              <span>Phone number</span>

              <strong>{{ found.phone }}</strong>
            </div>

            <div v-if="found.occasion">
              <PartyPopper :size="17" />

              <span>Occasion</span>

              <strong>{{ found.occasion }}</strong>
            </div>

          </div>

          <!-- STATUS MESSAGE -->
          <div class="status-message">
            <Info :size="19" />

            <p>{{ statusMessage(found.status) }}</p>
          </div>

          <!-- RESTAURANT INFORMATION -->
          <div class="restaurant">

            <div class="restaurant-icon">
              <UtensilsCrossed :size="23" />
            </div>

            <div>
              <strong>Morla Dining</strong>
              <p>{{ RESTAURANT.address }}</p>
            </div>

            <a
              :href="'tel:' + RESTAURANT.phone.replace(/\s/g, '')"
              aria-label="Call Morla Dining"
              class="contact-btn"
            >
              <PhoneCall :size="19" />
            </a>

          </div>

          <!-- ACTIONS -->
          <div class="ticket-actions">

            <button
              type="button"
              class="secondary-btn"
              @click="reset"
            >
              <Search :size="17" />
              Check another booking
            </button>

            <RouterLink
              to="/auth"
              class="primary-btn"
            >
              My reservations
              <ArrowRight :size="17" />
            </RouterLink>

          </div>

        </article>

      </Transition>

      <!-- HELP -->
      <div class="help">
        <Headphones :size="17" />

        <span>
          Need help with your reservation?

          <a
            :href="'tel:' + RESTAURANT.phone.replace(/\s/g, '')"
          >
            Contact us
          </a>
        </span>
      </div>

    </div>

  </main>
</template>

<script setup>
import {
  ref,
  reactive,
  nextTick
} from 'vue'

import {
  CalendarSearch,
  CalendarDays,
  Clock3,
  UsersRound,
  UserRound,
  Ticket,
  Search,
  SearchX,
  Phone,
  PhoneCall,
  ShieldCheck,
  CircleCheck,
  PartyPopper,
  UtensilsCrossed,
  Headphones,
  Info,
  ArrowRight,
  Copy,
  Check,
  LoaderCircle
} from 'lucide-vue-next'

import { RESTAURANT } from '../config'

import {
  findBooking
} from '../store/bookings'

// ======================================
// STATE
// ======================================

const referenceInput = ref(null)
const bookingTicket = ref(null)
const code = ref('')
const phone = ref('')
const found = ref(null)
const searched = ref(false)
const loading = ref(false)
const copied = ref(false)
const copyMessage = ref('')

const errors = reactive({})

// ======================================
// PHONE NORMALIZATION
// ======================================

function normalizePhone(value) {
  let digits = String(value || '').replace(/\D/g, '')

  if (
    digits.startsWith('00252') &&
    digits.length === 14
  ) {
    digits = digits.slice(5)
  } else if (
    digits.startsWith('252') &&
    digits.length === 12
  ) {
    digits = digits.slice(3)
  } else if (
    digits.startsWith('0') &&
    digits.length === 10
  ) {
    digits = digits.slice(1)
  }

  return digits
}

// ======================================
// VALIDATION
// ======================================

function clearErrors() {
  Object.keys(errors).forEach(key => {
    delete errors[key]
  })
}

function validate() {
  clearErrors()

  if (!code.value.trim()) {
    errors.code = 'Enter your booking reference.'
  } else if (!/^MD-[A-Z0-9]+$/i.test(code.value)) {
    errors.code = 'Enter a valid booking reference.'
  }

  if (!/^\d{9}$/.test(normalizePhone(phone.value))) {
    errors.phone = 'Enter a valid 9-digit phone number.'
  }

  return Object.keys(errors).length === 0
}

// ======================================
// CHECK BOOKING
// ======================================

async function checkBooking() {
  if (loading.value || !validate()) return

  loading.value = true
  found.value = null
  searched.value = false
  copied.value = false
  copyMessage.value = ''

  try {
    // Simulate demo request
    await new Promise(resolve => {
      setTimeout(resolve, 450)
    })

    const reference = code.value
      .trim()
      .toUpperCase()

    const fullPhone =
      '+252' + normalizePhone(phone.value)

    found.value = findBooking(
      reference,
      fullPhone
    ) || null

    searched.value = true

    await nextTick()

    if (found.value) {
      bookingTicket.value?.focus({ preventScroll: true })
      bookingTicket.value?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest'
        })
    }

  } catch {
    errors.submit =
      'Unable to check your reservation. Please try again.'
  } finally {
    loading.value = false
  }
}

// ======================================
// DEMO
// ======================================

function useDemo() {
  code.value = 'MD-DEMO1'
  phone.value = '615550101'

  resetResult()
}

// ======================================
// RESET
// ======================================

function resetResult() {
  found.value = null
  searched.value = false
  copied.value = false
  copyMessage.value = ''

  clearErrors()
}

async function reset() {
  code.value = ''
  phone.value = ''

  resetResult()
  await nextTick()
  referenceInput.value?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// ======================================
// COPY REFERENCE
// ======================================

async function copyReference() {
  if (!found.value) return

  try {
    await navigator.clipboard.writeText(
      found.value.ref
    )

    copied.value = true
    copyMessage.value = 'Reference copied.'

  } catch {
    copyMessage.value =
      'Please copy the reference manually.'
  }
}

// ======================================
// STATUS
// ======================================

function statusLabel(status) {
  const labels = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    seated: 'Seated',
    completed: 'Completed',
    cancelled: 'Cancelled'
  }

  return labels[status] || 'Unknown'
}

function statusMessage(status) {
  const messages = {
    pending:
      'Your reservation is awaiting confirmation from our team.',

    confirmed:
      'Your reservation is confirmed. We look forward to welcoming you.',

    seated:
      'Your reservation has been checked in. Enjoy your dining experience.',

    completed:
      'Thank you for dining with us. We hope to see you again.',

    cancelled:
      'This reservation has been cancelled. You can make a new booking anytime.'
  }

  return messages[status] ||
    'Contact our team for more information.'
}

// ======================================
// DATE
// ======================================

function prettyDate(date) {
  if (!date) return '—'

  const value = new Date(date + 'T00:00:00')

  if (Number.isNaN(value.getTime())) {
    return '—'
  }

  return value.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<style scoped>
.check-page {
  --wine: var(--maroon-900, #4a1015);
  --gold-accent: var(--gold-bright, #e6c978);
  --cream-text: #f4efe8;

  min-height: 100svh;
  padding: 125px 20px 75px;

  background:
    radial-gradient(
      ellipse at 80% 0%,
      #6a1f25,
      transparent 55%
    ),
    linear-gradient(145deg, #2b0a0d, #140406);

  color: var(--cream-text);
}

.check-page * {
  box-sizing: border-box;
}

.check-container {
  width: min(100%, 560px);
  margin: 0 auto;
  display: grid;
  gap: 24px;
}

/* PAGE HEADER */

.page-heading {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 12px;
}

.heading-icon {
  display: grid;
  place-items: center;
  width: 65px;
  height: 65px;
  background: #e6c9780d;
  color: var(--gold-accent);
  border: 1px solid #e6c97833;
  border-radius: 17px;
}

.eyebrow {
  font-size: 10px;
  letter-spacing: 4px;
  color: var(--gold-accent);
}

.page-heading h1 {
  font-family: var(--display, Georgia, serif);
  font-size: clamp(32px, 6vw, 48px);
  font-weight: 500;
  line-height: 1.15;
  margin: 0;
}

.page-heading p {
  max-width: 370px;
  margin: 0;
  color: #e6c9a0;
  font-size: 14px;
  line-height: 1.8;
}

/* SEARCH FORM */

.search-card {
  display: grid;
  gap: 20px;
  padding: 28px;
  background: #4a1015;
  border: 1px solid #e6c97833;
  border-radius: 18px;
  box-shadow: 0 20px 60px #0002;
}

.field {
  display: grid;
  gap: 9px;
}

.field > span {
  font-size: 13px;
  color: #f4efe8;
  font-weight: 500;
}

.input-wrapper {
  display: flex;
  align-items: center;
  min-width: 0;
  min-height: 52px;
  background: #ffffff08;
  border: 1px solid #e6c97844;
  border-radius: 10px;
  overflow: hidden;
  transition: border-color .2s;
}

.input-wrapper:focus-within {
  border-color: var(--gold-accent);
  box-shadow: 0 0 0 3px #e6c97811;
}

.input-wrapper > svg {
  color: #e6c9a0;
  margin-left: 15px;
  flex-shrink: 0;
}

.input-wrapper input {
  width: 100%;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  color: #f4efe8;
  font: inherit;
  font-size: 14px;
  padding: 15px;
}

.input-wrapper input::placeholder {
  color: #f4efe866;
}

.prefix {
  display: flex;
  align-items: center;
  padding: 0 14px;
  border-right: 1px solid #e6c97833;
  font-size: 14px;
  white-space: nowrap;
}

/* BUTTONS */

.primary-btn,
.secondary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 49px;
  padding: 13px 18px;
  border: 1px solid transparent;
  border-radius: 10px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background .2s, transform .2s;
}

.primary-btn {
  background: var(--gold-accent, #e6c978);
  color: #4a1015;
}

.primary-btn:not(:disabled):hover {
  background: #f0d68c;
  transform: translateY(-1px);
}

.primary-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.secondary-btn {
  background: transparent;
  border-color: #d9c8ad;
  color: #4a1015;
}

.secondary-btn:hover {
  background: #f0e5d4;
}

.demo-btn,
.text-btn {
  border: none;
  background: none;
  color: #e6c978;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
}

.privacy-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding-top: 15px;
  border-top: 1px solid #e6c97822;
  color: #e6c9a0;
  font-size: 11px;
  text-align: center;
}

/* ERRORS */

.error {
  color: #ffb4b4;
  font-size: 12px;
  line-height: 1.6;
}

.not-found {
  display: grid;
  justify-items: center;
  gap: 13px;
  text-align: center;
  padding: 27px;
  border: 1px solid #ffb4b433;
  background: #ffb4b409;
  border-radius: 14px;
}

.not-found svg {
  color: #ffb4b4;
}

.not-found h2 {
  font-family: var(--display, Georgia, serif);
  font-weight: 500;
  font-size: 26px;
  margin: 0;
}

.not-found p {
  color: #e6c9a0;
  font-size: 13px;
  line-height: 1.7;
  margin: 0;
}

/* BOOKING TICKET */

.booking-ticket {
  display: grid;
  gap: 22px;
  padding: 25px;
  background: #fffaf2;
  color: #4a1015;
  border: 1px solid #e9dcc4;
  border-radius: 18px;
  box-shadow: 0 20px 70px #0003;
}

.ticket-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.ticket-success {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #367349;
  font-size: 13px;
  font-weight: 600;
}

/* BOOKING STATUS */

.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border-radius: 20px;
  background: #eee8df;
  color: #806b63;
  font-size: 11px;
  font-weight: 600;
}

.status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.status.pending {
  background: #fbefd3;
  color: #94651f;
}

.status.confirmed {
  background: #e5eee4;
  color: #367349;
}

.status.seated {
  background: #e3ecf6;
  color: #315d88;
}

.status.completed {
  background: #ede8df;
  color: #73634a;
}

.status.cancelled {
  background: #f7e2e2;
  color: #aa343b;
}

/* BOOKING REFERENCE */

.reference-section {
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 20px;
  background: #f7f2eb;
  border: 1px dashed #c9a24c;
  border-radius: 11px;
}

.reference-section > span {
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #806b63;
  font-size: 10px;
}

.reference-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.reference-row strong {
  font-family: var(--display, Georgia, serif);
  font-size: clamp(24px, 5vw, 34px);
  letter-spacing: 3px;
  overflow-wrap: anywhere;
}

.reference-section small {
  color: #806b63;
  font-size: 11px;
}

.copy-btn,
.contact-btn {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  background: #fffaf2;
  color: #4a1015;
  border: 1px solid #e9dcc4;
  border-radius: 8px;
  cursor: pointer;
}

/* CUSTOMER */

.customer {
  display: flex;
  align-items: center;
  gap: 12px;
}

.customer-icon,
.restaurant-icon {
  display: grid;
  place-items: center;
  width: 45px;
  height: 45px;
  flex-shrink: 0;
  background: #f0e5d4;
  border-radius: 10px;
}

.customer span {
  font-size: 11px;
  color: #806b63;
}

.customer h2 {
  font-family: var(--display, Georgia, serif);
  font-size: 24px;
  font-weight: 500;
  margin: 4px 0 0;
}

/* DETAILS */

.details {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 9px;
}

.detail {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 9px;
  padding: 16px 8px;
  background: #f7f2eb;
  border: 1px solid #e9dcc4;
  border-radius: 10px;
  text-align: center;
}

.detail svg {
  color: #a47f33;
}

.detail span {
  color: #806b63;
  font-size: 11px;
}

.detail strong {
  font-size: 13px;
  font-weight: 500;
}

/* EXTRA DETAILS */

.extra-details {
  display: grid;
  gap: 14px;
}

.extra-details > div {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
}

.extra-details svg {
  color: #a47f33;
}

.extra-details span {
  color: #806b63;
}

.extra-details strong {
  margin-left: auto;
  font-weight: 500;
}

/* STATUS INFORMATION */

.status-message {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 15px;
  background: #f0e5d4;
  border-radius: 10px;
}

.status-message svg {
  color: #9a7630;
  flex-shrink: 0;
}

.status-message p {
  font-size: 12px;
  color: #80685e;
  line-height: 1.7;
  margin: 0;
}

/* RESTAURANT */

.restaurant {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 0;
  border-top: 1px dashed #d9c8ad;
  border-bottom: 1px dashed #d9c8ad;
}

.restaurant strong {
  font-size: 14px;
}

.restaurant p {
  color: #806b63;
  font-size: 11px;
  margin: 5px 0 0;
}

.restaurant .contact-btn {
  margin-left: auto;
  flex-shrink: 0;
}

.ticket-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

/* HELP */

.help {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #e6c9a0;
  font-size: 12px;
  text-align: center;
}

.help a {
  color: #e6c978;
  text-decoration: underline;
}

/* ANIMATION */

.spinner {
  animation: spin .8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.rise-enter-active,
.rise-leave-active {
  transition: opacity .3s, transform .3s;
}

.rise-enter-from,
.rise-leave-to {
  opacity: 0;
  transform: translateY(15px);
}

button:focus-visible,
a:focus-visible {
  outline: 2px solid #c9a24c;
  outline-offset: 3px;
}

/* MOBILE */

@media (max-width: 600px) {
  .check-page {
    padding: 100px 15px 50px;
  }

  .search-card,
  .booking-ticket {
    padding: 20px;
  }

  .ticket-actions {
    grid-template-columns: 1fr;
  }

  .detail strong {
    font-size: 11px;
  }

  .help {
    align-items: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: .01ms !important;
    animation-duration: .01ms !important;
  }
}
</style>
