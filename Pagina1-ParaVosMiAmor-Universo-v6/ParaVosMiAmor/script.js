// PERSONALIZACIÓN: cambia estos textos por recuerdos y palabras tuyas.
const CONFIG = {
  herName: "Vilu",
  yourName: "Gio",
  stars: [
    { title: "Tu sonrisa", message: "Tu sonrisa tiene esa manera tan tuya de hacer que hasta un día difícil se vuelva más bonito." },
    { title: "Tu forma de ser", message: "Adoro esa tu forma de ser, los pequeños detalles que te hacen ser vos. No cambiaría nada de la persona tan especial que sos y de la que me enamore." },
    { title: "Tu mirada", message: "Hay algo en tus ojos que podría quedarme mirando durante horas y aun así no me cansaría, esos ojitos tan tiernos los cuales aun no logro asociar a que me recuerdan." },
    { title: "Tu alegría", message: "Me encanta cuando estás feliz. Si pudiera, guardaría cada una de tus sonrisas para los momentos donde mas te necesite." },
    { title: "Nuestros momentos", message: "Cada recuerdo contigo es una estrellita más en este cielo que estamos construyendo, donde a pesar de todo nunca tuve un momento aburrido junto a ti." },
    { title: "Tu ternura", message: "Por los momentos más íntimos donde nos demostramos la plena confianza que nos tenemos a la otra." },
    { title: "Lo que sos", message: "No tenés que hacer nada extraordinario para ser increíble. Para mí, ser vos ya es suficiente y perfecto." },
    { title: "Mi lugar favorito", message: "No importa dónde estemos. Cuando estoy con vos, siempre siento que estoy en el lugar correcto." },
    { title: "Lo que viene", message: "Todavía nos faltan tantas historias, risas y momentos lindos por los que pasar. Me ilusiona poder compartirlos con vos." },
    { title: "Mi Luna", message: "De entre todas las cosas bonitas de este universo, vos seguís siendo mi favorita. Siempre voy a admirar tu luz, mi vilu67." }
  ]
};

// El progreso vive solamente durante esta carga de la página. Al recargar, comienza una partida nueva.
const starsContainer = document.getElementById('interactiveStars');
const progressCount = document.getElementById('progressCount');
const progressFill = document.getElementById('progressFill');
const messageModal = document.getElementById('messageModal');
const finalModal = document.getElementById('finalModal');
const shootingStarModal = document.getElementById('shootingStarModal');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicButton = document.getElementById('musicButton');
const musicLabel = document.getElementById('musicLabel');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalIcon = document.getElementById('modalIcon');
const saveStarButton = document.getElementById('saveStarButton');

const discoveredOrder = []; // Guarda el orden real en que se tocaron las estrellas.
const discovered = new Set();
let currentStarIndex = null;
let finalShown = false; // Evita que la sorpresa final vuelva a abrirse durante esta partida.

// Estrellas pequeñas decorativas del fondo.
const backgroundStars = document.getElementById('backgroundStars');
for (let i = 0; i < 75; i++) {
  const dot = document.createElement('span');
  dot.style.cssText = `position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:${Math.random()*2+1}px;height:${Math.random()*2+1}px;border-radius:50%;background:#fff;opacity:${Math.random()*.65+.15};box-shadow:0 0 7px #fff;`;
  backgroundStars.appendChild(dot);
}

// Posiciones visuales: no determinan el número de estrella. El número se asigna al descubrirla.
const positions = [
  [13,18],[78,13],[88,36],[9,52],[23,78],
  [73,77],[91,62],[43,8],[54,90],[4,32]
];
const starButtons = [];

CONFIG.stars.forEach((star, index) => {
  const button = document.createElement('button');
  button.className = 'star';
  button.type = 'button';
  button.style.left = positions[index][0] + '%';
  button.style.top = positions[index][1] + '%';
  button.style.animationDelay = (index * .23) + 's';
  button.addEventListener('click', () => revealStar(index));
  starsContainer.appendChild(button);
  starButtons[index] = button;
  paintStar(index);
});

function paintStar(index) {
  const button = starButtons[index];
  const discoveryNumber = discoveredOrder.indexOf(index) + 1;
  if (discoveryNumber > 0) {
    button.classList.add('found');
    button.innerHTML = `<span class="star-symbol">✧</span><span class="star-order">${String(discoveryNumber).padStart(2, '0')}</span>`;
    button.setAttribute('aria-label', `Estrella número ${discoveryNumber}, ya descubierta: ${CONFIG.stars[index].title}`);
    button.title = `Estrella n.º ${discoveryNumber}`;
  } else {
    button.classList.remove('found');
    button.textContent = '✦';
    button.setAttribute('aria-label', `Descubrir estrella: ${CONFIG.stars[index].title}`);
    button.title = 'Descubrir estrella';
  }
}

function updateProgress() {
  const count = discoveredOrder.length;
  progressCount.textContent = count;
  progressFill.style.width = (count / CONFIG.stars.length * 100) + '%';
}

function revealStar(index) {
  const star = CONFIG.stars[index];
  currentStarIndex = index;

  // Si es la primera vez que toca esta estrella, asignarle el siguiente número disponible.
  if (!discovered.has(index)) {
    discovered.add(index);
    discoveredOrder.push(index);
    paintStar(index);
    updateProgress();
  }

  // El número mostrado corresponde al orden en que ella la descubrió, nunca a su posición en pantalla.
  const discoveryNumber = discoveredOrder.indexOf(index) + 1;
  modalKicker.textContent = `ESTRELLA N.º ${String(discoveryNumber).padStart(2, '0')} · UN MENSAJE PARA VOS`;
  modalTitle.textContent = star.title;
  modalText.textContent = star.message;
  modalIcon.textContent = '✦';
  saveStarButton.textContent = 'Guardar en mi corazón ♡';
  openModal(messageModal);
}

function openModal(modal) {
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal(modal) {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  if (modal === finalModal && shootingStarUnlocked) {
    window.setTimeout(launchShootingStar, 650);
  }
}

// Los botones de cerrar cierran solamente la ventana en la que están.
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => closeModal(button.closest('.modal-backdrop')));
});

// La sorpresa final aparece una sola vez al guardar la décima estrella descubierta.
saveStarButton.addEventListener('click', () => {
  const isLastDiscoveredStar = discoveredOrder.length === CONFIG.stars.length &&
    currentStarIndex === discoveredOrder[discoveredOrder.length - 1];
  closeModal(messageModal);
  if (isLastDiscoveredStar && !finalShown) {
    finalShown = true;
    unlockShootingStar();
    window.setTimeout(() => openModal(finalModal), 300);
  }
});

[messageModal, finalModal, shootingStarModal].forEach(modal => {
  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal(modal);
  });
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeModal(messageModal);
        closeModal(finalModal);
        closeModal(shootingStarModal);
    }
});

document.getElementById('moonButton').addEventListener('click', () => {
  currentStarIndex = null;
  modalKicker.textContent = 'UN MENSAJE DE TU ESTRELLITA';
  modalTitle.textContent = `Para ${CONFIG.herName === '[NOMBRE DE ELLA]' ? 'mi Luna' : CONFIG.herName}`;
  modalText.textContent = 'Vos sos la Luna de este pequeño universo: hermosa, única y llena de luz. Yo quiero ser una de esas estrellas que te acompañan, que te admiran y que siempre encuentran bonito estar cerca de vos.';
  modalIcon.textContent = '☾';
  saveStarButton.textContent = 'Guardar en mi corazón ♡';
  openModal(messageModal);
});

// La estrella fugaz permanece bloqueada hasta que las 10 estrellas estén descubiertas
// y la décima haya sido guardada en el corazón. Nunca aparece antes.
const shootingStar = document.getElementById('shootingStar');
let shootingStarUnlocked = false;
let shootingStarTimer = null;


shootingStar.addEventListener('animationend', event => {
  if (event.target === shootingStar) shootingStar.classList.remove('go');
});

function launchShootingStar() {
    if (!shootingStarUnlocked ||
        messageModal.classList.contains('show') ||
        finalModal.classList.contains('show') ||
        shootingStarModal.classList.contains('show')) return;

    shootingStar.classList.remove('go');

    void shootingStar.offsetWidth;

    shootingStar.classList.add('go');
}

shootingStar.addEventListener('click', () => {
    if (!shootingStarUnlocked) return;

    if (!shootingStar.classList.contains('go')) return;

    shootingStar.classList.remove('go');

    // Abre la bandeja exclusiva de la estrella fugaz.
    openModal(shootingStarModal);
});

function unlockShootingStar() {
    if (shootingStarUnlocked || discoveredOrder.length !== CONFIG.stars.length) return;

    shootingStarUnlocked = true;

    // La estrella fugaz aparece después de desbloquear las diez estrellas.
    if (shootingStarTimer === null) {
        shootingStarTimer = window.setInterval(() => {

            // No aparece mientras alguna bandeja esté abierta.
            if (
                !messageModal.classList.contains('show') &&
                !finalModal.classList.contains('show') &&
                !shootingStarModal.classList.contains('show') &&
                Math.random() > .35
            ) {
                launchShootingStar();
            }

        }, 12000);
    }
}

musicButton.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicLabel.textContent = 'Pausar';
      musicButton.setAttribute('aria-label', 'Pausar música');
    } catch {
      musicLabel.textContent = 'Añade tu canción';
    }
  } else {
    backgroundMusic.pause();
    musicLabel.textContent = 'Música';
    musicButton.setAttribute('aria-label', 'Activar música');
  }
});

document.getElementById('backButton').addEventListener('click', () => {
  if (history.length > 1) history.back();
  else alert('Cuando integremos el menú principal, este botón te llevará de vuelta a las seis experiencias.');
});

updateProgress();
