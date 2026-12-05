<template>
  <main id="main-content">
    <!-- HERO -->
    <section class="hero" @mousemove="parallax" @mouseleave="reset">
      <div class="glow g1"></div><div class="glow g2"></div>
      <div class="wrap grid">
        <div class="copy">
          <p class="kicker">{{ tagline }}</p>
          <h1 :aria-label="t('hero.h1')">
            <span class="w" v-for="(w, i) in heroWords" :key="i" :style="{ '--i': i }"><b>{{ w }}</b></span>
          </h1>
          <p class="lead">{{ t('hero.lead') }}</p>
          <div class="cta">
            <RouterLink to="/book" class="btn">{{ t('hero.book') }}</RouterLink>
            <RouterLink to="/my-booking" class="btn ghost">{{ t('hero.find') }}</RouterLink>
          </div>
        </div>

        <div class="stage" ref="stage" aria-hidden="true">
          <div class="plate-wrap" :style="tilt">
            <svg class="plate" viewBox="0 0 400 400">
              <defs>
                <radialGradient id="pl" cx="40%" cy="35%" r="75%">
                  <stop offset="0" stop-color="#fbefd8" /><stop offset="1" stop-color="#e3c79c" />
                </radialGradient>
                <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#f0d68c" /><stop offset=".5" stop-color="#c9a24c" /><stop offset="1" stop-color="#a47f33" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="190" fill="url(#pl)" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="#c9a24c" stroke-opacity=".35" />
              <circle class="ring" cx="200" cy="200" r="172" fill="none" stroke="#c9a24c" stroke-width="1.5" stroke-dasharray="6 10" />
            </svg>

            <div class="card">
              <span>{{ t('hero.now') }}</span>
              <strong>{{ t('hero.res') }}</strong>
              <i></i>
            </div>

            <svg class="cutlery fork" viewBox="0 0 60 360">
              <g fill="url(#gd)">
                <rect x="6" y="0" width="7" height="110" rx="3.5" /><rect x="19" y="0" width="7" height="110" rx="3.5" />
                <rect x="32" y="0" width="7" height="110" rx="3.5" /><rect x="45" y="0" width="7" height="110" rx="3.5" />
                <path d="M6 90 H52 V110 C52 135 36 140 30 150 C24 140 6 135 6 110 Z" />
                <rect x="23" y="145" width="14" height="215" rx="7" />
              </g>
            </svg>
            <svg class="cutlery knife" viewBox="0 0 60 360">
              <g fill="url(#gd)">
                <path d="M18 0 C48 6 52 60 46 150 H18 Z" />
                <rect x="18" y="140" width="28" height="220" rx="10" />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <a href="#open" class="scroll" :aria-label="t('hero.scroll')"><i></i></a>
    </section>

    <!-- NOW OPEN (envelope) -->
    <section id="open" class="soon" ref="soonEl" :class="{ open: opened }">
      <div class="beam"></div>
      <span v-for="i in 14" :key="i" class="dust"
            :style="{ left: (i * 7.1) % 100 + '%', top: (i * 17) % 100 + '%', animationDelay: (i % 6) + 's', animationDuration: 7 + (i % 5) * 2 + 's' }"></span>
      <div class="wrap soon-grid">
        <div class="soon-copy" v-reveal>
          <p class="kicker2">#{{ tagline }}</p>
          <h2>{{ t('open.h2a') }}<br /><em>{{ t('open.h2b') }}</em></h2>
          <p class="soon-p">{{ t('open.p') }}</p>
        </div>

        <div class="env-wrap">
          <div class="env">
            <div class="env-back"></div>
            <div class="paper">
              <div class="paper-text">
                <span>{{ t('open.paper1') }}</span>
                <strong>{{ t('open.paper2') }}</strong>
              </div>
            </div>
            <div class="env-front"></div>
            <div class="env-flap"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- MOMENTS (animated images) -->
    <section class="moments">
      <div class="wrap">
        <header class="m-head" v-reveal>
          <p class="kicker2">{{ t('moments.kicker') }}</p>
          <h2>{{ t('moments.h2a') }} <em>{{ t('moments.h2b') }}</em></h2>
        </header>

        <!-- 1. poster: 3D flip-in -->
        <article class="scene" >
          <figure class="shot a-flip">
            <span class="halo"></span>
            <svg class="orbit" viewBox="0 0 400 400" aria-hidden="true"><ellipse cx="200" cy="200" rx="190" ry="120" fill="none" stroke="#e6c9a0" stroke-opacity=".5" /><ellipse cx="200" cy="200" rx="190" ry="120" fill="none" stroke="#e6c9a0" stroke-opacity=".3" transform="rotate(60 200 200)" /></svg>
            <div class="frame"><img src="/images/morla-poster.png" :alt="t('moments.posterAlt')" loading="lazy" /></div>
          </figure>
          <div class="cap cap-r">
            <span class="num">01</span>
            <h3>{{ t('moments.c1t') }}</h3>
            <p>{{ t('moments.c1p') }}</p>
          </div>
        </article>

        <!-- 2. menu book: slides to center, opens, then turns a page -->
        <article class="book-scene" ref="bookEl" :class="{ go: bookGo }">
          <header class="book-head">
            <span class="num">02</span>
            <h3>{{ t('moments.c2t') }}</h3>
            <p>{{ t('moments.c2p') }}</p>
            <RouterLink to="/menu" class="btn menu-preview-link">{{ t('moments.c2btn') }}</RouterLink>
          </header>

          <div class="book-stage">
            <div class="book-slide">
              <div class="book">
                <!-- base: right page of the second spread -->
                <div class="pg pg-base">
                  <div class="pg-in">
                    <small>{{ t('hero.res') }}</small>
                    <h4>{{ t('book.rt') }}</h4>
                    <i class="rule"></i>
                    <p>{{ t('book.rp') }}</p>
                    <RouterLink to="/book" class="mini-btn">{{ t('hero.book') }}</RouterLink>
                    <em class="folio">4</em>
                  </div>
                </div>

                <!-- leaf 2: front = right page of first spread, back = left page of second spread -->
                <div class="leaf leaf2">
                  <div class="face front pg">
                    <div class="pg-in">
                      <small>{{ t('book.menu') }}</small>
                      <h4>{{ t('book.mt') }}</h4>
                      <i class="rule"></i>
                      <ul>
                        <li><b>{{ t('book.i1') }}</b><span>{{ t('book.i1d') }}</span></li>
                        <li><b>{{ t('book.i2') }}</b><span>{{ t('book.i2d') }}</span></li>
                        <li><b>{{ t('book.i3') }}</b><span>{{ t('book.i3d') }}</span></li>
                        <li><b>{{ t('book.i4') }}</b><span>{{ t('book.i4d') }}</span></li>
                      </ul>
                      <em class="folio">2</em>
                    </div>
                  </div>
                  <div class="face back pg">
                    <div class="pg-in">
                      <small>{{ t('book.kitchen') }}</small>
                      <h4>{{ t('book.kt') }}</h4>
                      <i class="rule"></i>
                      <p>{{ t('book.kp') }}</p>
                      <p class="sig">Morla Dining</p>
                      <em class="folio">3</em>
                    </div>
                  </div>
                </div>

                <!-- cover: front = leather cover, back = inside left page -->
                <div class="leaf cover">
                  <div class="face front leather">
                    <svg viewBox="0 0 40 40" class="emb" aria-hidden="true">
                      <rect x="3" y="3" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.2" />
                      <path fill="currentColor" d="M20 9c-1.6 3-1.6 6 0 9 1.6-3 1.6-6 0-9zM14 12c-.8 4 .8 7 4 9-.8-4-1.6-7-4-9zM26 12c.8 4-.8 7-4 9 .8-4 1.6-7 4-9zM10 17c0 4.5 3 7.5 8 8.5-1.5-4-4.5-7-8-8.5zM30 17c0 4.5-3 7.5-8 8.5 1.5-4 4.5-7 8-8.5zM19 23h2v9h-2z" />
                    </svg>
                    <span class="emb-t">MORLA</span>
                    <span class="emb-s">Dining</span>
                  </div>
                  <div class="face back pg">
                    <div class="pg-in center">
                      <small>{{ t('book.welcome') }}</small>
                      <h4>{{ t('book.wt') }}</h4>
                      <i class="rule"></i>
                      <p>{{ t('book.wp') }}</p>
                      <em class="folio">1</em>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- 3. lit sign: swings down and glows -->
        <article class="scene">
          <figure class="shot a-sign">
            <span class="halo glowy"></span>
            <div class="frame"><img src="/images/morla-sign.png" :alt="t('moments.signAlt')" loading="lazy" /></div>
          </figure>
          <div class="cap cap-r">
            <span class="num">03</span>
            <h3>{{ t('moments.c3t') }}</h3>
            <p>{{ t('moments.c3p', { addr: localText(RESTAURANT.address) }) }}</p>
          </div>
        </article>

        <!-- 4. napkin: curtain reveal -->
        <article class="scene rev">
          <figure class="shot a-napkin">
            <span class="halo"></span>
            <div class="frame"><img src="/images/morla-napkin.png" :alt="t('moments.tableAlt')" loading="lazy" /></div>
          </figure>
          <div class="cap cap-l">
            <span class="num">04</span>
            <h3>{{ t('moments.c4t') }}</h3>
            <p>{{ t('moments.c4p') }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section id="how" class="how">
      <div class="wrap">
        <h2 v-reveal>{{ t('how.h2') }}</h2>
        <ol>
          <li v-reveal="0"><span class="n">1</span><div><h3>{{ t('how.s1') }}</h3><p>{{ t('how.s1p', { n: MAX_PARTY }) }}</p></div></li>
          <li v-reveal="120"><span class="n">2</span><div><h3>{{ t('how.s2') }}</h3><p>{{ t('how.s2p') }}</p></div></li>
          <li v-reveal="240"><span class="n">3</span><div><h3>{{ t('how.s3') }}</h3><p>{{ t('how.s3p') }}</p></div></li>
        </ol>
      </div>
    </section>

    <!-- MENU TABLE (placeholder: replace rows with the real dishes) -->
    <section id="menu" class="menu">
      <div class="wrap">
        <h2 v-reveal>{{ t('moments.c2t') }}</h2>
        <p class="menu-note" v-reveal>{{ t('menu.sample') }}</p>
        <div class="table-box" v-reveal="100">
          <table>
            <thead>
              <tr><th>{{ t('menu.tableCourse') }}</th><th>{{ t('menu.tableDish') }}</th><th class="hide-sm">{{ t('menu.tableDescription') }}</th><th class="r">{{ t('menu.tablePrice') }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="m in menu" :key="m.dish">
                <td class="course">{{ t(`dishes.${m.course}.title`) }}</td>
                <td class="dish">{{ t(`dishes.${m.dish}.name`) }}</td>
                <td class="hide-sm desc">{{ t(`dishes.${m.dish}.description`) }}</td>
                <td class="r dish">{{ m.price }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="menu-preview-actions"><RouterLink to="/menu" class="btn">{{ t('cta.b') }}</RouterLink></div>
      </div>
    </section>

    <!-- VISIT -->
    <section class="visit">
      <div class="wrap vgrid">
        <div v-reveal>
          <h2>{{ t('visit.h2') }}</h2>
          <p class="addr">{{ localText(RESTAURANT.address) }}</p>
          <div class="hours">
            <p v-for="h in RESTAURANT.hours" :key="h.days"><span>{{ localDays(h.days) }}</span><b>{{ localText(h.time) }}</b></p>
          </div>
        </div>
        <div class="contact" v-reveal="150">
          <a :href="'tel:' + RESTAURANT.phone.replace(/\s/g, '')"><small>{{ t('visit.call') }}</small>{{ RESTAURANT.phone }}</a>
          <a :href="'mailto:' + RESTAURANT.email"><small>{{ t('visit.email') }}</small>{{ RESTAURANT.email }}</a>
          <RouterLink to="/book" class="btn dark">{{ t('hero.book') }}</RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import { RESTAURANT, MAX_PARTY } from '../config'
import { vReveal } from '../composables'
import { localDays, localText, t } from '../i18n.js'
import LangSwitch from '../components/LangSwitch.vue'

const heroWords = computed(() => t('hero.h1').split(/\s+/))
const tagline = computed(() => typeof RESTAURANT.tagline === 'object' && localText(RESTAURANT.tagline)
  || t('hero.tagline'))

/* hero plate tilt */
const tilt = reactive({})
const stage = ref(null)
function parallax(e) {
  const r = stage.value?.getBoundingClientRect()
  if (!r) return
  const x = (e.clientX - (r.left + r.width / 2)) / r.width
  const y = (e.clientY - (r.top + r.height / 2)) / r.height
  tilt.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`
}
function reset() { tilt.transform = '' }

/* envelope + gallery triggers */
const soonEl = ref(null)
const opened = ref(false)
const bookEl = ref(null)
const bookGo = ref(false)
let ioEnv, ioShot, ioBook, raf

function updateParallax() {
  document.querySelectorAll('#main-content .shot .frame img').forEach((img) => {
    const r = img.getBoundingClientRect()
    const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight
    img.style.setProperty('--py', (p * -28).toFixed(1) + 'px')
  })
  raf = null
}
function onScroll() { if (!raf) raf = requestAnimationFrame(updateParallax) }

onMounted(() => {
  ioEnv = new IntersectionObserver(([en]) => { if (en.isIntersecting) { opened.value = true; ioEnv.disconnect() } }, { threshold: 0.35 })
  if (soonEl.value) ioEnv.observe(soonEl.value)

  ioShot = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); ioShot.unobserve(e.target) }
  }), { threshold: 0.3 })
  document.querySelectorAll('#main-content .shot, #main-content .cap').forEach((el) => ioShot.observe(el))

  ioBook = new IntersectionObserver(([en]) => { if (en.isIntersecting) { bookGo.value = true; ioBook.disconnect() } }, { threshold: 0.55 })
  if (bookEl.value) ioBook.observe(bookEl.value)

  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  ioEnv && ioEnv.disconnect(); ioShot && ioShot.disconnect(); ioBook && ioBook.disconnect()
  removeEventListener('scroll', onScroll)
  if (raf) cancelAnimationFrame(raf)
})

// The homepage preview uses the same sample dish names as the full menu.
const menu = [
  { course: 'starters', dish: 'flatbread', price: '—' },
  { course: 'starters', dish: 'prawns', price: '—' },
  { course: 'mains', dish: 'fish', price: '—' },
  { course: 'mains', dish: 'shortRib', price: '—' },
  { course: 'mains', dish: 'chicken', price: '—' },
  { course: 'desserts', dish: 'pudding', price: '—' },
  { course: 'drinks', dish: 'cooler', price: '—' },
]
</script>

<style scoped>
.home-language { position: absolute; top: 1rem; left: 50%; transform: translateX(-50%); display: flex; justify-content: flex-end; z-index: 3; }
.menu-preview-link { margin-top: 1rem; }
.menu-preview-actions { display: flex; justify-content: center; margin-top: 1.8rem; }

/* ---------- HERO ---------- */
.hero { position: relative; min-height: 100svh; display: grid; align-items: center; padding: 8rem 0 5rem; overflow: hidden;
  background: radial-gradient(120% 90% at 80% 20%, var(--maroon-700), var(--maroon-900) 55%, var(--maroon-950)); }
.glow { position: absolute; border-radius: 50%; filter: blur(80px); opacity: .35; pointer-events: none; }
.g1 { width: 420px; height: 420px; background: var(--gold); right: -80px; top: 10%; animation: float 14s ease-in-out infinite; }
.g2 { width: 320px; height: 320px; background: var(--maroon-700); left: -80px; bottom: 5%; animation: float 18s ease-in-out infinite reverse; }
@keyframes float { 50% { transform: translate(30px, -40px) scale(1.1); } }

.grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 3rem; align-items: center; position: relative; }
.kicker { color: var(--gold-bright); font-size: 1.05rem; margin-bottom: 1.4rem; animation: fade 1s var(--ease) .5s both; }
h1 { font-size: clamp(3.4rem, 8.5vw, 7.2rem); font-weight: 500; display: flex; flex-wrap: wrap; gap: 0 .28em; line-height: .98; }
.w { display: inline-block; overflow: hidden; padding-bottom: .12em; }
.w b { display: inline-block; font-weight: 500; animation: rise 1.2s var(--ease) calc(.6s + var(--i) * .14s) both; }
.w:last-child b { font-style: italic; color: var(--gold-bright); }
.lead { max-width: 30rem; margin: 1.8rem 0 2.2rem; font-size: 1.15rem; opacity: .85; animation: fade 1s var(--ease) 1.3s both; }
.cta { display: flex; gap: .9rem; flex-wrap: wrap; animation: fade 1s var(--ease) 1.5s both; }
@keyframes rise { from { transform: translateY(110%) rotate(4deg); } }
@keyframes fade { from { opacity: 0; transform: translateY(16px); } }

.stage { perspective: 1100px; display: grid; place-items: center; }
.plate-wrap { position: relative; width: min(100%, 460px); aspect-ratio: 1; transform-style: preserve-3d; transition: transform .5s var(--ease); }
.plate { width: 100%; filter: drop-shadow(0 40px 50px rgba(0,0,0,.55)); animation: plate 1.4s var(--ease) .3s both; }
.ring { transform-origin: 200px 200px; animation: spin 60s linear infinite; }
@keyframes plate { from { opacity: 0; transform: scale(.5) rotate(-120deg); } }
@keyframes spin { to { transform: rotate(360deg); } }

.card { position: absolute; left: 50%; top: 50%; width: 52%; transform: translate(-50%, -50%) translateZ(30px); background: #fbf6ec; color: var(--maroon-900);
  text-align: center; padding: 1.1rem .5rem; box-shadow: 0 10px 24px rgba(0,0,0,.25); display: grid; gap: .1rem; animation: card 1s var(--ease) 1.2s both; }
.card span { font-size: .85rem; letter-spacing: .08em; }
.card strong { font-family: var(--display); font-size: clamp(1.3rem, 3vw, 1.9rem); line-height: 1; font-weight: 600; }
.card i { height: 1px; background: var(--gold); margin: .5rem auto 0; width: 60%; }
@keyframes card { from { opacity: 0; transform: translate(-50%, -30%) translateZ(30px) rotateX(70deg); } }

.cutlery { position: absolute; top: 18%; height: 64%; width: auto; filter: drop-shadow(8px 14px 14px rgba(0,0,0,.4)); transform: translateZ(50px); }
.fork { left: 6%; animation: fork 1.3s var(--ease) 1s both; }
.knife { right: 6%; animation: knife 1.3s var(--ease) 1.1s both; }
@keyframes fork { from { opacity: 0; transform: translate3d(-120px, 0, 50px) rotate(-18deg); } }
@keyframes knife { from { opacity: 0; transform: translate3d(120px, 0, 50px) rotate(18deg); } }

.scroll { position: absolute; bottom: 1.8rem; left: 50%; width: 26px; height: 42px; border: 1.5px solid rgba(241,221,184,.5); border-radius: 20px; transform: translateX(-50%); }
.scroll i { position: absolute; left: 50%; top: 8px; width: 3px; height: 8px; border-radius: 3px; background: var(--cream); transform: translateX(-50%); animation: dot 1.8s ease-in-out infinite; }
@keyframes dot { 60% { transform: translate(-50%, 14px); opacity: 0; } }

/* ---------- NOW OPEN / ENVELOPE ---------- */
.soon { position: relative; overflow: hidden; padding: 8rem 0; color: var(--cream);
  background: radial-gradient(ellipse at 30% 0%, #5a1519 0%, #2b0a0d 50%, #140406 100%); }
.beam { position: absolute; inset: -20% auto auto -10%; width: 55%; height: 140%; background: linear-gradient(115deg, rgba(230,201,160,.16), transparent 60%);
  transform-origin: top left; filter: blur(30px); animation: sweep 9s ease-in-out infinite alternate; pointer-events: none; }
@keyframes sweep { from { transform: rotate(-6deg); opacity: .5; } to { transform: rotate(8deg); opacity: 1; } }
.dust { position: absolute; width: 4px; height: 4px; border-radius: 50%; background: #e6c9a0; opacity: 0; animation: dust linear infinite; }
@keyframes dust { 0% { opacity: 0; transform: translateY(0); } 30% { opacity: .7; } 100% { opacity: 0; transform: translateY(-120px) translateX(30px); } }

.soon-grid { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
.kicker2 { color: #e6c9a0; font-family: var(--display); margin-bottom: 1.2rem; }
.soon h2 { font-size: clamp(2.4rem, 5.5vw, 4.4rem); line-height: 1.05; font-weight: 500; }
.soon h2 em { color: #e6c9a0; }
.soon-p { margin-top: 1.4rem; max-width: 26rem; opacity: .8; }

.env-wrap { perspective: 1400px; display: grid; place-items: center; transform: rotate(8deg); }
.env { position: relative; width: min(80vw, 440px); aspect-ratio: 1.45; transform-style: preserve-3d; filter: drop-shadow(0 40px 40px rgba(0,0,0,.5));
  opacity: 0; transform: translateY(100px) rotate(-10deg) scale(.85); transition: opacity 1s var(--ease), transform 1.2s var(--ease); }
.open .env { opacity: 1; transform: none; }
.env-back { position: absolute; inset: 0; background: #3d0c10; border-radius: 6px; }
.env-front { position: absolute; inset: 0; z-index: 4; border-radius: 6px; background: linear-gradient(#5c1a1f, #4a1015);
  clip-path: polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%); }
.env-flap { position: absolute; left: 0; right: 0; top: 0; height: 56%; z-index: 5; background: #6a1f25; clip-path: polygon(0 0, 100% 0, 50% 100%); transform-origin: top center; }
.open .env-flap { animation: flap 1.3s ease-in-out 1s forwards; }
@keyframes flap { 0%, 49% { transform: rotateX(0); z-index: 5; } 50% { z-index: 1; } 100% { transform: rotateX(180deg); z-index: 1; background: #4a1015; } }
.paper { position: absolute; left: 7%; right: 7%; top: 6%; height: 80%; z-index: 3; background: #f4efe8; color: #2a0b0e; border-radius: 4px;
  display: grid; place-items: center; text-align: center; transform: translateY(10%); box-shadow: 0 8px 30px rgba(0,0,0,.35); }
.open .paper { animation: paperOut 1.4s var(--ease) 1.9s forwards; }
@keyframes paperOut { to { transform: translateY(-48%) rotate(-9deg); } }
.paper-text { font-family: var(--display); opacity: 0; display: grid; gap: .2rem; }
.paper-text span { font-size: clamp(1rem, 3vw, 1.7rem); opacity: .8; }
.paper-text strong { font-size: clamp(1.8rem, 5.4vw, 3.4rem); font-weight: 500; line-height: 1; color: #6a1f25; }
.open .paper-text { animation: fade-in .8s ease 2.9s forwards; }
@keyframes fade-in { to { opacity: 1; } }

/* ---------- MOMENTS (animated images) ---------- */
.moments { position: relative; padding: 9rem 0 6rem; color: var(--cream); overflow: hidden;
  background: linear-gradient(180deg, #140406, var(--maroon-900) 30%, var(--maroon-950)); }
.m-head { text-align: center; margin-bottom: 7rem; }
.m-head h2 { font-size: clamp(2.4rem, 5.5vw, 4.6rem); font-weight: 500; }
.m-head em { color: #e6c9a0; }

.scene { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; min-height: 92vh; padding: 3rem 0; perspective: 1400px; }
.scene.rev .shot { order: 2; }
.scene.rev .cap { order: 1; }

.shot { position: relative; margin: 0; justify-self: center; width: min(100%, 360px); will-change: transform, opacity; }
.frame { position: relative; overflow: hidden; border-radius: 1.4rem; box-shadow: 0 40px 70px -20px rgba(0,0,0,.7), 0 0 0 1px rgba(230,201,160,.25); }
.frame img { display: block; width: 100%; height: auto; transform: translateY(var(--py, 0)) scale(1.12); }
.halo { position: absolute; inset: -18%; border-radius: 50%; background: radial-gradient(circle, rgba(201,162,76,.28), transparent 65%); filter: blur(30px); z-index: -1; opacity: 0; transition: opacity 1.6s ease .4s; }
.shot.in .halo { opacity: 1; animation: pulse 6s ease-in-out infinite; }
@keyframes pulse { 50% { transform: scale(1.12); } }
.halo.glowy { background: radial-gradient(circle, rgba(255,214,140,.5), transparent 65%); }

/* caption */
.cap { opacity: 0; transform: translateY(40px); transition: opacity 1s ease .5s, transform 1s var(--ease) .5s; max-width: 26rem; }
.cap.in { opacity: 1; transform: none; }
.cap .num { font-family: var(--display); font-style: italic; font-size: 4.5rem; line-height: .8; color: var(--gold); display: block; margin-bottom: 1rem; }
.cap h3 { font-size: clamp(1.7rem, 3.6vw, 2.6rem); font-weight: 500; line-height: 1.1; }
.cap p { margin-top: 1rem; opacity: .75; }
.cap-l { justify-self: end; text-align: right; }

/* 1 poster: 3D flip-in + orbiting rings */
.a-flip { opacity: 0; transform: rotateY(-38deg) translateX(-90px) scale(.88); transform-origin: left center; transition: opacity 1.2s ease, transform 1.5s var(--ease); }
.a-flip.in { opacity: 1; transform: none; }
.orbit { position: absolute; inset: -22%; width: 144%; z-index: 2; pointer-events: none; opacity: 0; animation: none; }
.a-flip.in .orbit { opacity: 1; animation: spin 40s linear infinite; transition: opacity 1.4s ease 1s; }

/* 3 sign: drops in and swings like a pendulum */
.a-sign { opacity: 0; transform-origin: 50% -40px; transform: translateY(-110%) rotate(-10deg); }
.a-sign.in { opacity: 1; animation: drop 1.1s var(--ease) both, swing 7s ease-in-out 1.1s infinite; }
.a-sign::before { content: ''; position: absolute; left: 50%; top: -60vh; width: 1px; height: 60vh; background: linear-gradient(transparent, rgba(230,201,160,.6)); }
@keyframes drop { from { transform: translateY(-110%) rotate(-10deg); opacity: 0; } to { transform: translateY(0) rotate(0); opacity: 1; } }
@keyframes swing { 0%, 100% { transform: rotate(2.2deg); } 50% { transform: rotate(-2.2deg); } }

/* 4 napkin: curtain reveal with slow settle */
.a-napkin { opacity: 0; }
.a-napkin .frame { clip-path: inset(0 0 100% 0); transition: clip-path 1.6s var(--ease); }
.a-napkin.in { opacity: 1; animation: settle 9s ease-in-out 1.6s infinite; }
.a-napkin.in .frame { clip-path: inset(0 0 0 0); }
@keyframes settle { 50% { transform: translateY(-10px) rotate(.6deg); } }


/* ---------- MENU BOOK ---------- */
.book-scene { min-height: 120vh; display: grid; align-content: center; justify-items: center; gap: 4rem; padding: 4rem 0; }
.book-head { text-align: center; max-width: 28rem; opacity: 0; transform: translateY(30px); transition: opacity 1s ease, transform 1s var(--ease); }
.book-scene.go .book-head { opacity: 1; transform: none; }
.book-head .num { font-family: var(--display); font-style: italic; font-size: 4.5rem; line-height: .8; color: var(--gold); display: block; margin-bottom: 1rem; }
.book-head h3 { font-size: clamp(1.9rem, 4vw, 2.8rem); font-weight: 500; }
.book-head p { margin-top: .8rem; opacity: .75; }

.book-stage { --w: min(44vw, 340px); --h: calc(var(--w) * 1.36); perspective: 2200px; width: 100%; display: grid; place-items: center; padding: 2rem 0 3rem; }
.book-slide { transform: translateX(0); }
.book-scene.go .book-slide { animation: slideBook 1.9s var(--ease) .3s forwards; }
@keyframes slideBook { from { transform: translateX(0); } to { transform: translateX(calc(var(--w) / 2)); } }

.book { position: relative; width: var(--w); height: var(--h); font-size: calc(var(--w) / 22);
  opacity: 0; transform: translateY(80px) rotateX(18deg) scale(.9); transition: opacity 1s ease, transform 1.4s var(--ease);
  filter: drop-shadow(0 50px 50px rgba(0,0,0,.6)); }
.book-scene.go .book { opacity: 1; transform: none; }

.pg-base, .leaf { position: absolute; inset: 0; }
.pg-base { z-index: 0; }
.leaf { transform-origin: left center; transform-style: preserve-3d; }
.leaf2 { z-index: 2; }
.cover { z-index: 3; }
.face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 3px 10px 10px 3px; }
.face.back { transform: rotateY(180deg); border-radius: 10px 3px 3px 10px; }

.book-scene.go .cover { animation: openCover 1.8s cubic-bezier(.5,0,.2,1) 1.2s forwards, coverZ 0s linear 2.1s forwards; }
.book-scene.go .leaf2 { animation: openCover 1.7s cubic-bezier(.5,0,.2,1) 4.6s forwards; }
@keyframes openCover { to { transform: rotateY(-180deg); } }
@keyframes coverZ { to { z-index: 1; } }

/* paper pages */
.pg { background: linear-gradient(90deg, #e9dcc4 0%, #f7f0e2 8%, #f7f0e2 100%); color: #3a1218; box-shadow: inset 0 0 40px rgba(120,80,40,.12); }
.face.back.pg { background: linear-gradient(270deg, #e9dcc4 0%, #f7f0e2 8%, #f7f0e2 100%); }
.pg-in { height: 100%; padding: 2.4em 2em 2em; display: flex; flex-direction: column; align-items: flex-start; position: relative; }
.pg-in.center { align-items: center; text-align: center; justify-content: center; }
.pg small { font-size: .62em; letter-spacing: .32em; text-transform: uppercase; color: #9a7630; }
.pg h4 { font-family: var(--display); font-size: 1.7em; font-weight: 500; line-height: 1.1; margin: .5em 0 .4em; color: #4a1015; }
.pg .rule { display: block; width: 3em; height: 1px; background: #c9a24c; margin: .4em 0 .9em; }
.pg-in.center .rule { margin-left: auto; margin-right: auto; }
.pg p { font-size: .8em; line-height: 1.55; opacity: .85; margin: 0 0 .8em; }
.pg .sig { font-family: var(--display); font-style: italic; font-size: 1.15em; color: #9a7630; margin-top: auto; }
.pg ul { list-style: none; margin: 0; padding: 0; display: grid; gap: .9em; }
.pg li b { display: block; font-family: var(--display); font-size: 1.15em; font-weight: 600; color: #4a1015; }
.pg li span { font-size: .72em; opacity: .75; }
.folio { position: absolute; bottom: 1.4em; left: 0; right: 0; text-align: center; font-family: var(--display); font-size: .8em; color: #9a7630; }
.mini-btn { margin-top: auto; align-self: center; margin-bottom: 2.2em; background: #4a1015; color: #f4efe8; padding: .7em 1.6em; border-radius: 9999px; font-size: .62em; letter-spacing: .22em; text-transform: uppercase; }

/* leather cover with gold emboss */
.leather { display: grid; place-content: center; justify-items: center; gap: .3em; color: #e8c67a;
  background:
    radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,.1), transparent 60%),
    repeating-linear-gradient(45deg, rgba(0,0,0,.05) 0 2px, transparent 2px 4px),
    linear-gradient(135deg, #6b4330, #4a2a1c);
  box-shadow: inset 6px 0 10px rgba(0,0,0,.35), inset 0 0 0 .6em rgba(0,0,0,.08); }
.leather::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 1.1em; background: linear-gradient(90deg, rgba(0,0,0,.45), transparent); border-radius: 3px 0 0 3px; }
.emb { width: 3.6em; height: 3.6em; margin-bottom: .6em; }
.emb-t { font-family: var(--display); font-size: 2.3em; letter-spacing: .14em; line-height: 1; }
.emb-s { font-family: var(--display); font-size: .8em; letter-spacing: .5em; }

/* ---------- HOW ---------- */
.how { background: var(--cream); color: var(--maroon-900); padding: 7rem 0; }
.how h2 { font-size: clamp(2.2rem, 5vw, 3.8rem); max-width: 14ch; margin-bottom: 3.5rem; }
.how ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem; }
.how li { display: grid; gap: 1.2rem; border-top: 1px solid rgba(63,26,28,.3); padding-top: 1.6rem; }
.n { font-family: var(--display); font-size: 4.5rem; line-height: .8; color: var(--gold); font-style: italic; }
.how h3 { font-size: 1.7rem; margin-bottom: .5rem; }
.how p { max-width: 28ch; opacity: .8; }

/* ---------- MENU ---------- */
.menu { background: var(--maroon-900); color: var(--cream); padding: 7rem 0; }
.menu h2 { font-size: clamp(2.2rem, 5vw, 3.8rem); text-align: center; }
.menu-note { text-align: center; opacity: .6; margin: .8rem 0 3rem; font-size: .9rem; }
.table-box { max-width: 52rem; margin: 0 auto; border: 1px solid rgba(230,201,160,.3); border-radius: 1.2rem; overflow: hidden; }
.menu table { width: 100%; border-collapse: collapse; text-align: left; }
.menu thead { background: rgba(230,201,160,.12); font-size: .75rem; letter-spacing: .22em; text-transform: uppercase; color: var(--gold-bright); }
.menu th, .menu td { padding: 1.1rem 1.4rem; }
.menu tbody tr { border-top: 1px solid rgba(230,201,160,.15); transition: background .3s; }
.menu tbody tr:hover { background: rgba(230,201,160,.08); }
.course { font-size: .75rem; letter-spacing: .2em; text-transform: uppercase; color: var(--gold-bright); }
.dish { font-family: var(--display); font-size: 1.25rem; }
.desc { opacity: .6; font-size: .9rem; }
.r { text-align: right; }

/* ---------- VISIT ---------- */
.visit { background: var(--paper); color: var(--maroon-900); padding: 6rem 0; }
.vgrid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: end; }
.visit h2 { font-size: clamp(2.2rem, 5vw, 3.6rem); }
.addr { font-size: 1.2rem; margin: 1rem 0 2rem; }
.hours p { display: flex; justify-content: space-between; max-width: 28rem; padding: .7rem 0; border-bottom: 1px solid rgba(63,26,28,.18); }
.contact { display: grid; gap: 1.4rem; justify-items: start; }
.contact a:not(.btn) { font-family: var(--display); font-size: 1.9rem; transition: color .3s; }
.contact a:not(.btn):hover { color: var(--gold); }
.contact small { display: block; font-family: var(--body); font-size: .85rem; opacity: .6; }

@media (max-width: 900px) {
  .grid, .vgrid, .soon-grid, .scene { grid-template-columns: 1fr; }
  .how ol { grid-template-columns: 1fr; }
  .stage { order: -1; max-width: 340px; margin: 0 auto; }
  .hero { padding-top: 6.5rem; }
  .hide-sm { display: none; }
  .scene { gap: 2.5rem; min-height: auto; padding: 4rem 0; }
  .scene.rev .shot, .scene.rev .cap { order: initial; }
  .cap, .cap-l { justify-self: center; text-align: center; }
  .book-stage { --w: min(42vw, 260px); }
}
@media (prefers-reduced-motion: reduce) {
  .beam, .dust, .glow, .ring, .orbit, .halo, .a-sign, .a-napkin { animation: none !important; }
  .a-flip, .a-sign, .a-napkin, .cap { opacity: 1; transform: none; }
  .book-slide, .cover, .leaf2, .book { animation: none !important; transition: none !important; }
  .a-napkin .frame { clip-path: none; }
}
</style>