# Respuestas

## Pregunta 0

Al abrir https://rastro-skybisix.netlify.app/lo-que-sea y recargar, se ve la web
("Hola, Rastro"), sin error. Sin el `_redirects`, Netlify daría un 404: buscaría
un archivo `lo-que-sea` dentro de `dist/` y no existe. Las rutas las gestiona
React Router en el navegador, no el servidor. El `_redirects` le dice a Netlify
que, para cualquier ruta, sirva `index.html` y deje que React decida qué pintar.

## Pregunta 1

Porque `searchParams` es estado y el estado no se toca: si lo cambias directamente, React no se entera.
Con `new URLSearchParams(searchParams)` haces una copia, la cambias y se la pasas a `setSearchParams`, y así React actualiza la URL y repinta.