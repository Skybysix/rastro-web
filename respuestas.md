# Respuestas

## Pregunta 1

Al abrir https://rastro-skybisix.netlify.app/lo-que-sea y recargar, se ve la web
("Hola, Rastro"), sin error. Sin el `_redirects`, Netlify daría un 404: buscaría
un archivo `lo-que-sea` dentro de `dist/` y no existe. Las rutas las gestiona
React Router en el navegador, no el servidor. El `_redirects` le dice a Netlify
que, para cualquier ruta, sirva `index.html` y deje que React decida qué pintar.