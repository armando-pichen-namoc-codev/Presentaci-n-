const scenes = document.querySelectorAll('.scene');
const bars = document.querySelectorAll('.progress-bar');
const typingElement = document.getElementById('typing-code');
const replayBtn = document.getElementById('replay-btn');
const fakeCursor = document.getElementById('fake-cursor');
const demoBtn = document.getElementById('demo-btn');
const demoRipple = document.getElementById('demo-ripple');

const codeSnippet = `const tuWeb = {
  marca: "Codev",
  diseno: "Moderno y Responsive",
  velocidad: "100%",
  contacto: "+51 994 598 487"
};

iniciarProyecto(tuWeb);`;

let currentIndex = 0;
let sceneTimeout;
let typingInterval;
let cursorTimeout;

function typeCode() {
  typingElement.textContent = '';
  let i = 0;
  clearInterval(typingInterval);
  typingInterval = setInterval(() => {
    if (i < codeSnippet.length) {
      typingElement.textContent += codeSnippet.charAt(i);
      i++;
    } else {
      clearInterval(typingInterval);
    }
  }, 48);
}

function triggerMockupClick() {
  clearTimeout(cursorTimeout);
  fakeCursor.classList.remove('move');
  demoBtn.classList.remove('clicked');
  demoRipple.classList.remove('animate');

  // Reiniciar animación del cursor
  void fakeCursor.offsetWidth;
  fakeCursor.classList.add('move');

  // Simular impacto del clic a los 1.1s
  cursorTimeout = setTimeout(() => {
    demoBtn.classList.add('clicked');
    demoRipple.classList.add('animate');
    setTimeout(() => demoBtn.classList.remove('clicked'), 200);
  }, 1100);
}

function showScene(index) {
  clearTimeout(sceneTimeout);

  scenes.forEach((scene, i) => {
    scene.classList.toggle('active', i === index);
  });

  const currentScene = scenes[index];
  const duration = parseInt(currentScene.dataset.duration, 10);

  // Actualizar barras de progreso
  bars.forEach((bar, i) => {
    if (i < index) {
      bar.innerHTML = `<div style="height:100%;width:100%;background:#38bdf8;"></div>`;
    } else if (i > index) {
      bar.innerHTML = '';
    }
  });

  const activeBar = bars[index];
  activeBar.innerHTML = `<div style="height:100%;width:0%;background:#38bdf8;transition:width ${duration}ms linear;"></div>`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      activeBar.firstChild.style.width = '100%';
    });
  });

  // Efectos específicos por escena
  if (index === 1) {
    typeCode();
  } else if (index === 2) {
    triggerMockupClick();
  }

  // Avanzar automáticamente
  if (index < scenes.length - 1) {
    sceneTimeout = setTimeout(() => {
      currentIndex++;
      showScene(currentIndex);
    }, duration);
  }
}

replayBtn.addEventListener('click', () => {
  currentIndex = 0;
  showScene(0);
});

// Iniciar presentación
showScene(0);
