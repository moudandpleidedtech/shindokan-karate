/* =========================================================================
   DATOS DE LA ESCUELA — editar SOLO este archivo para actualizar el sitio.
   ========================================================================= */

/* Contacto: completar y el sitio activa los botones automáticamente.
   whatsapp: solo números con código de país, sin "+" ni espacios.
             Ej. Córdoba: 5493511234567                                    */
window.CONTACTO = {
  whatsapp: "",
  instagram: "shindokannipponkaratedo",   // usuario sin "@"
  tiktok: "shindokannipponkaratedo",      // usuario sin "@"
  facebook: "https://www.facebook.com/profile.php?id=61595850598680",    // URL completa
  email: ""
};

/* Días: 1=lunes … 5=viernes.
   precisa: true  -> la coordenada corresponde al lugar exacto.
   precisa: false -> coordenada del barrio/localidad (revisar y ajustar).
   principal: true -> se marca como "Sede principal".                      */
window.SEDES = [
  {
    id: "sociedad-belgrano",
    nombre: "Sociedad Belgrano",
    direccion: "Alem 1702",
    zona: "Córdoba Capital",
    principal: true,
    lat: -31.384964, lng: -64.158395, precisa: true,
    clases: [
      { dias: [2, 4], desde: "19:00", hasta: "20:00", grupo: "Niños" },
      { dias: [2, 4], desde: "20:00", hasta: "21:00", grupo: "Cadetes y mayores" }
    ]
  },
  {
    id: "yofre-norte",
    nombre: "Centro Vecinal Yofre Norte",
    direccion: "Altolaguirre 2217",
    zona: "B° Yofre Norte",
    lat: -31.383144, lng: -64.134349, precisa: true,
    clases: [
      { dias: [3, 5], desde: "18:30", hasta: "19:30", grupo: "" }
    ]
  },
  {
    id: "club-ferroviario",
    nombre: "Club Ferroviario",
    direccion: "Celestino Vidal 3000",
    zona: "Córdoba Capital",
    lat: -31.375987, lng: -64.139794, precisa: true,
    clases: [
      { dias: [1, 3], desde: "19:00", hasta: "20:00", grupo: "Todas las edades" }
    ]
  },
  {
    id: "nuestro-hogar-3",
    nombre: "Nuestro Hogar III",
    direccion: "Manzana 29, Lote 24",
    zona: "B° Nuestro Hogar III",
    lat: -31.501325, lng: -64.206800, precisa: false,
    clases: [
      { dias: [2, 4], desde: "19:00", hasta: "20:00", grupo: "" }
    ]
  },
  {
    id: "felipe-varela",
    nombre: "Cooperativa Felipe Varela",
    direccion: "Manzana G, Lote 1",
    zona: "B° Comercial",
    lat: -31.485162, lng: -64.211164, precisa: false,
    clases: [
      { dias: [2, 4], desde: "19:00", hasta: "20:00", grupo: "" }
    ]
  },
  {
    id: "bouwer",
    nombre: "Centro Deportivo Municipal de Bouwer",
    direccion: "Av. Manuel Belgrano",
    zona: "Bouwer",
    lat: -31.557427, lng: -64.195837, precisa: false,
    clases: [
      { dias: [1, 3], desde: "18:30", hasta: "19:30", grupo: "" }
    ]
  }
];

/* Galería: cada foto existe en dos tamaños dentro de assets/fotos/:
   <nombre>.webp (grande) y <nombre>-thumb.webp (miniatura).
   grupo: "hoy" (actualidad) o "archivo" (fotos históricas).            */
window.GALERIA = [
  { foto: "ninos-festejo-sociedad-belgrano", alt: "Pequeños karatecas festejando con sus medallas en Sociedad Belgrano", grupo: "hoy" },
  { foto: "ninos-clase-instructora", alt: "Clase de niños junto a su instructora", grupo: "hoy" },
  { foto: "ninos-medallas-sociedad-belgrano", alt: "Pequeños karatecas con sus medallas y cinturones en Sociedad Belgrano", grupo: "hoy" },
  { foto: "grupo-sociedad-belgrano", alt: "Grupo de karatecas en Sociedad Belgrano", grupo: "hoy" },
  { foto: "cinturones-negros-sociedad-belgrano", alt: "Cinturones negros de la escuela en Sociedad Belgrano", grupo: "hoy" },
  { foto: "entrenamiento-gimnasio", alt: "Entrenamiento en el gimnasio", grupo: "hoy", ancho: true },
  { foto: "clase-posiciones", alt: "Alumnos trabajando posiciones durante la clase", grupo: "hoy" },
  { foto: "clase-saludo", alt: "Alumnos en fila al inicio de la clase", grupo: "hoy" },
  { foto: "clase-elongacion", alt: "Alumnos elongando en la clase", grupo: "hoy" },
  { foto: "instructores", alt: "Instructores de la escuela", grupo: "hoy" },
  { foto: "archivo-filial-icfkp", alt: "Foto de archivo: alumnos frente al cartel de la filial ICFKP Argentina", grupo: "archivo" },
  { foto: "archivo-dojo", alt: "Foto de archivo: karatecas en el dojo", grupo: "archivo" },
  { foto: "archivo-kumite", alt: "Foto de archivo: práctica de kumite", grupo: "archivo" },
  { foto: "archivo-kata", alt: "Foto de archivo: postura de kata", grupo: "archivo" },
  { foto: "archivo-postura", alt: "Foto de archivo: karateca en el dojo", grupo: "archivo" },
  { foto: "archivo-entrenamiento", alt: "Foto de archivo: entrenamiento en el dojo", grupo: "archivo" }
];

/* NUESTRA HISTORIA — la sección se muestra sola cuando hay intro o hitos.
   intro:   párrafos de texto (uno por elemento).
   portada: foto de assets/fotos/ (sin extensión) que acompaña la intro.
   cita:    frase opcional, ej. de un maestro fundador.
   hitos:   línea de tiempo, en orden. "foto" es opcional.
   Ejemplo de hito:
     { anio: "19XX", titulo: "Fundación de la escuela", texto: "Qué pasó, quiénes, dónde.", foto: "archivo-dojo" } */
window.HISTORIA = {
  intro: [
    "Shin-Do Kan Nippon Karate-Do fue fundada en Córdoba por nuestro maestro, Ángel Corzo Vega, el 25 de octubre de 1966.",
    "La fecha no es una más: exactamente 30 años antes, el 25 de octubre de 1936, los grandes maestros de Okinawa se reunieron en Naha para adoptar oficialmente el nombre «karate», «mano vacía». En 2005 la Asamblea de la Prefectura de Okinawa proclamó ese día como el Día del Karate (Karate no Hi). Nuestra escuela cumple años el mismo día que el karate."
  ],
  portada: { foto: "archivo-filial-icfkp", texto: "Foto de archivo: filial ICFKP Argentina" },
  cita: {
    texto: "Hō wa gōjū o donto su: el camino de la respiración es duro y suave.",
    autor: "Del Bubishi, frase de la que Chōjun Miyagi tomó el nombre Goju-Ryu"
  },
  hitos: [
    { etapa: "Las raíces: Okinawa" },
    {
      anio: "1853–1915",
      titulo: "Kanryō Higaonna",
      texto: "Maestro del Naha-te, el karate de la ciudad de Naha. Estudió artes marciales en Fuzhou, China, y a su regreso a Okinawa formó a quien luego crearía el Goju-Ryu.",
      foto: "historia-higaonna", alt: "Retrato de Kanryō Higaonna"
    },
    {
      anio: "1888",
      titulo: "Nace Chōjun Miyagi",
      texto: "Nace en Naha. Siendo adolescente comienza a entrenar con Higaonna, junto a compañeros como Jūhatsu Kyoda.",
      foto: "historia-miyagi-kyoda", alt: "Chōjun Miyagi y Jūhatsu Kyoda practicando"
    },
    {
      anio: "1930",
      titulo: "Nace el nombre Goju-Ryu",
      texto: "Miyagi bautiza su estilo como Goju-Ryu, «escuela de lo duro y lo suave», inspirado en una frase del Bubishi, un antiguo texto de artes marciales.",
      foto: "historia-miyagi", alt: "Retrato de Chōjun Miyagi (1938)"
    },
    {
      anio: "1934",
      titulo: "El karate cruza el océano",
      texto: "Miyagi viaja a Hawái para enseñar en la comunidad okinawense: es uno de los maestros pioneros en enseñar karate fuera de Japón.",
      foto: "historia-miyagi-hawaii", alt: "Chōjun Miyagi en Hawái junto a un grupo de personas (1934 o 1935)"
    },
    {
      anio: "25/10/1936",
      titulo: "La reunión de los maestros",
      texto: "En Naha, maestros como Chōjun Miyagi, Chōtoku Kyan y Chōki Motobu se reúnen y acuerdan escribir karate como 空手, «mano vacía». Esa fecha es hoy el Día del Karate."
    },
    {
      anio: "1953",
      titulo: "El legado de Miyagi",
      texto: "Muere Chōjun Miyagi. Sus alumnos, entre ellos Seikō Higa, Meitoku Yagi, Eiichi Miyazato, Seikichi Toguchi y Gōgen Yamaguchi, llevan el Goju-Ryu a todo el mundo.",
      foto: "historia-seiko-higa", alt: "Seikō Higa, alumno de Chōjun Miyagi"
    },
    { etapa: "Nuestra escuela: Córdoba" },
    {
      anio: "25/10/1966",
      titulo: "Fundación de Shin-Do Kan Nippon",
      texto: "El maestro Ángel Corzo Vega funda la escuela en Córdoba, exactamente 30 años después de la reunión de Naha.",
      foto: "historia-corzo-vega", alt: "El maestro Ángel Corzo Vega con su karategi"
    },
    {
      anio: "Pionero",
      titulo: "El karate competitivo en Córdoba",
      texto: "Corzo Vega fue pionero del karate deportivo en la provincia: impulsó los torneos de karate y fundó la federación, formando a generaciones de karatecas e instructores.",
      foto: "archivo-kumite", alt: "Foto de archivo: práctica de kumite"
    },
    {
      anio: "1992",
      titulo: "Tapa de Mundo Marcial",
      texto: "La revista Mundo Marcial dedica su tapa de noviembre al maestro Ángel Corzo Vega: «El karate en Córdoba».",
      foto: "historia-mundo-marcial-1992", alt: "Tapa de la revista Mundo Marcial de noviembre de 1992 con el maestro Ángel Corzo Vega"
    },
    {
      anio: "2005",
      titulo: "El Día del Karate",
      texto: "Okinawa proclama el 25 de octubre como Día del Karate. Desde entonces, el aniversario de nuestra escuela coincide con esta celebración."
    },
    {
      anio: "2020",
      titulo: "Hasta siempre, maestro",
      texto: "El 9 de junio fallece el sensei Ángel Corzo Vega. Su enseñanza sigue viva en cada clase de la escuela."
    },
    {
      anio: "2022",
      titulo: "Torneo «Maestro Corzo Vega»",
      texto: "La escuela organiza un torneo en homenaje a su fundador."
    },
    {
      anio: "Hoy",
      titulo: "Seis sedes en Córdoba",
      texto: "Shin-Do Kan Nippon enseña Goju-Ryu a niños, cadetes y adultos en seis sedes de la ciudad y alrededores, como escuela integrante de ICFKP, bajo la dirección del Sensei Miguel Ángel Corzo, cinturón rojo y blanco, 6.º Dan.",
      foto: "grupo-sociedad-belgrano", alt: "Grupo de la escuela en Sociedad Belgrano"
    }
  ],
  creditos: "Fotos históricas de Okinawa: Wikimedia Commons, dominio público / CC0. Miyagi en Hawái: restauración de Andreas Quast, licencia CC BY-SA 4.0."
};

/* Videos: assets/videos/<nombre>.mp4 + <nombre>.jpg (portada). */
window.VIDEOS = [
  { video: "kata-1", titulo: "Kata con bo" },
  { video: "kata-2", titulo: "Kata" },
  { video: "kata-3", titulo: "Kata con bo" }
];
