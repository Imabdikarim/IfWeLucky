<template>
  <main class="page">
    <div class="wrap shell">
      <h1>Find my booking</h1>
      <p class="sub">Enter the code we gave you and the phone number you booked with.</p>

      <form @submit.prevent="look">
        <label class="field"><span>Booking code</span><input class="input" v-model="code" placeholder="MD-XXXXX" autocapitalize="characters" /></label>
        <label class="field"><span>Phone number</span><input class="input" v-model="phone" type="tel" placeholder="+252 61 000 0000" /></label>
        <button class="btn">Find booking</button>
      </form>

      <p v-if="searched && !found" class="error miss">We could not find a booking with those details. Check the code and phone number.</p>

      <Transition name="rise">
        <article v-if="found" class="ticket" :key="found.id">
          <div class="top">
            <span class="code">{{ found.ref }}</span>
            <span class="pill" :class="found.status">{{ found.status }}</span>
          </div>
          <h2>{{ found.name }}</h2>
          <dl>
            <div><dt>Date</dt><dd>{{ pretty(found.date) }}</dd></div>
            <div><dt>Time</dt><dd>{{ found.time }}</dd></div>
            <div><dt>Guests</dt><dd>{{ found.guests }}</dd></div>
          </dl>
          <p v-if="found.notes" class="notes">Note: {{ found.notes }}</p>
          <button v-if="['pending', 'confirmed'].includes(found.status)" class="btn danger small" @click="cancel">Cancel booking</button>
        </article>
      </Transition>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { findBooking, setStatus } from '../store/bookings'

const code = ref(''), phone = ref(''), found = ref(null), searched = ref(false)
function look() { found.value = findBooking(code.value, phone.value) || null; searched.value = true }
function cancel() { if (confirm('Cancel this booking?')) setStatus(found.value.id, 'cancelled') }
const pretty = (d) => new Date(d + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
</script>

<style scoped>
.page { min-height: 100svh; padding: 9rem 0 5rem; background: radial-gradient(90% 60% at 0% 0%, var(--maroon-700), var(--maroon-900) 60%); }
.shell { max-width: 560px; }
h1 { font-size: clamp(2.6rem, 6vw, 4rem); }
.sub { opacity: .75; margin: .8rem 0 2rem; }
form { display: grid; gap: 1.1rem; }
.miss { margin-top: 1.2rem; }
.ticket { margin-top: 2.5rem; padding: 2rem; background: var(--cream); color: var(--maroon-900); border-radius: 20px; position: relative; display: grid; gap: 1rem; box-shadow: 0 30px 60px -20px rgba(0,0,0,.6); }
.ticket::before, .ticket::after { content: ''; position: absolute; top: 4.4rem; width: 22px; height: 22px; border-radius: 50%; background: var(--maroon-900); }
.ticket::before { left: -11px; } .ticket::after { right: -11px; }
.top { display: flex; justify-content: space-between; align-items: center; padding-bottom: 1rem; border-bottom: 1px dashed rgba(63,26,28,.4); }
.code { font-family: var(--display); font-size: 1.8rem; letter-spacing: .1em; }
h2 { font-size: 2rem; }
dl { display: flex; gap: 2rem; flex-wrap: wrap; margin: 0; } dt { font-size: .82rem; opacity: .6; } dd { margin: 0; font-family: var(--display); font-size: 1.45rem; }
.notes { opacity: .8; }
.pill { padding: .2rem .8rem; border-radius: 999px; font-size: .85rem; text-transform: capitalize; background: #e7d3a6; }
.pill.confirmed { background: #bfe3bf; } .pill.cancelled { background: #f1b9b0; } .pill.seated { background: #b8d4ee; }
.btn.danger { justify-self: start; --fg: #9d2f26; }
.rise-enter-active { transition: opacity .7s var(--ease), transform .8s var(--ease); }
.rise-enter-from { opacity: 0; transform: translateY(40px) rotate(-2deg); }
</style>
