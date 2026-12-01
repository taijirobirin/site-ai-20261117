const slides = document.querySelectorAll('.hero-slide');
const toggle = document.querySelector('.hero-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentSlide = 0;
let timer = null;

function startSlideshow() {
  timer = window.setInterval(() => {
    slides[currentSlide].classList.remove('is-active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('is-active');
  }, 6000);
  toggle.textContent = 'スライドショーを停止';
}

function stopSlideshow() {
  window.clearInterval(timer);
  timer = null;
  toggle.textContent = 'スライドショーを再生';
}

toggle.addEventListener('click', () => {
  if (timer === null) {
    startSlideshow();
  } else {
    stopSlideshow();
  }
});

toggle.hidden = false;
if (reducedMotion.matches) {
  stopSlideshow();
} else {
  startSlideshow();
}

reducedMotion.addEventListener('change', (event) => {
  if (event.matches && timer !== null) {
    stopSlideshow();
  }
});
