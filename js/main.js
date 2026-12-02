particlesJS('particles-js', {
  particles: {
    number: { value: 70, density: { enable: true, value_area: 800 } },
    color: { value: '#868686' },
    size: { value: 2.5 },
    opacity: { value: 0.5 },
    line_linked: {
      enable: true,
      distance: 120,
      color: '#ffffff',
      opacity: 0.3,
      width: 1
    },
    move: { enable: true, speed: 1.5, direction: 'none', random: false, straight: false, out_mode: 'out' }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: `repluse`},
      onclick: { enable: true, mode: 'push' }
    }
}
});

const lines = document.querySelectorAll('.title span');
const texts = Array.from(lines).map(line => line.textContent.trim());

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeTitle() {
  for (let i = 0; i < lines.length; i++) {
    lines[i].classList.add('typing');

    for (const char of texts[i]) {
      lines[i].textContent += char;
      await sleep(150);
    }

    if (i < lines.length - 1) {
      lines[i].classList.remove('typing');
      await sleep(250);
    }
  }
}

if (!reduceMotion) {
  lines.forEach(line => (line.textContent = ''));
  typeTitle();
}