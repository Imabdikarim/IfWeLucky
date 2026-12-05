import { ref } from 'vue'

const KEY = 'morla-lang'
const isLanguage = (value) => value === 'so' || value === 'en'

function initialLanguage() {
  if (typeof window === 'undefined') return 'en'

  try {
    const stored = window.localStorage.getItem(KEY)
    if (isLanguage(stored)) return stored
  } catch {
    // The switch still works in this tab if storage is blocked.
  }

  return window.navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'so'
}

export const lang = ref(initialLanguage())

function applyLanguage(language) {
  lang.value = language
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language
  }
}

export function setLang(language) {
  if (!isLanguage(language)) return
  applyLanguage(language)
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(KEY, language)
  } catch {
    // The current selection is already active.
  }
}

if (typeof window !== 'undefined') {
  applyLanguage(lang.value)
  window.addEventListener('storage', (event) => {
    if (event.key === KEY && isLanguage(event.newValue)) {
      applyLanguage(event.newValue)
    }
  })
}

export const messages = {
  en: {
    switchLabel: 'Site language',
    skip: 'Skip to content',
    hero: {
      h1: 'What do you expect from us?',
      lead: 'A table, a long evening, and a kitchen that is glad you came. Reserve yours in under a minute.',
      tagline: 'Where your appetite finds its address',
      book: 'Book a table',
      find: 'Find my booking',
      now: 'Now taking',
      res: 'Reservations',
      scroll: 'Scroll down',
    },
    open: {
      h2a: 'Our doors are open,',
      h2b: 'come and dine with us',
      p: 'The wait is over. Open the envelope, then book your table at Morla Dining.',
      paper1: 'New dining spot',
      paper2: 'Now open',
    },
    moments: {
      kicker: 'Inside Morla',
      h2a: 'A look at',
      h2b: 'the evening',
      c1t: 'Where taste and comfort meet',
      c1p: 'Plated with care, served without hurry.',
      c2t: 'The menu',
      c2p: 'Open the book and take a look inside.',
      c2btn: 'See the full menu',
      c3t: 'Follow the glow',
      c3p: 'Find us at {addr}. Look for the warm light above the door.',
      c4t: 'Set for you',
      c4p: 'Burgundy linen, gold details and a stem of wheat. Every table is laid before you arrive.',
      posterAlt: 'Morla Dining poster',
      signAlt: 'The glowing Morla Dining sign',
      tableAlt: 'A Morla Dining table setting with a burgundy napkin',
    },
    book: {
      welcome: 'Welcome',
      wt: 'Welcome to Morla',
      wp: 'Welcome to Morla Dining, where your appetite finds its address.',
      menu: 'Our menu',
      mt: 'Four courses, shared',
      i1: 'To begin',
      i1d: 'Small plates to start the evening',
      i2: 'From the kitchen',
      i2d: 'Warm main dishes, made to share',
      i3: 'To finish',
      i3d: 'Something sweet to close the night',
      i4: 'To drink',
      i4d: 'Fresh, chilled drinks',
      kitchen: 'From our kitchen',
      kt: 'Cooked with care',
      kp: 'Fresh ingredients, unhurried cooking and plates that arrive at the center of the table. Ask your host about today’s dishes.',
      res: 'Reservations',
      rt: 'Your table is waiting',
      rp: 'Choose a day and a time, tell us how many of you are coming, and we will keep your table ready.',
      cta: 'Book a table',
    },
    how: {
      h2: 'Three steps to your table',
      s1: 'Choose a date and party size',
      s1p: 'Pick the day and tell us how many are coming, up to {n} guests.',
      s2: 'Pick a time',
      s2p: 'The booking page shows available times and marks the ones that are full.',
      s3: 'Keep your booking code',
      s3p: 'We confirm by phone. Use your code and phone number to check your booking.',
    },
    cta: {
      k: 'From the kitchen',
      h: 'Explore the full menu',
      p: 'Starters, mains, desserts and drinks, all in one place.',
      b: 'Open the menu',
    },
    visit: {
      h2: 'Find us at Kilax',
      call: 'Call',
      email: 'Email',
      book: 'Book a table',
    },
    menu: {
      kicker: 'Morla Dining',
      title: 'Menu',
      heading: 'The dining',
      accent: 'menu.',
      sub: 'Take a look through the courses and find something to share.',
      note: 'Dishes and prices may change. Please ask your host about allergies.',
      dishes: 'dishes',
      back: 'Back to Morla',
      bookT: 'Join us for dinner.',
      bookP: 'Reserve your table in under a minute.',
      book: 'Book a table',
      chef: 'Chef’s note',
      chefP: 'Every plate is made to be shared, so order a few and pass them around.',
      atTable: 'At the table.',
      sample: 'Sample menu',
      open: 'Open the menu',
      openBook: 'Open the menu book',
      tableCourse: 'Course',
      tableDish: 'Dish',
      tableDescription: 'Description',
      tablePrice: 'Price',
      contents: 'Contents',
      courses: 'Menu courses',
      bookLabel: 'Menu book',
      turnPage: 'Turn the page',
      previous: 'Previous course',
      next: 'Next course',
      pageStatus: '{title}, page {page} of {count}',
    },
    days: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
      daily: 'Daily',
    },
    dishes: {
      starters: {
        title: 'Starters',
        subtitle: 'To begin',
        note: 'A few small plates to pass around while everyone settles in.',
      },
      mains: {
        title: 'Mains',
        subtitle: 'From the kitchen',
        note: 'A plate to keep for yourself, or something to share across the table.',
      },
      desserts: {
        title: 'Desserts',
        subtitle: 'Something sweet',
        note: 'A little more time at the table.',
      },
      drinks: {
        title: 'Drinks',
        subtitle: 'To sip',
        note: 'Two bright, chilled drinks to pour over ice.',
      },
      flatbread: {
        name: 'Warm flatbread',
        description: 'Whipped feta, roasted garlic and herb oil',
      },
      prawns: {
        name: 'Chili butter prawns',
        description: 'Seared prawns, lime and a spoonful of chili butter',
      },
      vegetables: {
        name: 'Charred vegetable salad',
        description: 'Seasonal vegetables, herbs and lemon dressing',
      },
      fish: {
        name: 'Charred catch',
        description: 'Grilled fish, charred lemon and garden herbs',
      },
      shortRib: {
        name: 'Slow-braised short rib',
        description: 'Tamarind glaze, potato purée and herb oil',
      },
      chicken: {
        name: 'Spiced roast chicken',
        description: 'Fragrant rice, roasted vegetables and pan juices',
      },
      pudding: {
        name: 'Date pudding',
        description: 'Warm date cake, caramel sauce and vanilla cream',
      },
      brulee: {
        name: 'Cardamom crème brûlée',
        description: 'Silky custard beneath a thin layer of burnt sugar',
      },
      cooler: {
        name: 'Mint and lime cooler',
        description: 'Fresh mint, lime and sparkling water',
      },
      hibiscus: {
        name: 'Hibiscus cooler',
        description: 'Chilled hibiscus with lime and mint',
      },
    },
  },

  so: {
    switchLabel: 'Luqadda bogga',
    skip: 'U gudub nuxurka',
    hero: {
      h1: 'Maxaad inaga filaysaan?',
      lead: 'Miis, fiid dheer iyo jiko ku faraxsan imaatinkaaga. Miiskaaga qabso wax ka yar hal daqiiqo.',
      tagline: 'Halka rabitaanka cuntadu cinwaankiisa ka helo',
      book: 'Qabso miis',
      find: 'Hel ballankayga',
      now: 'Hadda waan qabannaa',
      res: 'Ballamaha',
      scroll: 'Hoos u deg',
    },
    open: {
      h2a: 'Albaabbadeennu way furan yihiin,',
      h2b: 'kaalay nala cun',
      p: 'Sugitaankii wuu dhammaaday. Fur baqshadda, dabadeedna miiskaaga ka qabso Morla Dining.',
      paper1: 'Goob cunto oo cusub',
      paper2: 'Hadda way furan tahay',
    },
    moments: {
      kicker: 'Gudaha Morla',
      h2a: 'Bal eeg',
      h2b: 'sida uu fiidku yahay',
      c1t: 'Halka dhadhanka iyo raaxadu ku kulmaan',
      c1p: 'Si taxaddar leh ayaa loo diyaariyaa, si degganna waa laguugu adeegaa.',
      c2t: 'Liiska cuntada',
      c2p: 'Fur buugga oo gudaha eeg.',
      c2btn: 'Arag liiska oo dhan',
      c3t: 'Raac iftiinka',
      c3p: 'Naga soo hel {addr}. Raadi iftiinka diirran ee albaabka ka sarreeya.',
      c4t: 'Adiga ayaa laguu diyaariyey',
      c4p: 'Maro casaan madow ah, qurxin dahabi ah iyo jirid qamadi ah. Miis kasta waa la diyaariyaa ka hor imaatinkaaga.',
      posterAlt: 'Boodhka Morla Dining',
      signAlt: 'Calaamadda ifaysa ee Morla Dining',
      tableAlt: 'Miis Morla Dining ah oo maro casaan madow ah saaran tahay',
    },
    book: {
      welcome: 'Soo dhawoow',
      wt: 'Ku soo dhawoow Morla',
      wp: 'Ku soo dhawoow Morla Dining, halka rabitaanka cuntadu cinwaankiisa ka helo.',
      menu: 'Liiska cuntada',
      mt: 'Afar qaybood oo la wadaago',
      i1: 'Bilowga',
      i1d: 'Saxanno fudud oo fiidka lagu bilaabo',
      i2: 'Ka socda jikada',
      i2d: 'Cuntooyin kulul oo la wadaagi karo',
      i3: 'Dhammaadka',
      i3d: 'Macmacaan lagu soo gabagabeeyo fiidka',
      i4: 'Cabbitaan',
      i4d: 'Cabitaanno cusub oo qabow',
      kitchen: 'Jikadeenna',
      kt: 'Si taxaddar leh loo kariyey',
      kp: 'Maaddooyin cusub, cunto aan lagu degdegin iyo saxanno la wadaagi karo. Weydii adeegahaaga cuntooyinka maanta.',
      res: 'Ballamaha',
      rt: 'Miiskaagu wuu ku sugayaa',
      rp: 'Dooro maalin iyo waqti, noo sheeg inta aad tihiin, annaguna miiskaaga waan kuu diyaarinaynaa.',
      cta: 'Qabso miis',
    },
    how: {
      h2: 'Saddex tallaabo oo aad miis ku qabsan karto',
      s1: 'Dooro taariikhda iyo tirada martida',
      s1p: 'Dooro maalinta oo noo sheeg inta aad tihiin, ilaa {n} marti.',
      s2: 'Dooro waqti',
      s2p: 'Bogga ballantu wuxuu ku tusayaa waqtiyada bannaan, kuwa buuxana wuu calaamadeeyaa.',
      s3: 'Hayso koodhka ballankaaga',
      s3p: 'Telefoon ayaan ku xaqiijinnaa. Isticmaal koodhkaaga iyo lambarkaaga telefoonka si aad u hubiso ballankaaga.',
    },
    cta: {
      k: 'Ka socda jikada',
      h: 'Eeg liiska oo dhan',
      p: 'Cuntooyinka bilowga, kuwa waaweyn, macmacaanka iyo cabitaannada oo hal meel ku wada jira.',
      b: 'Fur liiska cuntada',
    },
    visit: {
      h2: 'Naga soo hel Kilax',
      call: 'Wac',
      email: 'Iimayl',
      book: 'Qabso miis',
    },
    menu: {
      kicker: 'Morla Dining',
      title: 'Liiska cuntada',
      heading: 'Liiska',
      accent: 'cuntada.',
      sub: 'Eeg qaybaha liiska oo ka dooro cunto aad wadaagi kartaan.',
      note: 'Cuntooyinka iyo qiimayaashu way isbeddeli karaan. Haddii aad xasaasiyad qabto, la hadal adeegahaaga.',
      dishes: 'cunto',
      back: 'Ku noqo Morla',
      bookT: 'Nala soo casho.',
      bookP: 'Miiskaaga qabso wax ka yar hal daqiiqo.',
      book: 'Qabso miis',
      chef: 'Fariin ka timid kariyaha',
      chefP: 'Saxan kasta waa la wadaagi karaa, markaa dhowr dalbo oo wadaaga.',
      atTable: 'Miiska dushiisa.',
      sample: 'Liiska tusaalaha ah',
      open: 'Fur liiska cuntada',
      openBook: 'Fur buugga liiska cuntada',
      tableCourse: 'Qaybta',
      tableDish: 'Cuntada',
      tableDescription: 'Faahfaahinta',
      tablePrice: 'Qiimaha',
      contents: 'Qaybaha liiska',
      courses: 'Qaybaha cuntada',
      bookLabel: 'Buugga liiska cuntada',
      turnPage: 'Rog bogga',
      previous: 'Qaybta hore',
      next: 'Qaybta xigta',
      pageStatus: '{title}, bogga {page} ee {count}',
    },
    days: {
      monday: 'Isniin',
      tuesday: 'Talaado',
      wednesday: 'Arbaco',
      thursday: 'Khamiis',
      friday: 'Jimce',
      saturday: 'Sabti',
      sunday: 'Axad',
      daily: 'Maalin kasta',
    },
    dishes: {
      starters: {
        title: 'Cuntooyinka bilowga',
        subtitle: 'Bilowga',
        note: 'Saxanno yaryar oo aad wadaagi kartaan inta aad miiska degaysaan.',
      },
      mains: {
        title: 'Cuntooyinka waaweyn',
        subtitle: 'Ka socda jikada',
        note: 'Saxan kuu gaar ah ama cunto aad miiska ku wadaagtaan.',
      },
      desserts: {
        title: 'Macmacaanka',
        subtitle: 'Wax macaan',
        note: 'Wax yar oo macaan si aad waqti dheeraad ah miiska ugu qaadataan.',
      },
      drinks: {
        title: 'Cabitaannada',
        subtitle: 'Wax la cabbo',
        note: 'Laba cabitaan oo qabow, oo baraf laguugu keeno.',
      },
      flatbread: {
        name: 'Rooti fidsan oo diirran',
        description: 'Farmaajo feta la garaacay, toon la dubay iyo saliid geedo caraf leh',
      },
      prawns: {
        name: 'Haar ku jirta subag basbaas leh',
        description: 'Haar la dubay, liin dhanaan cagaaran iyo subag basbaas leh',
      },
      vegetables: {
        name: 'Saladh khudaar la dubay',
        description: 'Khudaar xilliyeed, geedo caraf leh iyo maraq liin leh',
      },
      fish: {
        name: 'Kalluun dab lagu dubay',
        description: 'Kalluun duban, liin la dubay iyo geedo caraf leh',
      },
      shortRib: {
        name: 'Feer lo’aad oo si tartiib ah loo kariyey',
        description: 'Maraq tamarind ah, baradho la shiiday iyo saliid geedo caraf leh',
      },
      chicken: {
        name: 'Digaag xawaash leh oo la dubay',
        description: 'Bariis udgoon, khudaar la dubay iyo maraqa digaagga',
      },
      pudding: {
        name: 'Macmacaan timir ah',
        description: 'Keeg timir oo diirran, maraq karameel ah iyo kareem vanilj ah',
      },
      brulee: {
        name: 'Crème brûlée oo hayl leh',
        description: 'Kareem jilicsan oo dusha sare ka leh lakab sonkor la gubay',
      },
      cooler: {
        name: 'Cabitaan nacnac iyo liin leh',
        description: 'Caleen nacnac cusub, liin cagaaran iyo biyo gaas leh',
      },
      hibiscus: {
        name: 'Cabitaan karkade oo qabow',
        description: 'Karkade qabow oo leh liin cagaaran iyo caleen nacnac',
      },
    },
  },
}

function lookup(dictionary, path) {
  return path.split('.').reduce((value, key) => value?.[key], dictionary)
}

export function t(path, vars) {
  const value = lookup(messages[lang.value], path) ?? lookup(messages.en, path)
  if (typeof value !== 'string') return path

  return vars
    ? value.replace(/\{(\w+)\}/g, (token, key) => vars[key] ?? token)
    : value
}

export function localText(value) {
  return typeof value === 'string'
    ? value
    : value?.[lang.value] ?? value?.en ?? value?.so ?? ''
}

export function localDays(value) {
  return localText(value).replace(
    /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|daily)\b/gi,
    (day) => t(`days.${day.toLowerCase()}`),
  )
}