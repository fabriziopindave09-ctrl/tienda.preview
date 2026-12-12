/* Datos de la preview: rubros de ejemplo, colores, tipografías y fondos.
   Las prendas se dibujan en SVG (sin fotos externas), así nunca se ven imágenes rotas. */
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
 {n:'Etiqueta',h:"'Space Mono',monospace",b:"'Space Mono',monospace"}
];
const BGS=[{n:'Liso',k:'none'},{n:'Cuadrícula',k:'grid'},{n:'Puntos',k:'dots'},{n:'Diagonales',k:'stripes'},{n:'Concreto',k:'concrete'},{n:'Logo repetido',k:'pat'},{n:'Aurora',k:'aurora'},{n:'Foco',k:'foco'},{n:'Hilos',k:'rain'},{n:'Trazos',k:'draw'},{n:'Tu imagen',k:'img'}];
const LAYS=['Clásica','Mosaico','Lista','Polaroid'];
const SIZES=['XS','S','M','L','XL'];
const PRESETS=[
 {id:'urbana',n:'Urbana',brand:'NOCTURNO',tag:'Drop 04 · Edición limitada',hero:'Ropa con ruido.',c:0,t:1,b:4,
  items:[['Remera Oversize Hielo','remeras','tee','#1b1b1d',25000,'Nuevo'],['Remera Estampa Blanca','remeras','tee','#ececec',25000],['Buzo Canguro Negro','buzos','hoodie','#26262a',58000,'Top'],['Buzo Cenizo','buzos','hoodie','#6b6f78',58000],['Gorra Trucker','accesorios','cap','#e11d48',16000],['Jogger Cargo','pantalones','pants','#3a3d33',49000]]},
 {id:'boutique',n:'Boutique',brand:'Maison Ela',tag:'Colección Primavera',hero:'Vestite lento, brillá rápido.',c:9,t:3,b:6,
  items:[['Vestido Lino Arena','vestidos','dress','#d9c3a5',64000,'Nuevo'],['Vestido Midi Rosa','vestidos','dress','#e08aa8',68000],['Blusa Satén','tops','tee','#f1e4d4',38000],['Top Ribb Negro','tops','tee','#1d1d20',26000],['Blazer Crudo','abrigos','jacket','#cdbfa8',89000,'Top'],['Pantalón Palazzo','pantalones','pants','#8c6b54',52000]]},
 {id:'deporte',n:'Deportiva',brand:'ARENA ACTIVE',tag:'Entrená a tu ritmo',hero:'Hecha para moverte.',c:5,t:4,b:5,
  items:[['Remera Dry-Fit','remeras','tee','#0d9aa8',27000,'Nuevo'],['Buzo Training','buzos','hoodie','#1f2a44',55000],['Campera Rompeviento','abrigos','jacket','#2b8fd9',79000,'Top'],['Calza Running','pantalones','pants','#15151a',42000],['Short Pro','pantalones','pants','#4f46e5',31000],['Gorra Runner','accesorios','cap','#e5e7eb',15000]]}
];
