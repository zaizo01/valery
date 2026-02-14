// Carga la API de YouTube
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

var player;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: 'o_1aF57Zp9w', // Young and Beautiful - Lana Del Rey
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    // El reproductor está listo para reproducir al aceptar
}

var sobreAbierto = false;

function abrirSobre() {
    if (sobreAbierto) return;
    sobreAbierto = true;
    document.getElementById('sobre-wrapper').classList.add('abierto');
}

function aceptar() {
    document.getElementById('sobre-wrapper').classList.add('hidden');
    document.getElementById('pantalla2').classList.remove('hidden');
    document.body.classList.add('fondo-atardecer');

    var audio = document.getElementById('audio-valentin');
    if (audio) {
        audio.play().catch(function(e) { console.log('Audio:', e); });
    }

    lluviaCorazones();
    escribirCierre();
}

function rechazar() {
    document.getElementById('sobre-wrapper').classList.add('hidden');
    document.getElementById('pantalla-no').classList.remove('hidden');
}

function regresar() {
    document.getElementById('pantalla-no').classList.add('hidden');
    document.getElementById('sobre-wrapper').classList.remove('hidden');
}

function lluviaCorazones() {
    var corazones = ['❤️', '💕', '💗', '❤️', '💕'];
    var contenedor = document.getElementById('corazones-lluvia');
    for (var i = 0; i < 35; i++) {
        var c = document.createElement('span');
        c.className = 'corazon-lluvia';
        c.textContent = corazones[Math.floor(Math.random() * corazones.length)];
        c.style.left = Math.random() * 100 + 'vw';
        c.style.animationDelay = (Math.random() * 2) + 's';
        c.style.animationDuration = (3.5 + Math.random() * 2) + 's';
        contenedor.appendChild(c);
    }
    setTimeout(function() {
        if (contenedor && contenedor.parentNode) {
            contenedor.innerHTML = '';
        }
    }, 6000);
}

function escribirCierre() {
    var texto = 'Ti amo tanto, amore mio.';
    var el = document.getElementById('texto-cierre');
    var corazonEl = document.getElementById('corazon-cierre');
    if (!el) return;
    el.textContent = '';
    if (corazonEl) corazonEl.style.opacity = '0';
    var i = 0;
    function escribir() {
        if (i < texto.length) {
            el.textContent += texto[i];
            i++;
            setTimeout(escribir, 90);
        } else {
            if (corazonEl) corazonEl.style.opacity = '1';
        }
    }
    setTimeout(escribir, 400);
}

// Lluvia de tulipanes de fondo
function crearLluviaTulipanes() {
    for (let i = 0; i < 15; i++) {
        var t = document.createElement('div');
        t.className = 'tulipan-lluvia';
        t.innerHTML = '🌷';
        t.style.left = Math.random() * 100 + 'vw';
        t.style.animationDelay = Math.random() * 5 + 's';
        document.body.appendChild(t);
    }
}

function mostrarMensajeSecreto() {
    var el = document.getElementById('mensaje-secreto');
    if (el) el.classList.remove('hidden');
}

function cerrarMensajeSecreto(ev) {
    if (!ev) return;
    var esOverlay = ev.target.id === 'mensaje-secreto';
    var esCerrar = ev.target.classList.contains('mensaje-secreto-cerrar');
    if (esOverlay || esCerrar) {
        var el = document.getElementById('mensaje-secreto');
        if (el) el.classList.add('hidden');
    }
}

crearLluviaTulipanes();
