/* Datos de los proyectos (fuente: portafolio de Daniela Váquiz).
   - Títulos, preguntas, dimensiones, tipología, modalidad y año: tomados de las portadillas.
   - Dimensiones: el orden es el de la portadilla; "main" es la principal (la del subtítulo).
   - Cada bloque de "blocks" es una pieza editorial; cambia el orden o el tipo para variar la composición:
       full   imagen a todo el ancho                 { t:'full',   s:'a', cap:'' }
       lamina lámina/plano sobre panel claro          { t:'lamina', s:'plan', cap:'' }
       split  imagen + texto (flip:true invierte)     { t:'split',  s:'a', k:'Título', p:'Texto', list:[], flip:false }
       duo    dos imágenes                            { t:'duo',    s:['a','b'], cap:'' }
       trio   tres imágenes                           { t:'trio',   s:['a','b','c'], cap:'' }
       obj    piezas recortadas sobre panel de color  { t:'obj',    items:[{s:'a',cap:''}], k:'', p:'' }
   - "s" es el nombre del archivo (sin .webp) dentro de img/proyectos/<carpeta>/.            */
const DIMS = {
  tip: { n: 'Tipológica', c: '#e4a052', ink: '#1a1208' },
  est: { n: 'Estética', c: '#de592f', ink: '#ffffff' },
  mor: { n: 'Morfológica', c: '#5bb086', ink: '#07210f' }
};

const PROJECTS = [
  {
    slug: 'el-resplandor-de-candelaria', f: '01-candelaria', num: '01',
    title: 'El Resplandor de Candelaria',
    q: '¿Por qué nadie había mirado este barrio?',
    desc: [
      'La respuesta empieza por una fractura. Sobre el bulevar Venezuela se levanta la iglesia de Nuestra Señora de Candelaria, considerada el último templo de la época colonial en San Salvador. Durante generaciones fue el corazón del barrio y el punto de encuentro de sus fiestas y tradiciones. Sin embargo, a inicios de los 2000, la construcción de un paso a desnivel partió el barrio en dos y dejó a la iglesia encerrada entre vías, de espaldas a la comunidad que durante tanto tiempo la había sostenido.',
      'Frente a esa fractura, mi aporte dentro del equipo fue conceptualizar El recorrido de la luz. Más que diseñar una plaza, la intención era recuperar el vínculo perdido: una ruta que, de día y de noche, reconecta a los vecinos con su templo y retoma la tradición del vía crucis. De esta manera, la luz adquiere un sentido literal y simbólico a la vez, y el espacio público deja de ser un lugar de paso para convertirse en un lugar de pertenencia.'
    ],
    dims: ['tip'], main: 'tip', sub: 'Componente social', badge: 'Proyecto insignia',
    tipologia: 'Proyecto paisaje urbano', modalidad: 'Trabajo en grupo', year: '2024',
    cover: { s: 'a', pos: '38% 50%' }, hover: { s: 'b' },
    blocks: [
      { t: 'full', s: 'a' },
      { t: 'split', s: 'plan', k: 'Zonificación', wide: true,
        list: ['Entrada peatonal 1', 'Plaza central', 'Farol estación tipo', 'Fuente', 'Jardín intermedio', 'Mirador', 'Altar de peticiones', 'Entrada peatonal 2', 'Plaza memorial', 'Plaza paso desnivel', 'Pasarela', 'Estacionamiento'],
        p: ['La propuesta se organiza en secuencia: dos entradas peatonales conducen hacia una plaza central y una plaza memorial, de modo que quien camina atraviesa la vialidad y llega al templo sin rodeos.', 'A lo largo del trayecto, jardines, fuentes, un mirador y el altar de peticiones ofrecen pausas para la contemplación y el encuentro. Así, la zonificación no solo ordena usos: también traduce en espacio la secuencia del vía crucis, de manera que caminar por la plaza sea, al mismo tiempo, recorrer una tradición.'] },
      { t: 'lamina', s: 'faro', cap: 'El recorrido de la luz · Los faroles-estación son la pieza clave del concepto: elementos de piedra y madera que marcan el ritmo del vía crucis y que, al encenderse, trazan sobre el suelo la ruta de la procesión.', alt: 'Farol-estación, planta de la ruta, simbología de los ventanales de la iglesia y materialidad' },
      { t: 'split', s: 'b', k: 'Conexión urbana', flip: true, p: 'La iluminación de la fachada convierte al templo en un faro visible desde la calle: de noche, su silueta orienta al peatón y le recuerda al barrio dónde está su centro.' },
      { t: 'obj', k: 'Espacios de cohesión social', items: [{ s: 'plaza', cap: 'Plaza central' }, { s: 'jardin', cap: 'Jardín intermedio' }, { s: 'fuente', cap: 'Fuente' }] },
      { t: 'obj', k: 'Maqueta sensorial y paletones', items: [
        { s: 'mq', cap: 'Maqueta sensorial · Esta maqueta permite que las personas no videntes reconozcan el espacio y lo vivan a través de sus sentidos.' },
        { s: 'pal', cap: 'Paletones sensoriales · Los paletones recubren las columnas con una textura que invita al tacto y, al mismo tiempo, rompen la monotonía de su geometría.' }] },
      { t: 'trio', s: ['m1', 'm2', 'm3'], cap: 'Monumento · A mayor escala, el monumento reúne los nombres de las personas que fallecieron en la inundación de 1922. Su memoria ilumina la plaza central y la convierte en un espacio de encuentro y convivencia.' }
    ]
  },
  {
    slug: 'master-plan-ujmd-residencial-estudiantil', f: '02-master-plan', num: '02',
    title: 'Master Plan UJMD + Residencial Estudiantil',
    q: '¿Por qué un plan maestro también es una forma de pertenecer?',
    desc: [
      'Porque este proyecto lo diseñé desde adentro, como estudiante. El campus era un lugar de paso: faltaban rincones donde detenerse, convivir y sentirse en casa.',
      'El plan reordena edificios, abre el campus hacia la calle y siembra espacios para permanecer, guiado por tres ideas: habitar, aprender y pertenecer. Mi lugar favorito es un coworking-auditorio a cielo abierto.'
    ],
    dims: ['tip'], main: 'tip', sub: 'Diseñador como usuario',
    tipologia: 'Proyecto master plan', modalidad: 'Trabajo en grupo', year: '2026',
    cover: { s: 'a' }, hover: { s: 'b' },
    blocks: [
      { t: 'lamina', s: 'iso', bg: 'white', alt: 'Vista isométrica del campus UJMD con las dos torres residenciales' },
      { t: 'lamina', s: 'ctx', cap: 'Contexto · Ubicación · Concepto: ecosistema vivo', alt: 'Evolución del campus, modelo educativo H+C2, ubicación y concepto Habitar, Aprender, Pertenecer' },
      { t: 'lamina', s: 'vis', cap: 'Conexión visión UJMD + propuesta master plan · El plan traduce la visión educativa de la UJMD en espacios concretos: un núcleo catalizador, un Ecolab, aulas, anfiteatro y áreas abiertas de aprendizaje. Hacia la calle, un showroom y una varsity shop abren el campus a la ciudad. Cada pieza refuerza el sentido de pertenencia de quien estudia aquí.', alt: 'Esquema de conexión entre la visión UJMD y la propuesta del master plan' },
      { t: 'duo', s: ['act', 'pro'], cap: 'Planta actual · Mala orientación de los edificios 1 y 2, fachada urbana de lámina y desorden de facultades. Propuesta · Re-orientación de edificios, apertura de la fachada a la comunidad y reorganización de facultades para mejorar su eficiencia.' },
      { t: 'split', s: 'a', k: 'Residencia UJMD', p: 'Dos torres de 17 niveles: los dos primeros reúnen amenidades para convivir y, arriba, están las habitaciones. El color de la fachada le da a cada estudiante una forma de reconocer su lugar.' },
      { t: 'obj', k: 'Concepto · Conexión, integración, permanencia', items: [{ s: 'tor', cap: 'N1–N2: amenidades · N3–N17: habitaciones' }, { s: 'sec', cap: '17 niveles · 2 edificios' }] },
      { t: 'split', s: 'b', flip: true, k: 'Módulos y patio', p: 'Las habitaciones se agrupan en módulos que se repiten en fachada. Abajo, un patio verde con bancas ofrece la pausa que el campus estaba pidiendo.' },
      { t: 'duo', s: ['fac', 'pl'] }
    ]
  },
  {
    slug: 'residencial-portal-del-canto', f: '03-portal-del-canto', num: '03',
    title: 'Residencial Portal del Canto',
    q: '¿Por qué la ciudad decide cómo vivimos?',
    desc: [
      'Una respuesta posible está en el terreno. Como las piedras que el agua pule con paciencia, este conjunto busca suavizar lo rígido: deja que la naturaleza redondee las esquinas de la arquitectura.',
      'El terreno quebrado nos invitó a caminar por encima de él. Esas pasarelas se volvieron la cara del proyecto: hogares para jóvenes adultos que, en vez de mirar a la calle, miran hacia la naturaleza.'
    ],
    dims: ['mor'], main: 'mor', sub: 'Adaptabilidad del terreno',
    tipologia: 'Proyecto diseño de vivienda urbana', modalidad: 'Trabajo en grupo', year: '2024',
    cover: { s: 'a' }, hover: { s: 'b' },
    blocks: [
      { t: 'full', s: 'a' },
      { t: 'split', s: 'sen', k: 'Senderos elevados', p: 'Los senderos flotan sobre el terreno como pasarelas. Así respetamos la topografía y la vegetación, y cada casa se abre a un camino en lugar de a una calle.' },
      { t: 'lamina', s: 'plantas', cap: 'Planta N1 · Planta N2', alt: 'Vista de la vivienda y plantas arquitectónicas de los niveles 1 y 2' },
      { t: 'duo', s: ['b', 'v2'] },
      { t: 'split', s: 'mp', flip: true, k: 'El conjunto', tint: true, p: ['En el conjunto, las viviendas se ordenan en hileras alrededor de áreas verdes comunes, unidas por los senderos.', 'La vegetación envuelve cada casa y suaviza sus volúmenes, como el agua suaviza el canto rodado.'] },
      { t: 'duo', s: ['v3', 'v4'] }
    ]
  },
  {
    slug: 'vivienda-rural-flores-de-izalco', f: '04-flores-de-izalco', num: '04',
    title: 'Vivienda Rural “Flores de Izalco”',
    q: '¿Por qué una casa puede hablar el idioma de su pueblo?',
    desc: [
      'Porque la identidad no se copia del pasado: se vive puertas adentro. Es una vivienda de hoy que toma su paleta de las flores de Izalco. La madera aparece en techos, pérgolas y detalles, y le da calidez a cada fachada.',
      'Es un complejo donde color, materiales y sostenibilidad conversan con su entorno.'
    ],
    dims: ['est', 'mor'], main: 'est', sub: 'Estética histórica + identidad + sostenibilidad',
    tipologia: 'Proyecto diseño de vivienda rural', modalidad: 'Trabajo en grupo', year: '2024',
    cover: { s: 'a' }, hover: { s: 'b', fit: 'contain', bg: '#f8eee8' },
    blocks: [
      { t: 'obj', items: [{ s: 'b' }] },
      { t: 'split', s: 'a', flip: true, k: 'Conjunto', tall: true, p: 'El complejo se piensa desde tres capas: identidad, infraestructura y sostenibilidad. Juntas hacen que vivir aquí se sienta propio.' },
      { t: 'obj', items: [{ s: 'id', cap: 'Identidad' }, { s: 'inf', cap: 'Infraestructura' }, { s: 'sos', cap: 'Sostenibilidad' }] }
    ]
  },
  {
    slug: 'apartamento-pooks', f: '05-apartamento-pooks', num: '05',
    title: 'Apartamento Pooks',
    q: '¿Por qué un rincón puede contar más que un edificio?',
    desc: [
      'Porque a esta escala el diseño se resuelve en el mobiliario, las texturas y la paleta de color. El proyecto parte de un cliente cuyo perfil combina dos lenguajes: la sobriedad del diseño contemporáneo y la expresividad del retro pop. El reto fue integrarlos en un mismo apartamento sin que uno opacara al otro.',
      'La sala concentra la mayor carga expresiva del proyecto: sus acentos de color funcionan como puntos focales sobre una base neutra y contemporánea.'
    ],
    dims: ['tip', 'est'], main: 'tip', sub: 'Estilo retro futurista + contemporáneo',
    tipologia: 'Proyecto diseño de interiores', modalidad: 'Trabajo individual', year: '2025',
    cover: { s: 'a', pos: '30% 50%' }, hover: { s: 'b', fit: 'contain', bg: '#f8eee8' },
    blocks: [
      { t: 'obj', items: [{ s: 'b' }] },
      { t: 'full', s: 'a' }
    ]
  },
  {
    slug: 'pop-up-dulces-de-la-rosa', f: '06-pop-up-dulces-de-la-rosa', num: '06',
    title: 'Pop Up – Dulces de la Rosa',
    q: '¿Por qué un espacio efímero deja huella?',
    desc: [
      'Porque una marca mexicana con historia pedía un espacio a su medida. Mantuve su paleta y algunas de sus formas icónicas para que se reconozca desde lejos.',
      'Lo pensé desde la mirada de un niño: primero la curiosidad y después la experiencia de preparar su propio mazapán. Aquí aprendí a diseñar comportamientos, no solo espacios.'
    ],
    dims: ['tip', 'est'], main: 'tip', sub: 'Experiencia comercial como ancla + identidad de marca',
    tipologia: 'Proyecto diseño de interiores', modalidad: 'Trabajo en grupo', year: '2025',
    cover: { s: 'a', pos: '50% 60%' }, hover: { s: 'b', fit: 'contain', bg: '#f8eee8' },
    blocks: [
      { t: 'obj', items: [{ s: 'b' }] },
      { t: 'full', s: 'a' },
      { t: 'obj', k: 'Concepto', p: 'La pop-up funciona como una gran caja de dulces: la tapa lleva la marca y, al abrirse, aparece un mundo de color con mostradores y estaciones para hacer mazapán.', items: [{ s: 'pl' }, { s: 'caja' }] },
      { t: 'split', s: 'i1', flip: true, k: 'Interior', tall: true, p: 'Adentro, el color, las formas de dulce y la luz cálida invitan a niños y adultos a entrar, jugar y quedarse un rato más.' },
      { t: 'obj', items: [{ s: 'i2' }, { s: 'i3' }] }
    ]
  },
  {
    slug: 'hub-in', f: '07-hub-in', num: '07',
    title: 'Hub-In',
    q: '¿Por qué la sostenibilidad se diseña y no solo se agrega?',
    desc: [
      'Al seguir la rutina de quienes trabajan en la zona, descubrí un día a día fragmentado: cada actividad pasaba por separado, sin un lugar común que las uniera.',
      'Hub-In propone puntos de encuentro, movilidad a pie y mucho verde, con la guía HAUS como base. Por eso la sostenibilidad no llega al final: está en el origen de cada decisión.'
    ],
    dims: ['mor', 'est'], main: 'mor', sub: 'Sistemas adaptativos + zona sin identidad estética',
    tipologia: 'Proyecto arquitectura adaptativa', modalidad: 'Trabajo en grupo', year: '2025',
    cover: { s: 'a', pos: '40% 50%' }, hover: { s: 'b' },
    blocks: [
      { t: 'obj', items: [{ s: 'ax' }] },
      { t: 'full', s: 'a' },
      { t: 'lamina', s: 'con', cap: 'Concepto', alt: 'Concepto: usuario, hipótesis y objetivos del proyecto; espacios verdes y adaptación climática, movilidad blanda y proximidad, expansión vertical y densidad controlada' },
      { t: 'lamina', s: 'sos', cap: 'Sostenibilidad · Siguiendo la guía HAUS, el edificio capta agua lluvia, la lleva a un humedal y a un biodigestor, y combina cubierta fría, fachada vegetal y pisos permeables (75–90 %) para bajar la temperatura de la zona.', alt: 'Sistema de captación de agua, arborización, cool roof y esquemas de ubicación' },
      { t: 'lamina', s: 'rut', cap: 'Rutina · Seguí el día de Orlando, un empleado de la zona. Su estancia es corta, así que la vida pasa en el primer piso: llegar, comer al aire libre y desconectarse antes de volver al trabajo.', alt: 'Rutina de Orlando Darino dentro de Hub-In' },
      { t: 'trio', s: ['b', 'i2', 'i3'], cap: 'Interior · La madera, la vegetación y la luz cálida hacen que el coworking se sienta como una extensión de la calle: un lugar para trabajar, encontrarse y quedarse.' }
    ]
  },
  {
    slug: 'centro-pastoral', f: '08-centro-pastoral', num: '08',
    title: 'Centro Pastoral',
    q: '¿Por qué un lugar puede reunir fe, memoria e imagen?',
    desc: [
      'A un costado de El Calvario, este centro mezcla aulas, espacios de fe y vida de barrio. Me enseñó que lo salvadoreño puede ser sencillo y, a la vez, muy rico.',
      'Tomé gestos del templo y los traduje a un nuevo uso, respetando la armonía de la calle. El edificio se abre y le hace sentir a la ciudad que también le pertenece.'
    ],
    dims: ['est'], main: 'est', sub: 'Espacio educativo + cultural + religioso + estética urbana',
    tipologia: 'Proyecto centro aprendizaje + nodo urbano', modalidad: 'Trabajo en grupo', year: '2024',
    cover: { s: 'a' }, hover: { s: 'b' },
    blocks: [
      { t: 'obj', items: [{ s: 'esq' }] },
      { t: 'full', s: 'elev', alt: 'Elevación del Centro Pastoral junto a la iglesia de El Calvario' },
      { t: 'split', s: 'a', k: 'Materialidad', tall: true, p: 'El piso retoma el ladrillo de cemento decorado, tan propio de las casas salvadoreñas. Con materiales sencillos y vegetación, el interior se siente familiar y abierto.' },
      { t: 'obj', items: [{ s: 'e1' }] },
      { t: 'obj', k: 'Circulación', p: 'Escaleras airbnb, pasillo techado, escalera atrio, pasarela techada y pasillo lateral.', items: [{ s: 'circ' }, { s: 'axo' }] },
      { t: 'trio', s: ['f1', 'b', 'f3'] }
    ]
  }
];
