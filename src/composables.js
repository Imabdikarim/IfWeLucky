import { onMounted, onBeforeUnmount } from 'vue'

// Scroll reveal: add v-reveal to any element
export const vReveal = {
  mounted(el, binding) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--d', binding.value + 'ms')
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { threshold: 0.15 })
    io.observe(el)
  },
}

export function useScrollY(cb) {
  const h = () => cb(window.scrollY)
  onMounted(() => { window.addEventListener('scroll', h, { passive: true }); h() })
  onBeforeUnmount(() => window.removeEventListener('scroll', h))
}
