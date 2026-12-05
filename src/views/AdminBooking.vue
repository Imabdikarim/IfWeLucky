<template>
  <main class="admin">
    <!-- LOGIN -->
    <section v-if="!authed" class="login">
      <form class="box" @submit.prevent="login">
        <LogoMark :size="52" />
        <h1>Staff bookings</h1>
        <p>Enter the staff PIN to see every booking.</p>
        <input class="input" type="password" v-model="pin" placeholder="Staff PIN" autocomplete="current-password" />
        <p v-if="bad" class="error" role="alert">That PIN is not correct. Try again.</p>
        <button class="btn">Open dashboard</button>
      </form>
    </section>

    <!-- DASHBOARD -->
    <template v-else>
      <header class="top">
        <div class="wrap trow">
          <div>
            <h1>Staff bookings</h1>
            <p>All reservations, updated live as guests book.</p>
          </div>
          <div class="actions">
            <button class="btn small" @click="adding = true">Add walk-in</button>
            <button class="btn small ghost" @click="exportCsv">Export CSV</button>
            <button class="btn small ghost" @click="logout">Sign out</button>
          </div>
        </div>
      </header>

      <div class="wrap body">
        <div class="stats">
          <div v-for="(s, i) in stats" :key="s.label" class="stat" :style="{ '--i': i }">
            <b>{{ s.value }}</b><span>{{ s.label }}</span>
          </div>
        </div>

        <div class="filters">
          <input class="f" v-model="q" placeholder="Search name, phone or code" aria-label="Search" />
          <input class="f" type="date" v-model="day" aria-label="Filter by date" />
          <select class="f" v-model="st" aria-label="Filter by status">
            <option value="">All statuses</option>
            <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
          </select>
          <button class="clear" v-if="q || day || st" @click="q = day = st = ''">Clear filters</button>
        </div>

        <div class="tablewrap">
          <table>
            <thead>
              <tr><th>Code</th><th>Guest</th><th>Date</th><th>Time</th><th>Guests</th><th>Status</th><th></th></tr>
            </thead>
            <TransitionGroup tag="tbody" name="row">
              <tr v-for="b in rows" :key="b.id" :class="{ flash: b.id === lastId }">
                <td class="mono">{{ b.ref }}<small v-if="b.source === 'walk-in'">walk-in</small></td>
                <td>
                  <strong>{{ b.name }}</strong>
                  <small><a :href="'tel:' + b.phone.replace(/\s/g, '')">{{ b.phone }}</a><template v-if="b.email"> · {{ b.email }}</template></small>
                  <small v-if="b.occasion || b.notes" class="note">{{ [b.occasion, b.notes].filter(Boolean).join(' · ') }}</small>
                </td>
                <td>{{ short(b.date) }}</td>
                <td>{{ b.time }}</td>
                <td>{{ b.guests }}</td>
                <td>
                  <select class="pill" :class="b.status" :value="b.status" @change="setStatus(b.id, $event.target.value)" aria-label="Change status">
                    <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
                  </select>
                </td>
                <td class="end"><button class="del" @click="remove(b)" aria-label="Delete booking">Delete</button></td>
              </tr>
            </TransitionGroup>
          </table>
          <p v-if="!rows.length" class="empty">No bookings match. Clear the filters or add a walk-in.</p>
        </div>
      </div>

      <!-- WALK-IN MODAL -->
      <Transition name="modal">
        <div v-if="adding" class="overlay" @click.self="adding = false">
          <form class="modal" @submit.prevent="addWalkIn">
            <h2>Add walk-in booking</h2>
            <div class="g2">
              <label>Name<input class="f" v-model="w.name" required /></label>
              <label>Phone<input class="f" v-model="w.phone" required /></label>
              <label>Date<input class="f" type="date" v-model="w.date" required /></label>
              <label>Time
                <select class="f" v-model="w.time" required>
                  <option v-for="t in SLOTS" :key="t" :value="t">{{ t }} ({{ seatsLeft(w.date, t) }} seats left)</option>
                </select>
              </label>
              <label>Guests<input class="f" type="number" min="1" :max="MAX_PARTY" v-model.number="w.guests" required /></label>
              <label>Notes<input class="f" v-model="w.notes" /></label>
            </div>
            <div class="actions end">
              <button type="button" class="btn small ghost dk" @click="adding = false">Cancel</button>
              <button class="btn small dark">Save booking</button>
            </div>
          </form>
        </div>
      </Transition>
    </template>
  </main>
</template>

<script setup>
import { computed, reactive, ref, watchEffect } from 'vue'
import LogoMark from '../components/LogoMark.vue'
import { STAFF_PIN, SLOTS, MAX_PARTY } from '../config'
import { store, STATUSES, setStatus, removeBooking, createBooking, seatsLeft, today } from '../store/bookings'

const authed = ref(sessionStorage.getItem('morla.staff') === '1')
const pin = ref(''), bad = ref(false)
function login() {
  if (pin.value === STAFF_PIN) { authed.value = true; sessionStorage.setItem('morla.staff', '1'); bad.value = false }
  else bad.value = true
}
function logout() { authed.value = false; sessionStorage.removeItem('morla.staff'); pin.value = '' }

const q = ref(''), day = ref(''), st = ref('')
const rows = computed(() => {
  const s = q.value.trim().toLowerCase()
  return [...store.items]
    .filter((b) => (!day.value || b.date === day.value) && (!st.value || b.status === st.value))
    .filter((b) => !s || [b.name, b.phone, b.ref, b.email].join(' ').toLowerCase().includes(s))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
})

const stats = computed(() => {
  const t = store.items.filter((b) => b.date === today() && b.status !== 'cancelled')
  return [
    { label: 'Bookings today', value: t.length },
    { label: 'Guests today', value: t.reduce((n, b) => n + b.guests, 0) },
    { label: 'Waiting for confirmation', value: store.items.filter((b) => b.status === 'pending').length },
    { label: 'All bookings', value: store.items.length },
  ]
})

const short = (d) => new Date(d + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
function remove(b) { if (confirm(`Delete the booking for ${b.name}?`)) removeBooking(b.id) }

// Highlight newest booking briefly
const lastId = ref(null)
let known = new Set(store.items.map((b) => b.id))
watchEffect(() => {
  store.items.forEach((b) => { if (!known.has(b.id)) { lastId.value = b.id; known.add(b.id); setTimeout(() => (lastId.value = null), 2500) } })
})

const adding = ref(false)
const w = reactive({ name: '', phone: '', date: today(), time: SLOTS[0], guests: 2, notes: '' })
function addWalkIn() {
  if (seatsLeft(w.date, w.time) < w.guests && !confirm('That time is over capacity. Add it anyway?')) return
  createBooking({ ...w }, { source: 'walk-in', status: 'confirmed' })
  Object.assign(w, { name: '', phone: '', guests: 2, notes: '' })
  adding.value = false
}

function exportCsv() {
  const head = ['code', 'name', 'phone', 'email', 'date', 'time', 'guests', 'status', 'occasion', 'notes']
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const csv = [head.join(','), ...rows.value.map((b) => head.map((h) => esc(h === 'code' ? b.ref : b[h])).join(','))].join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  a.download = `morla-bookings-${today()}.csv`
  a.click()
}
</script>

<style scoped>
.admin { min-height: 100svh; background: var(--paper); color: var(--ink); }
.login { min-height: 100svh; display: grid; place-items: center; padding: 6rem 1rem 3rem; background: radial-gradient(80% 60% at 50% 0%, var(--maroon-700), var(--maroon-900)); color: var(--cream); }
.box { width: min(400px, 100%); display: grid; gap: 1rem; justify-items: center; text-align: center; animation: in .9s var(--ease) both; }
.box .input { text-align: center; }
.box .btn { width: 100%; }
.box h1 { font-size: 2.6rem; }
@keyframes in { from { opacity: 0; transform: translateY(24px) scale(.97); } }

.top { background: var(--maroon-900); color: var(--cream); padding: 7.5rem 0 2.5rem; }
.trow { display: flex; justify-content: space-between; align-items: end; gap: 1.5rem; flex-wrap: wrap; }
.top h1 { font-size: clamp(2.2rem, 5vw, 3.4rem); } .top p { opacity: .7; }
.actions { display: flex; gap: .6rem; flex-wrap: wrap; } .actions.end { justify-content: flex-end; margin-top: 1.5rem; }

.body { padding: 2rem 0 5rem; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-top: -4.2rem; margin-bottom: 2rem; }
.stat { background: #fff; border-radius: 16px; padding: 1.2rem 1.4rem; box-shadow: 0 14px 30px -18px rgba(63,26,28,.5); animation: in .8s var(--ease) calc(var(--i) * 90ms) both; border-bottom: 3px solid var(--gold); }
.stat b { display: block; font-family: var(--display); font-size: 2.6rem; line-height: 1; color: var(--maroon-900); }
.stat span { font-size: .9rem; opacity: .7; }

.filters { display: flex; gap: .7rem; flex-wrap: wrap; margin-bottom: 1.2rem; align-items: center; }
.f { padding: .7rem .9rem; border-radius: 10px; border: 1px solid rgba(63,26,28,.2); background: #fff; min-width: 0; text-transform: capitalize; }
.filters input.f:first-child { flex: 1; min-width: 220px; text-transform: none; }
.f:focus { outline: 2px solid var(--gold); border-color: transparent; }
.clear { background: none; border: 0; color: var(--maroon-700); text-decoration: underline; cursor: pointer; }

.tablewrap { background: #fff; border-radius: 18px; overflow-x: auto; box-shadow: 0 14px 30px -20px rgba(63,26,28,.5); }
table { width: 100%; border-collapse: collapse; min-width: 760px; }
th { text-align: left; font-weight: 500; font-size: .85rem; padding: 1rem 1.1rem; background: var(--cream-soft); color: var(--maroon-800); }
td { padding: .9rem 1.1rem; border-top: 1px solid rgba(63,26,28,.08); vertical-align: top; }
td small { display: block; opacity: .65; font-size: .82rem; } td small a:hover { text-decoration: underline; }
td .note { color: var(--maroon-700); opacity: 1; font-style: italic; }
.mono { font-family: var(--display); font-weight: 600; letter-spacing: .06em; font-size: 1.05rem; }
.end { text-align: right; }
tr { transition: background .6s; } tr.flash { background: #fff3cf; }
tr:hover { background: #fbf7ee; }

.pill { appearance: none; border: 0; padding: .35rem .9rem; border-radius: 999px; cursor: pointer; text-transform: capitalize; background: #e7d3a6; color: var(--maroon-900); transition: filter .2s; }
.pill:hover { filter: brightness(.95); }
.pill.confirmed { background: #bfe3bf; } .pill.cancelled { background: #f1b9b0; } .pill.seated { background: #b8d4ee; } .pill.completed { background: #d9d4cc; }
.del { background: none; border: 0; color: #9d2f26; cursor: pointer; opacity: .7; } .del:hover { opacity: 1; text-decoration: underline; }
.empty { padding: 2.5rem; text-align: center; opacity: .65; }

.row-enter-active, .row-leave-active { transition: opacity .5s var(--ease), transform .5s var(--ease); }
.row-enter-from { opacity: 0; transform: translateX(-24px); } .row-leave-to { opacity: 0; transform: translateX(24px); }

.overlay { position: fixed; inset: 0; z-index: 80; display: grid; place-items: center; padding: 1rem; background: rgba(35,13,15,.6); backdrop-filter: blur(4px); }
.modal { width: min(560px, 100%); background: var(--paper); border-radius: 20px; padding: 2rem; }
.modal h2 { font-size: 2rem; margin-bottom: 1.2rem; }
.g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; } .g2 label { display: grid; gap: .3rem; font-size: .9rem; }
.btn.dk { --fg: var(--maroon-900); border-color: rgba(63,26,28,.3); }
.modal-enter-active { transition: opacity .35s, transform .5s var(--ease); } .modal-leave-active { transition: opacity .25s; }
.modal-enter-from, .modal-leave-to { opacity: 0; } .modal-enter-from .modal { transform: translateY(30px) scale(.96); }

@media (max-width: 800px) { .stats { grid-template-columns: repeat(2, 1fr); } .g2 { grid-template-columns: 1fr; } }
</style>
