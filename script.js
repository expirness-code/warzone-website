const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-nav]');
const memeToggle = document.querySelector('[data-meme-toggle]');
const quoteButton = document.querySelector('[data-quote-button]');
const quoteElement = document.querySelector('[data-quote]');
const pingInput = document.querySelector('[data-ping]');
const pingOutput = document.querySelector('[data-ping-output]');
const pingVerdict = document.querySelector('[data-ping-verdict]');
const toast = document.querySelector('[data-toast]');
let toastTimer;
let lastQuoteIndex = -1;

const quotes = [
  'Мой пинг — 999. Моя тактика — просто бегать.',
  'Я не афк, я тактически отсутствую.',
  '5×5: пятеро играют, пятеро смотрят на killfeed.',
  'Этот куст не куст, это мой базовый лагерь.',
  'У меня идеальная aiming, просто палец поехал.',
  'Режим «я просто посмотрю» включён.',
  'Тактика: спрятаться за тимейта.',
  'Голосовой чат? Я тут для эмодзи.',
  'Мой loadout: наушники, энергия и надежда.',
  'Я не промахаюсь, я проверяю карту на прочность.',
];

function closeMenu() {
  if (!menuToggle || !navigation) {
    return;
  }

  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
  navigation.classList.remove('is-open');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

memeToggle?.addEventListener('click', () => {
  const isOn = document.body.classList.toggle('meme-mode');
  memeToggle.setAttribute('aria-pressed', String(isOn));
  memeToggle.textContent = isOn ? 'ПРИКОЛ: ВКЛ' : 'ПРИКОЛ: ВЫКЛ';
});

function showRandomQuote() {
  if (!quoteElement) {
    return;
  }

  let index = Math.floor(Math.random() * quotes.length);
  if (quotes.length > 1) {
    while (index === lastQuoteIndex) {
      index = Math.floor(Math.random() * quotes.length);
    }
  }

  lastQuoteIndex = index;
  quoteElement.textContent = `«${quotes[index]}»`;
  quoteElement.classList.remove('is-changing');
  void quoteElement.offsetWidth;
  quoteElement.classList.add('is-changing');
}

quoteButton?.addEventListener('click', showRandomQuote);

function updatePing() {
  if (!pingInput || !pingOutput || !pingVerdict) {
    return;
  }

  const value = Number(pingInput.value);
  pingOutput.textContent = `${value} MS`;

  if (value < 50) {
    pingVerdict.textContent = 'Летает. Тиммейт завидует.';
  } else if (value < 150) {
    pingVerdict.textContent = 'Рабочий пинг. Можно воевать.';
  } else if (value < 400) {
    pingVerdict.textContent = 'Тактическая пауза. Ты уже в кустах.';
  } else {
    pingVerdict.textContent = 'Пинг зашкаливает. Ты не лаг, ты тактически отсутствуешь.';
  }
}

pingInput?.addEventListener('input', updatePing);
updatePing();

document.querySelectorAll('[data-store]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!toast) {
      return;
    }

    toast.textContent = `WARZONE для ${button.dataset.store}: фанатский концепт. Ссылка появится перед релизом — как и мотивация тиммейта.`;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 4500);
  });
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
