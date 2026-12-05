
<template>
  <section class="dashboard">
    <header>
      <h1>Dashboard</h1>
      <p>Welcome to your reservation workspace.</p>
    </header>

    <div class="welcome">
      <small>MORLA DINING</small>
      <h2>Your table is waiting.</h2>
      <p>Reserve your next unforgettable evening.</p>

      <RouterLink to="/book" class="gold-btn">
        Book a table
        <ArrowRight :size="17" />
      </RouterLink>
    </div>

    <div class="actions">
      <RouterLink to="/book" class="action-card">
        <CalendarPlus :size="26" />
        <h3>New reservation</h3>
        <p>Choose a date, time and number of guests.</p>
      </RouterLink>

      <RouterLink to="/my-booking" class="action-card">
        <CalendarDays :size="26" />
        <h3>My reservations</h3>
        <p>Check the status of your booking.</p>
      </RouterLink>
    </div>

    <div class="verified">
      <ShieldCheck :size="26" />
      <div>
        <strong>Verified account</strong>
        <p>{{ auth.user?.phone }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  CalendarPlus, CalendarDays,
  ArrowRight, ShieldCheck
} from 'lucide-vue-next'

import { auth } from '../store/auth'
</script>

<style scoped>
.dashboard {
  display: grid;
  gap: 24px;
  color: #4a1015;
}

header h1 {
  font-size: 30px;
}

p {
  font-size: 13px;
  opacity: .75;
  margin-top: 7px;
}

.welcome {
  padding: 30px;
  border-radius: 15px;
  background: linear-gradient(135deg, #6a1f25, #2b0a0d);
  color: #f4efe8;
}

.welcome small {
  letter-spacing: 3px;
  color: #e6c978;
}

.welcome h2 {
  font-family: var(--display, Georgia);
  font-size: clamp(26px, 4vw, 38px);
  margin-top: 15px;
}

.gold-btn {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  background: #e6c978;
  color: #4a1015;
  padding: 12px 20px;
  border-radius: 8px;
  margin-top: 24px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
}

.actions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.action-card {
  padding: 22px;
  color: #4a1015;
  background: #f4efe8;
  border: 1px solid #e9dcc4;
  border-radius: 12px;
  text-decoration: none;
  transition: .2s;
}

.action-card:hover {
  border-color: #c9a24c;
  transform: translateY(-3px);
}

.action-card h3 {
  margin-top: 18px;
  font-size: 17px;
}

.verified {
  display: flex;
  gap: 14px;
  align-items: center;
  border: 1px solid #e9dcc4;
  padding: 20px;
  border-radius: 12px;
}

@media (max-width: 550px) {
  .actions {
    grid-template-columns: 1fr;
  }
}
</style>
