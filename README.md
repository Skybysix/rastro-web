# Rastro · web

Web de Rastro, la app de compraventa de segunda mano: ver anuncios, filtrarlos, hacer ofertas, publicar un anuncio y cambiarle el precio o borrarlo.

Hecha con React 19 + TypeScript (Vite), Redux Toolkit + RTK Query, React Router, React Hook Form + Zod y CSS Modules.

- Web publicada: https://rastro-skybisix.netlify.app
- Versión con json-server (primera parte): etiqueta `v1-json-server`

## Cómo arrancarla

Necesitas Node.js 24.

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea el `.env` a partir del ejemplo:

   ```bash
   cp .env.example .env
   ```

3. Arranca la API falsa (json-server, puerto 3001) en una terminal:

   ```bash
   npm run api
   ```

4. Arranca la web en otra terminal y abre http://localhost:5173:

   ```bash
   npm run dev
   ```

Si llenas `db.json` de pruebas, vuelve a los datos iniciales con `cp db.initial.json db.json` (con json-server parado).

## Usuarios

No hay login: el desplegable **"Soy..."** de la cabecera simula quién eres (Ana García, Luis Martín, Marta Ruiz, Hugo Sanz o Sara López). Se guarda en `localStorage`.

## Páginas

### Listado con filtros

Filtros por categoría, ciudad y precio máximo, guardados en la URL (`/?category=Phones&maxPrice=200`).

![Listado con filtros](docs/screenshots/listing-filters.png)

### Ficha como comprador

Datos del anuncio, formulario para ofertar y lista de ofertas.

![Ficha como comprador](docs/screenshots/detail-buyer.png)

### Ficha como vendedor

Cambiar el precio (`PATCH`) y borrar el anuncio (`DELETE`).

![Ficha como vendedor](docs/screenshots/detail-seller.png)

### Publicar

Formulario con React Hook Form y validación con Zod.

![Publicar un anuncio](docs/screenshots/new-listing.png)
