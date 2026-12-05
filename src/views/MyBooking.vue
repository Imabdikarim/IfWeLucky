
<template>
  <section class="reservations-page">

    <!-- PAGE HEADER -->
    <header class="page-header">
      <div class="heading">
        <div class="header-icon">
          <CalendarDays :size="25" />
        </div>

        <div>
          <h1>My reservations</h1>
          <p>View and manage your dining reservations.</p>
        </div>
      </div>

      <RouterLink to="/book" class="primary-btn">
        <Plus :size="18" />
        New reservation
      </RouterLink>
    </header>

    <!-- VERIFIED ACCOUNT -->
    <div class="account-card">
      <div class="account-icon">
        <ShieldCheck :size="23" />
      </div>

      <div class="account-info">
        <strong>{{ auth.user?.phone }}</strong>
        <p>Reservations linked to your account</p>
      </div>

      <span class="verified">
        <CheckCircle2 :size="13" />
        {{ auth.user?.demo ? 'Demo verified' : 'Verified' }}
      </span>
    </div>

    <!-- STATISTICS -->
    <div class="stats">
      <div class="stat-card">
        <div class="stat-icon">
          <CalendarDays :size="21" />
        </div>
        <span>Total reservations</span>
        <strong>{{ bookings.length }}</strong>
      </div>

      <div class="stat-card">
        <div class="stat-icon pending-icon">
          <Clock3 :size="21" />
        </div>
        <span>Pending</span>
        <strong>{{ pendingCount }}</strong>
      </div>

      <div class="stat-card">
        <div class="stat-icon confirmed-icon">
          <CalendarCheck :size="21" />
        </div>
        <span>Confirmed</span>
        <strong>{{ confirmedCount }}</strong>
      </div>
    </div>

    <!-- FILTER TABS -->
    <div class="toolbar">
      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          :class="{ active: filter === tab.value }"
          :aria-pressed="filter === tab.value"
          @click="filter = tab.value"
        >
          {{ tab.label }}

          <span class="tab-count">
            {{ countStatus(tab.value) }}
          </span>
        </button>
      </div>
    </div>

    <div class="list-heading">
      <p>
        Showing {{ filteredBookings.length }}
        {{ filteredBookings.length === 1
          ? 'reservation'
          : 'reservations' }}
      </p>

      <select
        v-model="sortOrder"
        class="sort-select"
        aria-label="Sort reservations"
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="upcoming">Reservation date</option>
      </select>
    </div>

    <!-- EMPTY STATE -->
    <div
      v-if="!filteredBookings.length"
      class="empty-state"
    >
      <div class="empty-icon">
        <CalendarDays :size="36" />
      </div>

      <h2>
        {{ bookings.length
          ? 'No matching reservations'
          : 'No reservations yet' }}
      </h2>

      <p>
        {{ bookings.length
          ? 'Choose another filter to see your reservations.'
          : 'Your table is waiting. Make your first reservation at Morla Dining.' }}
      </p>

      <RouterLink
        v-if="!bookings.length"
        to="/book"
        class="primary-btn"
      >
        <CalendarPlus :size="18" />
        Book a table
      </RouterLink>

      <button
        v-else
        class="secondary-btn"
        @click="filter = 'all'"
      >
        View all reservations
      </button>
    </div>

    <!-- BOOKING LIST -->
    <TransitionGroup
      v-else
      name="booking"
      tag="div"
      class="booking-list"
    >
      <article
        v-for="booking in filteredBookings"
        :key="booking.id"
        class="booking-card"
      >
        <!-- BOOKING HEADER -->
        <div class="booking-header">
          <div class="booking-identity">
            <div class="booking-icon">
              <UtensilsCrossed :size="22" />
            </div>

            <div>
              <span class="restaurant-name">
                Morla Dining
              </span>

              <strong class="reference">
                {{ booking.ref }}
              </strong>
            </div>
          </div>

          <span
            class="status"
            :class="booking.status"
          >
            <i></i>
            {{ statusLabel(booking.status) }}
          </span>
        </div>

        <!-- RESERVATION DETAILS -->
        <div class="booking-details">

          <div class="detail">
            <CalendarDays :size="20" />

            <div>
              <span>Reservation date</span>
              <strong>{{ pretty(booking.date) }}</strong>
            </div>
          </div>

          <div class="detail">
            <Clock3 :size="20" />

            <div>
              <span>Time</span>
              <strong>{{ booking.time }}</strong>
            </div>
          </div>

          <div class="detail">
            <UsersRound :size="20" />

            <div>
              <span>Guests</span>
              <strong>
                {{ booking.guests }}
                {{ booking.guests === 1
                  ? 'guest'
                  : 'guests' }}
              </strong>
            </div>
          </div>

        </div>

        <!-- CUSTOMER -->
        <div class="booking-footer">

          <div class="customer">
            <UserRound :size="16" />
            <span>{{ booking.name }}</span>
          </div>

          <button
            type="button"
            class="details-btn"
            :aria-expanded="expanded === booking.id"
            @click="toggleDetails(booking.id)"
          >
            {{ expanded === booking.id
              ? 'Hide details'
              : 'View details' }}

            <ChevronDown
              :size="16"
              :class="{
                rotated: expanded === booking.id
              }"
            />
          </button>

        </div>

        <!-- EXPANDED INFORMATION -->
        <Transition name="expand">
          <div
            v-if="expanded === booking.id"
            class="expanded"
          >

            <div class="info-grid">

              <div class="info-item">
                <span>Booking reference</span>

                <div class="copy-row">
                  <strong>{{ booking.ref }}</strong>

                  <button
                    type="button"
                    class="copy-btn"
                    aria-label="Copy booking reference"
                    @click="copyReference(booking.ref)"
                  >
                    <Check
                      v-if="copied === booking.ref"
                      :size="15"
                    />
                    <Copy v-else :size="15" />
                  </button>
                </div>
              </div>

              <div class="info-item">
                <span>Customer name</span>
                <strong>{{ booking.name }}</strong>
              </div>

              <div class="info-item">
                <span>Phone number</span>
                <strong>{{ booking.phone }}</strong>
              </div>

              <div class="info-item">
                <span>Email</span>
                <strong>
                  {{ booking.email || 'Not provided' }}
                </strong>
              </div>

              <div class="info-item">
                <span>Occasion</span>
                <strong>
                  {{ booking.occasion || 'None' }}
                </strong>
              </div>

              <div class="info-item">
                <span>Booking source</span>
                <strong class="capitalize">
                  {{ booking.source || 'Online' }}
                </strong>
              </div>

              <div class="info-item full-width">
                <span>Special requests</span>
                <strong>
                  {{ booking.notes || 'No special requests' }}
                </strong>
              </div>

            </div>

            <!-- CANCEL RESERVATION -->
            <div
              v-if="canCancel(booking)"
              class="cancel-section"
            >
              <div>
                <strong>Need to change your plans?</strong>
                <p>You can cancel this reservation.</p>
              </div>

              <button
                type="button"
                class="danger-btn"
                @click="requestCancel(booking)"
              >
                <XCircle :size="16" />
                Cancel booking
              </button>
            </div>

          </div>
        </Transition>

      </article>
    </TransitionGroup>

    <!-- FEEDBACK -->
    <Transition name="toast">
      <div
        v-if="message"
        class="notification"
        role="status"
      >
        <Info :size="20" />
        <span>{{ message }}</span>

        <button
          type="button"
          aria-label="Dismiss message"
          @click="message = ''"
        >
          <X :size="17" />
        </button>
      </div>
    </Transition>

    <!-- CANCEL CONFIRMATION MODAL -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="cancelTarget"
          class="modal-overlay"
          @click.self="cancelTarget = null"
          @keydown.esc="cancelTarget = null"
        >
          <section
            class="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
          >
            <div class="modal-icon">
              <AlertTriangle :size="28" />
            </div>

            <h2 id="cancel-title">
              Cancel reservation?
            </h2>

            <p>
              Are you sure you want to cancel reservation
              <strong>{{ cancelTarget.ref }}</strong>?
              This action cannot be undone by you.
            </p>

            <div class="modal-actions">

              <button
                ref="keepButton"
                type="button"
                class="secondary-btn"
                @click="cancelTarget = null"
              >
                Keep reservation
              </button>

              <button
                type="button"
                class="confirm-cancel"
                @click="confirmCancel"
              >
                Yes, cancel
              </button>

            </div>
          </section>
        </div>
      </Transition>
    </Teleport>

  </section>
</template>

<script setup>
import {
  ref,
  computed,
  watch,
  nextTick,
  onBeforeUnmount
} from 'vue'

import {
  CalendarDays,
  CalendarCheck,
  CalendarPlus,
  Clock3,
  UsersRound,
  UserRound,
  ShieldCheck,
  CheckCircle2,
  Plus,
  UtensilsCrossed,
  ChevronDown,
  Copy,
  Check,
  XCircle,
  AlertTriangle,
  Info,
  X
} from 'lucide-vue-next'

import { auth } from '../store/auth'

import {
  store,
  setStatus,
  today
} from '../store/bookings'

// ==========================================
// STATE
// ==========================================

const filter = ref('all')
const sortOrder = ref('newest')
const expanded = ref(null)
const copied = ref('')
const cancelTarget = ref(null)
const keepButton = ref(null)
const message = ref('')

let messageTimer = null

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Seated', value: 'seated' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' }
]

// ==========================================
// PHONE NORMALIZATION
// ==========================================

function normalizePhone(phone) {
  let digits = String(phone || '').replace(/\D/g, '')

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

// ==========================================
// AUTOMATIC CUSTOMER BOOKINGS
// ==========================================

// No phone input.
// No booking reference input.
// Automatically reactive from your existing store.

const bookings = computed(() => {
  if (!auth.user?.verified || !auth.user?.phone) {
    return []
  }

  const phone = normalizePhone(auth.user.phone)

  if (!/^\d{9}$/.test(phone)) {
    return []
  }

  return store.items.filter(
    booking => normalizePhone(booking.phone) === phone
  )
})

// ==========================================
// STATISTICS
// ==========================================

const pendingCount = computed(() =>
  bookings.value.filter(
    booking => booking.status === 'pending'
  ).length
)

const confirmedCount = computed(() =>
  bookings.value.filter(
    booking => booking.status === 'confirmed'
  ).length
)

function countStatus(status) {
  if (status === 'all') {
    return bookings.value.length
  }

  return bookings.value.filter(
    booking => booking.status === status
  ).length
}

// ==========================================
// FILTERING AND SORTING
// ==========================================

const filteredBookings = computed(() => {
  const result = bookings.value.filter(booking =>
    filter.value === 'all' ||
    booking.status === filter.value
  )

  return [...result].sort((a, b) => {
    if (sortOrder.value === 'upcoming') {
      return `${a.date} ${a.time}`.localeCompare(
        `${b.date} ${b.time}`
      )
    }

    if (sortOrder.value === 'oldest') {
      return String(a.createdAt || '')
        .localeCompare(String(b.createdAt || ''))
    }

    return String(b.createdAt || '')
      .localeCompare(String(a.createdAt || ''))
  })
})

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

function toggleDetails(id) {
  expanded.value =
    expanded.value === id ? null : id
}

// ==========================================
// CANCEL BOOKING
// ==========================================

function canCancel(booking) {
  if (
    !['pending', 'confirmed'].includes(booking.status)
  ) {
    return false
  }

  if (booking.date < today()) {
    return false
  }

  if (booking.date === today()) {
    const now = new Date()

    const [hours, minutes] = booking.time
      .split(':')
      .map(Number)

    return hours * 60 + minutes >
      now.getHours() * 60 + now.getMinutes()
  }

  return true
}

function requestCancel(booking) {
  if (!canCancel(booking)) return

  cancelTarget.value = booking
}

function confirmCancel() {
  if (!cancelTarget.value) return

  // Check ownership and latest booking status.
  const booking = bookings.value.find(
    item => item.id === cancelTarget.value.id
  )

  if (!booking || !canCancel(booking)) {
    cancelTarget.value = null
    notify('This reservation cannot be cancelled.')
    return
  }

  const id = booking.id

  try {
    setStatus(id, 'cancelled')

    const updated = store.items.find(
      item => item.id === id
    )

    if (updated?.status !== 'cancelled') {
      throw new Error('Cancellation failed')
    }

    cancelTarget.value = null
    notify('Your reservation has been cancelled.')

  } catch {
    cancelTarget.value = null
    notify('Unable to cancel your reservation.')
  }
}

// ==========================================
// COPY REFERENCE
// ==========================================

async function copyReference(reference) {
  try {
    await navigator.clipboard.writeText(reference)

    copied.value = reference
    notify('Booking reference copied.')

  } catch {
    notify('Unable to copy. Please copy the code manually.')
  }
}

// ==========================================
// NOTIFICATION
// ==========================================

function notify(text) {
  clearTimeout(messageTimer)

  message.value = text

  messageTimer = setTimeout(() => {
    message.value = ''
    copied.value = ''
  }, 3500)
}

// ==========================================
// DATE FORMAT
// ==========================================

function pretty(date) {
  if (!date) return '—'

  const value = new Date(date + 'T00:00:00')

  if (Number.isNaN(value.getTime())) return '—'

  return value.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

watch(cancelTarget, async (value) => {
  if (value) {
    await nextTick()
    keepButton.value?.focus()
  }
})

// Reset private UI state when account changes.
watch(
  () => auth.user?.phone,
  () => {
    expanded.value = null
    cancelTarget.value = null
    filter.value = 'all'
    message.value = ''
    copied.value = ''
  }
)

onBeforeUnmount(() => {
  clearTimeout(messageTimer)
})
</script>

<style scoped>
/* ==========================================
   MORLA DINING — MY RESERVATIONS
========================================== */

.reservations-page {
  --wine: var(--maroon-900, #4a1015);
  --gold: var(--gold, #c9a24c);
  --cream: #f7f2eb;
  --line: #e9dccb;
  --muted: #806b63;

  width: 100%;
  min-width: 0;
  color: var(--wine);
}

.reservations-page * {
  box-sizing: border-box;
}

/* HEADER */

.page-header,
.heading {
  display: flex;
  align-items: center;
  gap: 14px;
}

.page-header {
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.header-icon {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: #f0e5d4;
  color: var(--wine);
  border-radius: 12px;
}

h1 {
  font-family: var(--display, Georgia, serif);
  font-size: clamp(25px, 4vw, 34px);
  font-weight: 500;
  line-height: 1.2;
  margin: 0;
}

p {
  color: var(--muted);
  font-size: 12px;
  margin: 5px 0 0;
  line-height: 1.6;
}

/* BUTTONS */

.primary-btn,
.secondary-btn,
.danger-btn,
.confirm-cancel {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 43px;
  padding: 12px 17px;
  border-radius: 9px;
  border: 1px solid transparent;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: .2s ease;
}

.primary-btn {
  background: var(--wine, #4a1015);
  color: #e6c978;
}

.primary-btn:hover {
  background: #6a1f25;
}

.secondary-btn {
  background: #f7f2eb;
  color: #4a1015;
  border-color: #e9dccb;
}

.secondary-btn:hover {
  border-color: #c9a24c;
}

/* ACCOUNT */

.account-card {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 15px;
  background: var(--cream);
  border: 1px solid var(--line);
  border-radius: 12px;
  margin-bottom: 20px;
}

.account-icon {
  width: 41px;
  height: 41px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #f0e5d4;
  color: #9a7630;
}

.account-info {
  flex: 1;
  min-width: 0;
}

.account-info strong {
  font-size: 13px;
}

.account-info p {
  font-size: 11px;
}

.verified {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #e5eee4;
  color: #367349;
  border-radius: 6px;
  padding: 6px 9px;
  font-size: 10px;
  font-weight: 600;
}

/* STATISTICS */

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.stat-card {
  display: grid;
  gap: 11px;
  padding: 17px;
  background: var(--cream);
  border: 1px solid var(--line);
  border-radius: 12px;
}

.stat-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  background: #f0e5d4;
  color: var(--wine);
  border-radius: 9px;
}

.pending-icon {
  color: #986610;
  background: #fbefd3;
}

.confirmed-icon {
  color: #367349;
  background: #e5eee4;
}

.stat-card span {
  color: var(--muted);
  font-size: 11px;
}

.stat-card strong {
  font-size: 30px;
  line-height: 1;
  font-weight: 500;
}

/* TABS */

.toolbar {
  border-bottom: 1px solid var(--line);
}

.tabs {
  display: flex;
  gap: 18px;
  overflow-x: auto;
  scrollbar-width: thin;
}

.tabs button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 12px 0;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
}

.tabs button.active {
  color: var(--wine);
  border-bottom-color: var(--wine);
  font-weight: 600;
}

.tab-count {
  background: #eee5d9;
  color: #806b63;
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 10px;
}

.active .tab-count {
  color: #4a1015;
  background: #e6c978;
}

.list-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 16px 0;
}

.sort-select {
  color: var(--wine);
  background: var(--cream);
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 8px;
  font-family: inherit;
  font-size: 11px;
}

/* BOOKINGS */

.booking-list {
  display: grid;
  gap: 14px;
}

.booking-card {
  border: 1px solid var(--line);
  background: #fffaf2;
  border-radius: 13px;
  overflow: hidden;
  transition: box-shadow .2s;
}

.booking-card:hover {
  box-shadow: 0 5px 18px #4a101508;
}

.booking-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 17px;
}

.booking-identity {
  display: flex;
  align-items: center;
  gap: 12px;
}

.booking-icon {
  width: 43px;
  height: 43px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: #f0e5d4;
  border-radius: 10px;
  color: var(--wine);
}

.restaurant-name {
  display: block;
  color: var(--muted);
  font-size: 10px;
  margin-bottom: 4px;
}

.reference {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: .5px;
  overflow-wrap: anywhere;
}

/* STATUS BADGES */

.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: #eee8df;
  color: #806b63;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
}

.status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.status.pending {
  background: #fbefd3;
  color: #986610;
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

/* RESERVATION DETAILS */

.booking-details {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  padding: 18px 17px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.detail {
  display: flex;
  align-items: center;
  gap: 10px;
}

.detail svg {
  color: #a47f33;
  flex-shrink: 0;
}

.detail span,
.detail strong {
  display: block;
}

.detail span {
  color: var(--muted);
  font-size: 10px;
  margin-bottom: 5px;
}

.detail strong {
  font-size: 12px;
  font-weight: 500;
}

/* CUSTOMER FOOTER */

.booking-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 17px;
}

.customer,
.details-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
}

.customer {
  color: var(--muted);
}

.details-btn {
  background: transparent;
  border: none;
  color: var(--wine);
  font-weight: 600;
  cursor: pointer;
}

.details-btn svg {
  transition: transform .2s;
}

.rotated {
  transform: rotate(180deg);
}

/* EXPANDED DETAILS */

.expanded {
  padding: 20px 17px;
  background: var(--cream);
  border-top: 1px solid var(--line);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.info-item {
  display: grid;
  align-content: start;
  gap: 6px;
}

.info-item > span {
  color: var(--muted);
  font-size: 11px;
}

.info-item strong {
  font-size: 12px;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.full-width {
  grid-column: 1 / -1;
}

.capitalize {
  text-transform: capitalize;
}

.copy-row {
  display: flex;
  align-items: center;
  gap: 7px;
}

.copy-btn {
  display: grid;
  place-items: center;
  background: #fffaf2;
  color: var(--wine);
  border: 1px solid var(--line);
  border-radius: 5px;
  width: 27px;
  height: 27px;
  cursor: pointer;
}

/* CANCEL BOOKING */

.cancel-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  border-top: 1px solid var(--line);
  padding-top: 18px;
  margin-top: 20px;
}

.cancel-section strong {
  font-size: 12px;
  font-weight: 600;
}

.cancel-section p {
  font-size: 11px;
}

.danger-btn {
  border-color: #e8c4c4;
  background: #f9eaea;
  color: #a52b32;
}

.danger-btn:hover {
  background: #f3dada;
}

/* EMPTY STATE */

.empty-state {
  display: grid;
  justify-items: center;
  gap: 13px;
  text-align: center;
  padding: 50px 20px;
  border: 1px dashed var(--line);
  border-radius: 13px;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  background: #f0e5d4;
  color: var(--wine);
  border-radius: 50%;
}

.empty-state h2 {
  font-family: var(--display, Georgia, serif);
  font-size: 25px;
  font-weight: 500;
  margin: 0;
}

.empty-state p {
  max-width: 320px;
}

.empty-state .primary-btn {
  margin-top: 5px;
}

/* NOTIFICATION */

.notification {
  position: fixed;
  z-index: 100;
  right: 24px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 18px;
  max-width: calc(100vw - 48px);
  background: #4a1015;
  color: #f4efe8;
  border: 1px solid #c9a24c;
  border-radius: 12px;
  box-shadow: 0 10px 35px #0002;
  font-size: 13px;
}

.notification > svg {
  color: #e6c978;
  flex-shrink: 0;
}

.notification button {
  display: grid;
  place-items: center;
  border: 0;
  background: none;
  color: #e6c978;
  cursor: pointer;
}

/* CANCEL MODAL */

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: 20px;
  background: #14040699;
  backdrop-filter: blur(5px);
}

.modal-card {
  box-sizing: border-box;
  width: min(100%, 420px);
  padding: 28px;
  border: 1px solid #e9dccb;
  border-radius: 17px;
  background: #fffaf2;
  color: #4a1015;
  text-align: center;
  box-shadow: 0 20px 70px #0003;
}

.modal-icon {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  margin: 0 auto 17px;
  border-radius: 50%;
  background: #f9eaea;
  color: #a52b32;
}

.modal-card h2 {
  margin: 0;
  font-family: Georgia, serif;
  font-size: 26px;
  font-weight: 500;
}

.modal-card p {
  color: #806b63;
  font-size: 13px;
  line-height: 1.7;
  margin: 13px 0 22px;
}

.modal-actions {
  display: flex;
  gap: 9px;
}

.modal-actions button {
  flex: 1;
}

.confirm-cancel {
  background: #a52b32;
  color: white;
}

.confirm-cancel:hover {
  background: #8d2229;
}

/* ANIMATIONS */

.booking-enter-active,
.booking-leave-active,
.booking-move {
  transition: opacity .25s, transform .25s;
}

.booking-enter-from,
.booking-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.expand-enter-active,
.expand-leave-active,
.modal-enter-active,
.modal-leave-active,
.toast-enter-active,
.toast-leave-active {
  transition: opacity .2s, transform .2s;
}

.expand-enter-from,
.expand-leave-to,
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

button:focus-visible,
a:focus-visible,
select:focus-visible {
  outline: 2px solid #c9a24c;
  outline-offset: 3px;
}

/* RESPONSIVE */

@media (max-width: 600px) {
  .page-header > .primary-btn {
    width: 100%;
  }

  .header-icon {
    width: 45px;
    height: 45px;
  }

  .stats {
    gap: 7px;
  }

  .stat-card {
    padding: 12px;
  }

  .stat-card strong {
    font-size: 24px;
  }

  .stat-card span {
    font-size: 10px;
  }

  .tabs {
    gap: 15px;
  }

  .booking-details {
    gap: 8px;
  }

  .detail {
    flex-direction: column;
    align-items: flex-start;
  }

  .detail strong {
    font-size: 11px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .cancel-section .danger-btn {
    width: 100%;
  }

  .modal-actions {
    flex-direction: column;
  }

  .notification {
    right: 14px;
    bottom: 14px;
    max-width: calc(100vw - 28px);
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
