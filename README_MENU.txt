REGALO DIGITAL · GIO & VILU
============================

ABRIR EL PROYECTO
1. Extrae el ZIP completo.
2. Abre la carpeta "terminado".
3. Haz doble clic en "index.html" para abrir el menú principal en Chrome, Edge o Firefox.
4. Desde el menú puedes entrar a las seis aventuras en el orden que quieras.

MENÚ PRINCIPAL
- Las aventuras aparecen en orden del 1 al 6.
- Cada aventura tiene una frase y una ilustración/insignia temática: espacio, libro de historia, juego, recuerdos en linternas, jardín de 100 razones y desafío de baloncesto con carta secreta.
- Se agregó un botón "Volver a las aventuras" dentro de las páginas 2 a 6. La página 1 ya tenía su botón de regreso y se ajustó para volver al menú si no hay historial de navegación.
- La aventura 6 muestra una confirmación si todavía no se han abierto las aventuras 1 a 5.
- El progreso de visitas se guarda en localStorage del navegador. Las aventuras 1 a 5 se consideran visitadas al abrirlas. Tras visitar las cinco, la confirmación de la aventura 6 deja de aparecer.
- Si quieres reiniciar el progreso, abre el menú en el navegador, pulsa F12, entra a Console y ejecuta: localStorage.removeItem('gioVilu_adventures_visited'); luego recarga.

IMPORTANTE
Se conservaron las carpetas y recursos de las seis páginas originales. La integración añade el menú principal y un acceso de regreso, además del registro local de visitas para la condición de la página 6. No se necesita servidor ni instalación.

Archivos del menú:
- index.html
- menu.css
- menu.js
