
import { reactive } from 'vue'

const SESSION_KEY = 'morla_demo_user'
const DEMO_OTP = '123456'
const OTP_EXPIRY = 5 * 60 * 1000

export const auth = reactive({
  user: null,
  ready: false
})

let pendingPhone = null
let expiresAt = 0
let attempts = 0

const delay = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms))

// Normalize Somalia phone number
function normalizePhone(phone) {
  let digits = String(phone).replace(/\D/g, '')

  if (digits.startsWith('252') && digits.length === 12) {
    digits = digits.slice(3)
  }

  if (!/^\d{9}$/.test(digits)) {
    throw new Error('Enter a valid 9-digit phone number.')
  }

  return '+252' + digits
}

// Demo SMS request
export async function sendOTP(phone) {
  const normalized = normalizePhone(phone)

  await delay(600)

  pendingPhone = normalized
  expiresAt = Date.now() + OTP_EXPIRY
  attempts = 0

  console.info('Morla demo SMS code:', DEMO_OTP)

  return {
    success: true,
    message: 'Demo verification code generated.',
    demoCode: DEMO_OTP
  }
}

// Demo SMS verification
export async function verifyOTP(phone, code) {
  await delay(500)

  const normalized = normalizePhone(phone)

  if (normalized !== pendingPhone) {
    throw new Error('Request a verification code first.')
  }

  if (Date.now() > expiresAt) {
    throw new Error('Code expired. Request a new code.')
  }

  if (attempts >= 5) {
    throw new Error('Too many attempts. Request a new code.')
  }

  attempts++

  if (String(code).trim() !== DEMO_OTP) {
    throw new Error('Incorrect verification code.')
  }

  const user = {
    id: normalized,
    name: '',
    phone: normalized,
    email: '',
    verified: true,
    demo: true
  }

  auth.user = user
  auth.ready = true

  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify(user)
  )

  pendingPhone = null
  expiresAt = 0
  attempts = 0

  return {
    success: true,
    user
  }
}

// Restore demo session after page refresh
export async function restoreSession() {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY)
    auth.user = saved ? JSON.parse(saved) : null
  } catch {
    auth.user = null
    sessionStorage.removeItem(SESSION_KEY)
  } finally {
    auth.ready = true
  }

  return auth.user
}

// Logout
export async function logout() {
  auth.user = null
  auth.ready = true

  pendingPhone = null
  expiresAt = 0
  attempts = 0

  sessionStorage.removeItem(SESSION_KEY)
}
