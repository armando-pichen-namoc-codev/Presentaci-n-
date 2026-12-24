const scenes = document.querySelectorAll('.scene');
const bars = document.querySelectorAll('.progress-bar');
const typingElement = document.getElementById('typing-code');
const replayBtn = document.getElementById('replay-btn');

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
  }, 55);
}

function showScene(index) {
  clearTimeout(sceneTimeout);

  scenes.forEach((scene, i) => {
    scene.classList.toggle('active', i === index);
  });

  bars.forEach((bar, i) => {
    bar.classList.remove('completed');
    bar.style.setProperty('--duration', '0s');
    const fill = bar.querySelector('::after');
    if (i < index) {
      bar.classList.add('completed');
    }
  });

  const currentScene = scenes[index];
  const duration = parseInt(currentScene.dataset.duration, 10);

  // Animar barra actual
  const activeBar = bars[index];
  activeBar.innerHTML = `<div style="height:100%;width:0%;background:#38bdf8;transition:width ${duration}ms linear;"></div>`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      activeBar.firstChild.style.width = '100%';
    });
  });

  // Limpiar barras anteriores/posteriores
  bars.forEach((bar, i) => {
    if (i < index) bar.innerHTML = `<div style="height:100%;width:100%;background:#38bdf8;"></div>`;
    if (i > index) bar.innerHTML = '';
  });

  if (index === 1) {
    typeCode();
  }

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
