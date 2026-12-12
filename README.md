# Tiendas virtuales · Preview (v5)

Sitio estático (HTML, CSS y JavaScript puros, sin build) que muestra cómo se vería una **tienda de ropa online**: catálogo con talles, carrito y pedido por WhatsApp. Misma base que `menus.preview` y `portafolio.preview`.

## Qué incluye
- **Fondos (11):** liso, cuadrícula, puntos, diagonales, concreto, logo repetido con tu nombre, aurora, foco, hilos (canvas), trazos (SVG) y **tu imagen** (recomendado 1080×1920 px, 9:16).
- **QR de la tienda** en PNG/SVG con `qr.js` (el mismo del menú).
- 3 rubros de ejemplo (Urbana, Boutique, Deportiva) con prendas dibujadas en SVG (sin fotos externas).
- 16 colores, modo claro/oscuro, 12 tipografías y 4 diseños (Clásica, Mosaico, Lista, Polaroid) de tarjetas.
- Detalle de prenda con selector de talle, carrito con cantidades y total, seña 50% y pedido armado para WhatsApp.
- Link para compartir la combinación (`?tienda=1&p=..&c=..`) que abre solo la tienda, a pantalla completa.
- Formulario "Pedí tu tienda" con Web3Forms.

## Archivos
| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página, panel de personalización y celular de la preview |
| `styles.css` | Temas por variables CSS, fondos, diseños y adaptación a celular |
| `data.js` | Rubros, prendas, colores, tipografías y fondos |
| `script.js` | Estado, tienda, carrito, WhatsApp y formulario |
| `fx.js` | Fondos animados Hilos (canvas) y Trazos (SVG) |
| `qr.js` | Generador de QR propio |
| `img/` | Fotos de las prendas (WebP con fondo transparente, 800×800) |
| `og-image.png` | Imagen 1200×630 al compartir el link |

## Publicar en GitHub Pages
1. Subí el contenido a un repositorio y activá *Settings → Pages* (rama principal, raíz).
2. Cambiá `fabriziopindave09-ctrl.github.io/tienda.preview/` (ya apunta a tu repo publicado) en las etiquetas `og:*` de `index.html` por tu dirección real.
3. Cambiá `WA` (número) en `script.js` y la `access_key` de Web3Forms en `index.html` si usás otra.
4. Al editar `styles.css` o `script.js`, subí el número `?v=` en `index.html`.

## Versiones
- **v0**: primera versión.
- **v1**: URLs `og:*` apuntando a `/tienda.preview/`.
- **v5**: 8 cajas de tarjeta (Clásica, Plana, Sin caja, Vidrio, Suave, Galería, Neón, Ticket), 7 etiquetas de precio, 8 paletas combinadas, colores a medida (acento, fondo, tarjetas, texto) con paleta de texto, 8 fondos de prenda con color propio, y **Probá con tu prenda** (sube una foto y le saca el fondo en el navegador; ideal 1000×1000 px, prenda centrada sobre fondo liso).
- **v4**: estética **Archivo vintage** (papel crema, doble filete, sepia en las fotos, sellos, numeración N° 01), 7 fondos nuevos (Papel viejo, Semitono, VHS, Película, Damasco, Estrellas, Olas), 8 tipografías nuevas (Máquina, Grabado, Gótica, Marcador, Oeste, Neón, Glitch, Diario) y animaciones del título (máquina, neón, glitch, tinta, ola).
- **v3**: rubro "Streetwear" con 23 prendas reales (carpeta `img/`, WebP transparente 800×800), zoom en el detalle, medidas por categoría (talle, número de calzado, medida única) y og-image nueva. Las prendas dibujadas quedan de respaldo.
- **v2**: nueva estética (papel con grano, sombras duras, stickers), +5 fondos, +6 tipografías, +4 colores, fondo con imagen propia, QR, estampa con tu marca en cada prenda y animaciones.
