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

## Pregunta 2

Por los tags de RTK Query: `getOffers` tiene `providesTags: ["Offer"]` y `createOffer` tiene `invalidatesTags: ["Offer"]`.
Cuando se crea la oferta, RTK Query marca las ofertas como viejas, las vuelve a pedir solo y `OfferList` se repinta: se comunican a través de la caché, no entre ellos.

## Pregunta 3

Cambia la columna de la derecha: con Luis (el vendedor) sale "Tu anuncio" y con Ana sale "Hacer una oferta". La ficha se entera porque lee el usuario con `useCurrentUser()` (que usa `useContext`), y cuando cambia el contexto React la repinta sola.
El anuncio no se vuelve a pedir: en la pestaña Red no sale ninguna petición nueva, porque ya está en la caché de RTK Query y solo se recalcula `isSeller`.