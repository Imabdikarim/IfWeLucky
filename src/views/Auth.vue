
<template>
  <main class="auth-page">

    <RouterLink to="/" class="back-home">
      <ArrowLeft :size="17" />
      Back to website
    </RouterLink>

    <section class="auth-card">

      <!-- MORLA BRAND -->
      <div class="brand">
        <svg viewBox="0 0 40 40" class="brand-mark">
          <rect
            x="3" y="3" width="34" height="34"
            fill="none" stroke="currentColor"
            stroke-width="1.2"
          />

          <path
            fill="currentColor"
            d="M20 9c-1.6 3-1.6 6 0 9 1.6-3 1.6-6 0-9z
            M14 12c-.8 4 .8 7 4 9-.8-4-1.6-7-4-9z
            M26 12c.8 4-.8 7-4 9 .8-4 1.6-7 4-9z
            M10 17c0 4.5 3 7.5 8 8.5-1.5-4.5-7-8-8-8.5z
            M30 17c0 4.5-3 7.5-8 8.5 1.5-4.5 7-8 8-8.5z
            M19 23h2v9h-2z"
          />
        </svg>

        <strong>MORLA</strong>
        <span>DINING</span>
      </div>

      <!-- PROGRESS -->
      <div class="progress">
        <span :class="{ active: step === 1 }"></span>
        <span :class="{ active: step === 2 }"></span>
      </div>

      <Transition name="auth" mode="out-in">

        <!-- STEP 1: PHONE NUMBER -->
        <form
          v-if="step === 1"
          key="phone"
          @submit.prevent="send"
          novalidate
        >

          <div class="intro">
            <div class="intro-icon">
              <Smartphone :size="25" />
            </div>

            <h1>Welcome to Morla</h1>

            <p>
              Enter your phone number to access
              your reservation dashboard.
            </p>
          </div>

          <label for="phone">Phone number</label>

          <div class="phone-field">

            <div class="prefix">
              🇸🇴 <span>+252</span>
            </div>

            <input
              id="phone"
              :value="phone"
              @input="updatePhone"
              type="tel"
              inputmode="numeric"
              autocomplete="tel-national"
              placeholder="61 234 5678"
              :disabled="busy"
            />

          </div>

          <p v-if="error" class="error" role="alert">
            {{ error }}
          </p>

          <button class="primary" :disabled="busy">
            <LoaderCircle
              v-if="busy"
              :size="19"
              class="spinner"
            />

            {{ busy ? 'Sending code...' : 'Continue' }}

            <ArrowRight v-if="!busy" :size="18" />
          </button>

          <button
            type="button"
            class="text-btn"
            :disabled="busy"
            @click="useDemoPhone"
          >
            Use demo phone number
          </button>

        </form>

        <!-- STEP 2: SMS VERIFICATION -->
        <form
          v-else
          key="otp"
          @submit.prevent="verify"
          novalidate
        >

          <div class="intro">

            <div class="intro-icon">
              <ShieldCheck :size="28" />
            </div>

            <h1>Verify your phone</h1>

            <p>Enter the six-digit verification code for</p>

            <strong class="phone-number">
              {{ fullPhone }}
            </strong>

          </div>

          <label for="otp">Verification code</label>

          <input
            id="otp"
            class="otp-input"
            :value="code"
            @input="updateCode"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            placeholder="000000"
            maxlength="6"
            :disabled="busy"
          />

          <!-- DEMO ONLY -->
          <div class="demo-box">

            <span>Demo SMS code</span>

            <strong>123456</strong>

            <button
              type="button"
              :disabled="busy"
              @click="code = '123456'"
            >
              <ClipboardCheck :size="15" />
              Use demo code
            </button>

          </div>

          <p v-if="error" class="error" role="alert">
            {{ error }}
          </p>

          <button
            class="primary"
            :disabled="busy || code.length !== 6"
          >
            <LoaderCircle
              v-if="busy"
              :size="19"
              class="spinner"
            />

            {{ busy ? 'Verifying...' : 'Verify & continue' }}

            <ArrowRight v-if="!busy" :size="18" />
          </button>

          <div class="resend">

            <span v-if="countdown > 0">
              Resend code in {{ countdown }}s
            </span>

            <button
              v-else
              type="button"
              :disabled="busy"
              @click="send"
            >
              Resend verification code
            </button>

          </div>

          <button
            type="button"
            class="text-btn"
            :disabled="busy"
            @click="changePhone"
          >
            <ArrowLeft :size="15" />
            Change phone number
          </button>

        </form>

      </Transition>

      <footer class="auth-footer">
        <LockKeyhole :size="13" />
        Demo verification · No real SMS is sent
      </footer>

    </section>

    <p class="copyright">
      © {{ new Date().getFullYear() }} Morla Dining
    </p>

  </main>
</template>

<script setup>
import {
  ref,
  computed,
  onBeforeUnmount
} from 'vue'

import { useRouter } from 'vue-router'

import {
  Smartphone,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  LockKeyhole,
  ClipboardCheck
} from 'lucide-vue-next'

import {
  sendOTP,
  verifyOTP
} from '../store/auth'

const router = useRouter()

const step = ref(1)
const phone = ref('')
const code = ref('')
const busy = ref(false)
const error = ref('')
const countdown = ref(0)

let timer = null

const fullPhone = computed(
  () => '+252' + phone.value
)

// Phone input
function updatePhone(event) {
  phone.value = event.target.value
    .replace(/\D/g, '')
    .slice(0, 9)

  event.target.value = phone.value
  error.value = ''
}

// OTP input
function updateCode(event) {
  code.value = event.target.value
    .replace(/\D/g, '')
    .slice(0, 6)

  event.target.value = code.value
  error.value = ''
}

// Demo phone number
function useDemoPhone() {
  phone.value = '612345678'
  error.value = ''
}

// Resend countdown
function startCountdown() {
  clearInterval(timer)

  countdown.value = 30

  timer = setInterval(() => {
    countdown.value--

    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

// Send demo OTP
async function send() {
  if (busy.value) return

  error.value = ''

  if (!/^\d{9}$/.test(phone.value)) {
    error.value = 'Enter a valid 9-digit phone number.'
    return
  }

  busy.value = true

  try {
    await sendOTP(fullPhone.value)

    code.value = ''
    step.value = 2

    startCountdown()
  } catch (e) {
    error.value = e.message
  } finally {
    busy.value = false
  }
}

// Verify demo OTP
async function verify() {
  if (busy.value) return

  error.value = ''

  if (!/^\d{6}$/.test(code.value)) {
    error.value = 'Enter the six-digit code.'
    return
  }

  busy.value = true

  try {
    await verifyOTP(fullPhone.value, code.value)

    clearInterval(timer)

    // Open dashboard after successful verification
    await router.replace({ name: 'dashboard' })

  } catch (e) {
    error.value = e.message
  } finally {
    busy.value = false
  }
}

// Change phone number
function changePhone() {
  clearInterval(timer)

  step.value = 1
  code.value = ''
  error.value = ''
  countdown.value = 0
}

onBeforeUnmount(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.auth-page {
  --wine: #4a1015;
  --gold: #e6c978;
  --cream: #f4efe8;

  position: relative;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px 30px;

  background:
    radial-gradient(
      ellipse at 80% 0%,
      #6a1f25,
      transparent 50%
    ),
    linear-gradient(145deg, #2b0a0d, #140406);

  color: var(--cream);
}

.auth-page * {
  box-sizing: border-box;
}

.back-home {
  position: absolute;
  top: 28px;
  left: 30px;
  display: flex;
  align-items: center;
  gap: 9px;
  color: #e6c9a0;
  font-size: 13px;
  text-decoration: none;
}

.auth-card {
  width: min(100%, 420px);
  padding: 32px;
  background: var(--wine);
  border: 1px solid #e6c97833;
  border-radius: 22px;
  box-shadow: 0 25px 80px #0005;
}

/* BRAND */

.brand {
  display: grid;
  justify-items: center;
  gap: 7px;
  color: var(--gold);
  margin-bottom: 25px;
}

.brand-mark {
  width: 43px;
  height: 43px;
  margin-bottom: 5px;
}

.brand strong {
  font-family: var(--display, Georgia, serif);
  font-size: 36px;
  font-weight: 500;
  letter-spacing: 8px;
  line-height: 1;
}

.brand span {
  font-size: 10px;
  letter-spacing: 9px;
}

/* PROGRESS */

.progress {
  display: flex;
  gap: 5px;
  margin-bottom: 25px;
}

.progress span {
  flex: 1;
  height: 3px;
  border-radius: 10px;
  background: #ffffff15;
  transition: background .3s;
}

.progress span.active {
  background: var(--gold);
}

/* INTRO */

form {
  display: grid;
  gap: 15px;
}

.intro {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 9px;
  margin-bottom: 10px;
}

.intro-icon {
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: #ffffff08;
  border: 1px solid #e6c97822;
  color: var(--gold);
  margin-bottom: 5px;
}

.intro h1 {
  font-family: var(--display, Georgia, serif);
  font-size: 29px;
  font-weight: 500;
  line-height: 1.2;
  margin: 0;
}

.intro p {
  color: #e6c9a0;
  font-size: 13px;
  line-height: 1.7;
  margin: 0;
}

.phone-number {
  color: var(--gold);
  font-size: 15px;
  font-weight: 500;
}

label {
  font-size: 12px;
  color: #f4efe8;
}

/* INPUTS */

.phone-field {
  display: flex;
  align-items: center;
  background: #ffffff08;
  border: 1px solid #e6c97844;
  border-radius: 10px;
  overflow: hidden;
  min-height: 53px;
}

.phone-field:focus-within,
.otp-input:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px #e6c97812;
}

.prefix {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 13px;
  border-right: 1px solid #e6c97833;
  white-space: nowrap;
  font-size: 14px;
}

input {
  width: 100%;
  min-width: 0;
  color: var(--cream);
  background: transparent;
  border: none;
  outline: none;
  padding: 15px;
  font-family: inherit;
  font-size: 15px;
}

input::placeholder {
  color: #f4efe866;
}

.otp-input {
  border: 1px solid #e6c97844;
  background: #ffffff08;
  border-radius: 10px;
  font-size: 29px;
  letter-spacing: 12px;
  text-align: center;
  padding: 15px 5px 15px 17px;
}

/* PRIMARY BUTTON */

.primary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 51px;
  border: none;
  border-radius: 10px;
  background: var(--gold);
  color: var(--wine);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: .2s ease;
}

.primary:not(:disabled):hover {
  background: #f0d68c;
  transform: translateY(-1px);
}

button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

/* DEMO CODE */

.demo-box {
  display: grid;
  justify-items: center;
  gap: 7px;
  padding: 15px;
  background: #e6c9780c;
  border: 1px dashed #e6c97866;
  border-radius: 10px;
}

.demo-box span {
  font-size: 11px;
  color: #e6c9a0;
}

.demo-box strong {
  font-size: 27px;
  letter-spacing: 7px;
  color: var(--gold);
}

.demo-box button,
.text-btn,
.resend button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: none;
  background: none;
  color: var(--gold);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  padding: 7px;
}

.resend {
  text-align: center;
  font-size: 12px;
  color: #e6c9a0;
}

.resend button {
  margin: auto;
}

/* ERRORS AND LOADING */

.error {
  padding: 10px 12px;
  background: #ffb4b410;
  border: 1px solid #ffb4b433;
  border-radius: 8px;
  color: #ffb4b4;
  font-size: 12px;
  line-height: 1.5;
}

.spinner {
  animation: spin .8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* FOOTER */

.auth-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  padding-top: 20px;
  margin-top: 20px;
  border-top: 1px solid #e6c97822;
  font-size: 10px;
  color: #e6c9a0;
  text-align: center;
}

.copyright {
  margin-top: 22px;
  color: #e6c9a077;
  font-size: 11px;
}

/* TRANSITIONS */

.auth-enter-active,
.auth-leave-active {
  transition: opacity .2s, transform .2s;
}

.auth-enter-from {
  opacity: 0;
  transform: translateX(12px);
}

.auth-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}

@media (max-width: 480px) {
  .auth-card {
    padding: 24px;
    border-radius: 17px;
  }

  .back-home {
    left: 20px;
    top: 22px;
  }

  .intro h1 {
    font-size: 26px;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
</style>
