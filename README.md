# Shin-Do Kan Nippon Karate-Do — sitio web

Sitio estático (HTML + CSS + JS, sin build) para mostrar las sedes de la escuela en Córdoba
y que cada persona encuentre la más cercana.

## Estructura
```
index.html          Página única
css/styles.css      Estilos (paleta rojo / negro / blanco del escudo)
js/datos.js         ← SEDES, HORARIOS, CONTACTO y GALERÍA (lo único que hay que editar)
js/app.js           Mapa (Leaflet + OpenStreetMap), buscador de sede cercana, horarios
assets/img/         Escudo, logo ICFKP, favicon
assets/fotos/       Fotos de la galería (grande + miniatura)
assets/videos/      Videos de katas (mp4 + portada)
```

## Editar contenido
Todo está en `js/datos.js`:
- **Sedes:** nombre, dirección, coordenadas y clases (días 1=lunes … 5=viernes).
- **Contacto:** al completar `whatsapp`, aparecen botones de WhatsApp en cada sede y en el menú.
- **Galería:** fotos en `assets/fotos/` (`nombre.webp` + `nombre-thumb.webp`), grupo "hoy" o "archivo". Videos en `assets/videos/` (`.mp4` + portada `.jpg`).

Las sedes con `precisa: false` usan la coordenada del barrio/localidad
(Nuestro Hogar III, Cooperativa Felipe Varela, Bouwer). Para corregirlas: clic derecho
sobre el punto exacto en Google Maps → copiar coordenadas → pegar en `lat`/`lng` y poner `precisa: true`.

## Pendientes
- [ ] Coordenadas exactas de Nuestro Hogar III, Cooperativa Felipe Varela y Bouwer (`precisa: false`).
- [ ] WhatsApp y email en `CONTACTO` (Instagram, TikTok y Facebook ya activos) (los íconos ya están visibles en gris como "próximamente").

## Ver en local
```
python -m http.server 8765
```
y abrir http://localhost:8765

## Publicar gratis (GitHub Pages)
1. Crear repo en GitHub y hacer push de esta carpeta.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
3. Queda en `https://<usuario>.github.io/<repo>/` (1–2 min después de cada push).

Nota: en cuentas gratuitas, GitHub Pages requiere que el repo sea **público**.
