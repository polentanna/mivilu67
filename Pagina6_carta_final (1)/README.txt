PÁGINA 6 · UNA CARTA PARA TI
============================

CÓMO ABRIR
Descomprime el ZIP y abre index.html con doble clic (Chrome, Edge, Firefox o Safari). No necesita servidor ni instalación.
Las tipografías vienen de Google Fonts: sin internet se usan tipografías de respaldo y todo sigue funcionando.

CÓMO PERSONALIZAR
- Carta: abre js/script.js y edita el arreglo LETTER (cada texto entre comillas es un párrafo).
- Saludo, firma y dedicatoria final: en index.html (h1, #sign y #dedic).
- Música: se incluye assets/music/musica.wav (melodía suave de ejemplo creada para este proyecto). Para usar tu canción, copia tu archivo a assets/music/ y cambia el atributo src de <audio id="music"> en index.html (ej. assets/music/mi_cancion.mp3). Solo uses música que tengas derecho a usar.
- La música empieza al abrir el sobre (los navegadores exigen un clic) y hay un botón para pausar/reproducir.
- Imágenes: esta página no usa fotos.

ESTRUCTURA
index.html · css/style.css · js/script.js · assets/


MINIJUEGO (desbloquear la carta)
- Al entrar aparece un minijuego de baloncesto: hay que ARRASTRAR la pelota hacia atrás y SOLTARLA para lanzar (con el ratón o con el dedo). Una línea punteada muestra la trayectoria.
- Con 8 canastas aparece el aviso "Llegó una carta", empieza la música y recién ahí aparece el botón para pausarla. Luego se abre el sobre normal.
- El juego está en js/game.js. Para cambiar el número de canastas edita GOAL (al inicio del archivo) y los textos "8" en index.html.
- Si el navegador bloquea la música, empieza al pulsar "Abrir mi carta".
