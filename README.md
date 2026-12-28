# La Diaria

Carrera de autos en vivo, todos los días a la misma hora.

Jugar: https://holaplow.github.io/ladiaria/

- `index.html`: el juego (reglas, sala, puntos, sonido).
- `pista3d.js`: el mundo 3D. Usa `three.min.js` (Three.js r170, licencia MIT) y `auto.bin` (el monoplaza).
- `son/`: sonidos. Origen y licencias en `CREDITOS.md`.
- `img/`: autos, pistas y paisajes.
- `reglas-firebase.json`: copia de las reglas de seguridad cargadas en Firebase.

En Firebase, `config/min` cambia el horario (minutos desde la medianoche, 1290 = 21:30) y `premios/AAAA-MM/1`, `2` y `3` cargan los premios del mes.
