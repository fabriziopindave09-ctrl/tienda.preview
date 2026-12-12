/*! © 2026 Fabrizio Pindave (@rebelkidfbrii). Todos los derechos reservados. */
/* Datos de la preview: rubros de ejemplo, colores, tipografías y fondos.
   Las prendas sin foto se dibujan en SVG. Las fotos de Urbana, Boutique y Deportiva son links a Wikimedia Commons ('wc:Nombre del archivo'); si un link falla, se muestra el dibujo SVG. */
const THEMES=[
 {id:'rojo',n:'Rojo',hex:'#e11d48'},{id:'naranja',n:'Naranja',hex:'#ea6a12'},{id:'miel',n:'Miel',hex:'#d89a1f'},
 {id:'lima',n:'Lima',hex:'#84b81c'},{id:'verde',n:'Verde',hex:'#16a05a'},{id:'turquesa',n:'Turquesa',hex:'#0d9aa8'},
 {id:'cielo',n:'Cielo',hex:'#2b8fd9'},{id:'indigo',n:'Índigo',hex:'#4f46e5'},{id:'uva',n:'Uva',hex:'#8b3fd0'},
 {id:'rosa',n:'Rosa',hex:'#e0457b'},{id:'tierra',n:'Tierra',hex:'#a8603a'},{id:'grafito',n:'Grafito',hex:'#4b5160'},
 {id:'bordo',n:'Bordó',hex:'#8c1c3a'},{id:'cobalto',n:'Cobalto',hex:'#1d4ed8'},{id:'durazno',n:'Durazno',hex:'#f08a5d'},{id:'cobre',n:'Cobre',hex:'#b4532a'}
];
const FONTS=[
 {n:'Editorial',h:"'Playfair Display',serif",b:"'DM Sans',sans-serif",i:1},
 {n:'Urbana',h:"'Bebas Neue',sans-serif",b:"'DM Sans',sans-serif",ls:'.04em'},
 {n:'Moderna',h:"'Syne',sans-serif",b:"'Plus Jakarta Sans',sans-serif"},
 {n:'Boutique',h:"'Cormorant Garamond',serif",b:"'Plus Jakarta Sans',sans-serif"},
 {n:'Técnica',h:"'Space Grotesk',sans-serif",b:"'DM Sans',sans-serif"},
 {n:'Impacto',h:"'Abril Fatface',serif",b:"'DM Sans',sans-serif"},
 {n:'Afiche',h:"'Anton',sans-serif",b:"'DM Sans',sans-serif",ls:'.02em'},
 {n:'Pesada',h:"'Archivo Black',sans-serif",b:"'Plus Jakarta Sans',sans-serif"},
 {n:'Ancha',h:"'Unbounded',sans-serif",b:"'DM Sans',sans-serif"},
 {n:'Revista',h:"'Fraunces',serif",b:"'DM Sans',sans-serif",i:1},
 {n:'Manuscrita',h:"'Caveat',cursive",b:"'DM Sans',sans-serif"},
 {n:'Etiqueta',h:"'Space Mono',monospace",b:"'Space Mono',monospace"},
 {n:'Máquina',h:"'Special Elite',monospace",b:"'DM Sans',sans-serif"},
 {n:'Grabado',h:"'IM Fell English',serif",b:"'DM Sans',sans-serif",i:1},
 {n:'Gótica',h:"'UnifrakturCook',serif",b:"'DM Sans',sans-serif"},
 {n:'Marcador',h:"'Permanent Marker',cursive",b:"'DM Sans',sans-serif"},
 {n:'Oeste',h:"'Rye',serif",b:"'DM Sans',sans-serif"},
 {n:'Neón',h:"'Monoton',sans-serif",b:"'DM Sans',sans-serif"},
 {n:'Glitch',h:"'Rubik Glitch',sans-serif",b:"'DM Sans',sans-serif"},
 {n:'Diario',h:"'Old Standard TT',serif",b:"'DM Sans',sans-serif",i:1},
 {n:'Retro',h:"'Lobster',cursive",b:"'DM Sans',sans-serif"},
 {n:'Disco',h:"'Righteous',sans-serif",b:"'DM Sans',sans-serif"},
 {n:'Cartel',h:"'Bungee',sans-serif",b:"'DM Sans',sans-serif"},
 {n:'Playera',h:"'Pacifico',cursive",b:"'DM Sans',sans-serif"},
 {n:'Futura',h:"'Orbitron',sans-serif",b:"'DM Sans',sans-serif"},
 {n:'Alta costura',h:"'Italiana',serif",b:"'DM Sans',sans-serif"}
];
const BGS=[{n:'Liso',k:'none'},{n:'Cuadrícula',k:'grid'},{n:'Puntos',k:'dots'},{n:'Diagonales',k:'stripes'},{n:'Concreto',k:'concrete'},{n:'Logo repetido',k:'pat'},{n:'Aurora',k:'aurora'},{n:'Foco',k:'foco'},{n:'Hilos',k:'rain'},{n:'Trazos',k:'draw'},{n:'Papel viejo',k:'paper'},{n:'Semitono',k:'halftone'},{n:'VHS',k:'vhs'},{n:'Película',k:'film'},{n:'Damasco',k:'damask'},{n:'Estrellas',k:'stars'},{n:'Olas',k:'waves'},{n:'Tu imagen',k:'img'},{n:'Degradé vivo',k:'mesh'},{n:'Damero',k:'check'},{n:'Plano técnico',k:'blue'},{n:'Rayos',k:'sun'},{n:'Burbujas',k:'bokeh'},{n:'Escáner',k:'scan'}];
const STYS=['Fanzine','Archivo vintage','Minimal','Brutalista','Y2K','Lujo','Pastel','Terminal','Kraft'];
// por estética: [id, modo, color, letra, [fondo, tarjetas, texto, acento]]
const STYD=[['fanzine'],['archivo'],['minimal','light',11,2,['#ffffff','#ffffff','#111111','#111111']],['bruta','light',2,7,['#f4ff3a','#ffffff','#000000','#000000']],['y2k','light',9,20,['#dfe6ff','#f6f0ff','#2b1a66','#d628c8']],['lujo','dark',2,3,['#0b0a08','#15130f','#efe6cf','#c9a54c']],['pastel','light',9,23,['#ffeef4','#ffffff','#4a3347','#e86a9b']],['terminal','dark',4,11,['#020a04','#06130a','#8dffa8','#2bff6a']],['kraft','light',10,12,['#c9a57a','#e2c9a3','#2c1c0e','#7a2e12']]];
const ANIMS=['Quieta','Máquina','Neón','Glitch','Tinta','Ola','Latido','Arcoíris','Flotar','Sombra 3D'];
const BOXES=['Clásica','Plana','Sin caja','Vidrio','Suave','Galería','Neón','Ticket','Holográfica','Borde vivo','Recorte','Arco','Relieve'];
const PTAGS=['Flecha','Píldora','Sello','Punteado','Círculo','Cinta','Grande'];
const PBGS=['Rayas','Sin fondo','Color liso','Degradé','Foco','Círculo','Papel','Cuadrícula','Atardecer','Aurora','Mármol','Damero','Rayos'];
const PALS=[{n:'Crema y tinta',st:'#b4532a',bg:'#e9dfc9',card:'#f3ecdb',tx:'#2a2117'},{n:'Noche roja',st:'#e11d48',bg:'#0e0d0c',card:'#1a1817',tx:'#f2eee8'},{n:'Bosque',st:'#d9c37a',bg:'#13241b',card:'#1b3226',tx:'#eef2e6'},{n:'Marino y hueso',st:'#e8d9b0',bg:'#0f1b33',card:'#16264a',tx:'#f4efe2'},{n:'Rosa y negro',st:'#ff5fa2',bg:'#121012',card:'#1d181c',tx:'#ffe9f2'},{n:'Mostaza',st:'#15120f',bg:'#e3b53b',card:'#f0c95a',tx:'#15120f'},{n:'Blanco y negro',st:'#111111',bg:'#f5f5f2',card:'#ffffff',tx:'#111111'},{n:'Hielo',st:'#2b8fd9',bg:'#e6eef5',card:'#f6fafd',tx:'#0e2236'}];
const TXC=['#15120f','#f2eee8','#2a2117','#eadfc8','#e11d48','#1d4ed8','#16a05a','#ffffff'];
const LAYS=['Clásica','Mosaico','Lista','Polaroid','Portada','Carrusel'];
const SIZES=['XS','S','M','L','XL'];
const SZ={calzado:['38','39','40','41','42','43'],accesorios:['Único']};
const DESC={remeras:'Algodón de buen gramaje · Stock por talle.',buzos:'Abrigada y de calce amplio · Stock por talle.',pantalones:'Calce amplio · Consultá largo por WhatsApp.',calzado:'Cuero y suela firme · Elegí tu número.',accesorios:'Pieza única · Se entrega en bolsa de tela.',vestidos:'Tela fluida · Stock por talle.',tops:'Tela suave · Stock por talle.',abrigos:'Liviano y versátil · Stock por talle.'};
const PRESETS=[
 {id:'archivo',n:'Streetwear',brand:'ARCHIVO',tag:'Piezas de archivo · stock limitado',hero:'Piezas que no vuelven.',c:0,t:14,b:13,y:1,a:0,q:5,f:6,hero_i:11,
  items:[["Anillo Bola 8", "accesorios", "cap", "#c9c9c9", 32000, "", "8ring"],
   ["Pantalón Track Gris", "pantalones", "pants", "#aeb2b0", 54000, "", "adidaswh"],
   ["Anillo Anarquía", "accesorios", "cap", "#c9c9c9", 34000, "", "anarcring"],
   ["Remera Caligrafía", "remeras", "tee", "#e8e6e0", 36000, "", "arabic"],
   ["Remera Mono Tartán", "remeras", "tee", "#1b1b1d", 42000, "Top", "bape"],
   ["Cinto Strass Cruz", "accesorios", "cap", "#1b1b1d", 46000, "", "christalbelt"],
   ["Cinto Tachas Cruz", "accesorios", "cap", "#1b1b1d", 44000, "", "chromebelt"],
   ["Pulsera Eslabones", "accesorios", "cap", "#c9c9c9", 38000, "", "chromehbra"],
   ["Collar Cadena Cruz", "accesorios", "cap", "#c9c9c9", 41000, "Nuevo", "chromehchain"],
   ["Jean Wide Lavado", "pantalones", "pants", "#56688a", 62000, "Top", "classicjean"],
   ["Cinto Pirámides", "accesorios", "cap", "#1b1b1d", 29000, "", "dcbelt"],
   ["Campera Camo Capucha", "buzos", "hoodie", "#55603f", 78000, "Nuevo", "jakmilitary"],
   ["Anillo Numérico", "accesorios", "cap", "#9a9a9a", 31000, "", "margielaring"],
   ["Zapatilla Alta Cuero", "calzado", "cap", "#1b1b1d", 98000, "", "margielashoe"],
   ["Pantalón Cargo Camo", "pantalones", "pants", "#55603f", 56000, "", "military"],
   ["Remera Corazón", "remeras", "tee", "#f1f1f1", 33000, "Nuevo", "playcomm"],
   ["Polo Chicago", "remeras", "tee", "#1d2440", 48000, "", "polo-chicago"],
   ["Polo New York", "remeras", "tee", "#1b1b1d", 48000, "", "polo-ny"],
   ["Polo París", "remeras", "tee", "#3a62b8", 48000, "", "polo-paris"],
   ["Buzo Camo Bosque", "buzos", "hoodie", "#9a9a90", 82000, "Top", "realtree"],
   ["Botas Altas Cuero", "calzado", "cap", "#1b1b1d", 120000, "", "rickowensshoe"],
   ["Remera Cirílico", "remeras", "tee", "#e8e6e0", 37000, "", "russian"],
   ["Pantalón Track Rasta", "pantalones", "pants", "#1f3a30", 54000, "", "weedidas"]]},
 {id:'urbana',n:'Urbana',brand:'NOCTURNO',tag:'Drop 04 · Edición limitada',hero:'Ropa con ruido.',c:0,t:1,b:4,
  items:[['Remera Oversize Hielo','remeras','tee','#1b1b1d',25000,'Nuevo','wc:T-shirt-black.jpg'],['Remera Estampa Blanca','remeras','tee','#ececec',25000,'','wc:Ironed black T-shirt (002).JPG'],['Buzo Canguro Negro','buzos','hoodie','#26262a',58000,'Top','wc:Parachute hoodie.jpg'],['Buzo Cenizo','buzos','hoodie','#6b6f78',58000],['Gorra Trucker','accesorios','cap','#e11d48',16000,'','wc:Truckerhat.jpg'],['Jogger Cargo','pantalones','pants','#3a3d33',49000,'','wc:Cargo pants 002.jpg']]},
 {id:'boutique',n:'Boutique',brand:'Maison Ela',tag:'Colección Primavera',hero:'Vestite lento, brillá rápido.',c:9,t:3,b:6,
  items:[['Vestido Lino Arena','vestidos','dress','#d9c3a5',64000,'Nuevo','wc:Summer dress (5634765615).jpg'],['Vestido Midi Rosa','vestidos','dress','#e08aa8',68000,'','wc:Dress (AM 1965.78.762-22).jpg'],['Blusa Satén','tops','tee','#f1e4d4',38000,'','wc:Blouse (AM 2015.51.5-6).jpg'],['Top Ribb Negro','tops','tee','#1d1d20',26000],['Blazer Crudo','abrigos','jacket','#cdbfa8',89000,'Top','wc:Jacket (AM 15166-12).jpg'],['Pantalón Palazzo','pantalones','pants','#8c6b54',52000,'','wc:Trousers.jpg']]},
 {id:'deporte',n:'Deportiva',brand:'ARENA ACTIVE',tag:'Entrená a tu ritmo',hero:'Hecha para moverte.',c:5,t:4,b:5,
  items:[['Remera Dry-Fit','remeras','tee','#0d9aa8',27000,'Nuevo'],['Buzo Training','buzos','hoodie','#1f2a44',55000,'',"wc:Black Nike Brazil CBF Men's Soccer Hoodie.JPG"],['Campera Rompeviento','abrigos','jacket','#2b8fd9',79000,'Top','wc:Columbia Sportswear Jacket.jpg'],['Calza Running','pantalones','pants','#15151a',42000,'','wc:Leggings clothing back view.png'],['Short Pro','pantalones','pants','#4f46e5',31000,'','wc:Sports shorts.jpg'],['Gorra Runner','accesorios','cap','#e5e7eb',15000,'','wc:Baseball cap.jpg']]}
];
const FILTS=[['Original',''],['Sepia','sepia(.55)'],['Blanco y negro','grayscale(1) contrast(1.1)'],['Vívido','saturate(1.6) contrast(1.08)'],['Cálido','sepia(.2) saturate(1.3) hue-rotate(-8deg)'],['Frío','saturate(.9) hue-rotate(14deg) brightness(1.05)'],['Desteñido','contrast(.85) brightness(1.12) saturate(.7)']];
const GRAINS=['Sin grano','Suave','Fuerte'];
// logos de ejemplo (dibujos propios, toman el color del texto)
const W='fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const LOGOS=[['Sin logo',''],
['Percha',`<path ${W} d="M20 14a4 4 0 1 1 4 4v4L5 34h38L24 22"/>`],
['Rayo',`<path fill="currentColor" d="M28 3 9 27h12l-3 18 21-27H26z"/>`],
['Corona',`<path ${W} d="M7 36 5 13l11 10 8-15 8 15 11-10-2 23zM8 42h32"/>`],
['Sello',`<circle ${W} cx="24" cy="24" r="20"/><circle ${W} cx="24" cy="24" r="13" stroke-dasharray="2 6"/><path fill="currentColor" d="m24 16 2.5 5.5 6 .7-4.5 4 1.3 6-5.300-3-5.300 3 1.300-6-4.500-4 6-.7z"/>`],
['Flor',`<g ${W}><circle cx="24" cy="12" r="8"/><circle cx="36" cy="24" r="8"/><circle cx="24" cy="36" r="8"/><circle cx="12" cy="24" r="8"/></g>`],
['Montaña',`<path ${W} d="M3 39 18 13l8 14 6-8 13 20z"/><circle fill="currentColor" cx="36" cy="10" r="4"/>`],
['Onda',`<path ${W} d="M5 18q9.500-10 19 0t19 0M5 31q9.500-10 19 0t19 0"/>`],
['Diamante',`<path ${W} d="M13 9h22l9 12-20 22L4 21zM4 21h40M16 21l8 22 8-22-8-12z"/>`]];
const logoSvg=(i,c)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${c?512:32}" height="${c?512:32}" aria-hidden="true"${c?` color="${c}"`:''}>${LOGOS[i][1]}</svg>`;
