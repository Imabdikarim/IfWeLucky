<template>
  <main class="page">
    <div class="wrap shell">
      <header class="head">
        <h1>Reserve a table</h1>
        <p>{{ RESTAURANT.address }}</p>
      </header>

      <!-- CONFIRMATION -->
      <section v-if="done" class="done" aria-live="polite">
        <svg class="check" viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="36" /><path d="M24 41 L35 52 L57 29" />
        </svg>
        <h2>Request received, {{ done.name.split(' ')[0] }}</h2>
        <p class="muted">We will call you on {{ done.phone }} to confirm. Keep this code to check your booking.</p>
        <p class="code">{{ done.ref }}</p>
        <dl>
          <div><dt>Date</dt><dd>{{ prettyDate(done.date) }}</dd></div>
          <div><dt>Time</dt><dd>{{ done.time }}</dd></div>
          <div><dt>Guests</dt><dd>{{ done.guests }}</dd></div>
        </dl>
        <div class="row">
          <RouterLink to="/my-booking" class="btn">Check my booking</RouterLink>
          <button class="btn ghost" @click="again">Make another booking</button>
        </div>
      </section>

      <!-- FORM -->
      <form v-else @submit.prevent="submit" novalidate>
        <div class="block">
          <div class="row2">
            <label class="field">
              <span>Date</span>
              <input class="input" type="date" v-model="form.date" :min="today()" required />
            </label>
            <div class="field">
              <span>Guests</span>
              <div class="stepper">
                <button type="button" @click="form.guests = Math.max(1, form.guests - 1)" aria-label="Fewer guests">−</button>
                <output>{{ form.guests }}</output>
                <button type="button" @click="form.guests = Math.min(MAX_PARTY, form.guests + 1)" aria-label="More guests">+</button>
              </div>
            </div>
          </div>
        </div>

        <div class="block">
          <p class="label">Time</p>
          <TransitionGroup name="slot" tag="div" class="slots" role="radiogroup" aria-label="Time">
            <button
              v-for="(t, i) in SLOTS" :key="t + form.date" type="button" role="radio"
              :aria-checked="form.time === t"
              class="slot" :class="[slotState(form.date, t, form.guests), { on: form.time === t }]"
              :disabled="['past', 'full'].includes(slotState(form.date, t, form.guests))"
              :style="{ '--i': i }" @click="form.time = t"
            >
              {{ t }}
              <small v-if="slotState(form.date, t, form.guests) === 'full'">Full</small>
              <small v-else-if="slotState(form.date, t, form.guests) === 'few'">Few left</small>
            </button>
          </TransitionGroup>
          <p v-if="errors.time" class="error">{{ errors.time }}</p>
        </div>

        <div class="block">
          <div class="row2">
            <label class="field">
              <span>Full name</span>
              <input class="input" v-model="form.name" autocomplete="name" placeholder="Your name" />
              <em v-if="errors.name" class="error">{{ errors.name }}</em>
            </label>
            <label class="field">
              <span>Phone number</span>
              <input class="input" v-model="form.phone" type="tel" autocomplete="tel" placeholder="+252 61 000 0000" />
              <em v-if="errors.phone" class="error">{{ errors.phone }}</em>
            </label>
          </div>
          <div class="row2">
            <label class="field">
              <span>Email (optional)</span>
              <input class="input" v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" />
            </label>
            <label class="field">
              <span>Occasion (optional)</span>
              <select class="input" v-model="form.occasion">
                <option value="">None</option>
                <option>Birthday</option><option>Anniversary</option><option>Business meal</option><option>Family dinner</option><option>Other</option>
              </select>
            </label>
          </div>
          <label class="field">
            <span>Anything we should know? (optional)</span>
            <textarea class="input" rows="3" v-model="form.notes" placeholder="Allergies, seating, high chair"></textarea>
          </label>
        </div>

        <button class="btn submit" :disabled="busy">
          <span v-if="!busy">Request booking</span><span v-else>Sending…</span>
        </button>
      </form>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { RESTAURANT, MAX_PARTY } from '../config'
import { SLOTS, slotState, createBooking, today } from '../store/bookings'

const blank = () => ({ date: today(), time: '', guests: 2, name: '', phone: '', email: '', occasion: '', notes: '' })
const form = reactive(blank())
const errors = reactive({})
const busy = ref(false)
const done = ref(null)

// Clear a chosen time that is no longer available after date/guests change
watch(() => [form.date, form.guests], () => {
  if (form.time && ['past', 'full'].includes(slotState(form.date, form.time, form.guests))) form.time = ''
})

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.time) errors.time = 'Choose a time to continue.'
  if (form.name.trim().length < 2) errors.name = 'Enter your name.'
  if (form.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number we can call.'
  return !Object.keys(errors).length
}

async function submit() {
  if (!validate()) return
  busy.value = true
  await new Promise((r) => setTimeout(r, 700)) // replace with your API call
  done.value = createBooking({ ...form })
  busy.value = false
}
function again() { Object.assign(form, blank()); done.value = null }
const prettyDate = (d) => new Date(d + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
</script>

<style scoped>
.page { min-height: 100svh; padding: 9rem 0 5rem; background: radial-gradient(90% 60% at 100% 0%, var(--maroon-700), var(--maroon-900) 60%); }
.shell { max-width: 760px; }
.head { margin-bottom: 2.5rem; animation: in .9s var(--ease) both; }
.head h1 { font-size: clamp(2.6rem, 6vw, 4.2rem); }
.head p { opacity: .7; margin-top: .6rem; }
@keyframes in { from { opacity: 0; transform: translateY(20px); } }

.block { padding: 1.8rem 0; border-top: 1px solid rgba(241,221,184,.15); display: grid; gap: 1.2rem; animation: in .9s var(--ease) both; }
.block:nth-child(2) { animation-delay: .1s; } .block:nth-child(3) { animation-delay: .2s; }
.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; }
.label { opacity: .8; font-size: .9rem; }

.stepper { display: flex; align-items: center; justify-content: space-between; border: 1px solid rgba(241,221,184,.22); border-radius: 12px; background: rgba(241,221,184,.06); }
.stepper button { width: 52px; height: 48px; background: none; border: 0; font-size: 1.5rem; cursor: pointer; transition: color .2s, transform .2s var(--ease); }
.stepper button:hover { color: var(--gold-bright); } .stepper button:active { transform: scale(.8); }
.stepper output { font-family: var(--display); font-size: 1.7rem; min-width: 2ch; text-align: center; }

.slots { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: .6rem; }
.slot { position: relative; padding: .7rem .4rem; border-radius: 12px; border: 1px solid rgba(241,221,184,.25); background: transparent; cursor: pointer;
  display: grid; justify-items: center; line-height: 1.2; transition: background .3s, color .3s, transform .35s var(--ease), border-color .3s; }
.slot small { font-size: .72rem; opacity: .7; }
.slot.few small { color: var(--gold-bright); opacity: 1; }
.slot:not(:disabled):hover { border-color: var(--cream); transform: translateY(-2px); }
.slot.on { background: var(--cream); color: var(--maroon-900); border-color: var(--cream); transform: scale(1.04); }
.slot.on small { color: var(--maroon-900); }
.slot:disabled { opacity: .3; cursor: not-allowed; text-decoration: line-through; }
.slot-enter-active { transition: opacity .5s var(--ease) calc(var(--i) * 25ms), transform .5s var(--ease) calc(var(--i) * 25ms); }
.slot-enter-from { opacity: 0; transform: translateY(10px); }

.submit { width: 100%; padding: 1.1rem; font-size: 1.05rem; margin-top: .6rem; }

.done { text-align: center; display: grid; justify-items: center; gap: 1rem; padding: 1rem 0; }
.check { width: 96px; }
.check circle { fill: none; stroke: var(--gold-bright); stroke-width: 3; stroke-dasharray: 227; stroke-dashoffset: 227; animation: draw .9s var(--ease) forwards; }
.check path { fill: none; stroke: var(--cream); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 60; stroke-dashoffset: 60; animation: draw .6s var(--ease) .7s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
.done h2 { font-size: 2.6rem; animation: in .8s var(--ease) .9s both; }
.muted { opacity: .75; max-width: 34rem; }
.code { font-family: var(--display); font-size: clamp(2.4rem, 8vw, 3.8rem); letter-spacing: .12em; color: var(--gold-bright); border: 1px dashed rgba(230,201,120,.6); padding: .3rem 1.6rem; border-radius: 14px; animation: pop .8s var(--ease) 1.1s both; }
@keyframes pop { from { opacity: 0; transform: scale(.7); } }
dl { display: flex; gap: 2.5rem; margin: .6rem 0 1rem; flex-wrap: wrap; justify-content: center; }
dt { font-size: .85rem; opacity: .6; } dd { margin: 0; font-family: var(--display); font-size: 1.5rem; }
.row { display: flex; gap: .8rem; flex-wrap: wrap; justify-content: center; }
@media (max-width: 600px) { .row2 { grid-template-columns: 1fr; } }
</style>
