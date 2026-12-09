/* =========================================================================
   DATOS DE LA ESCUELA — editar SOLO este archivo para actualizar el sitio.
   ========================================================================= */

/* Contacto: completar y el sitio activa los botones automáticamente.
   whatsapp: solo números con código de país, sin "+" ni espacios.
             Ej. Córdoba: 5493511234567                                    */
window.CONTACTO = {
  whatsapp: "",
  instagram: "",   // usuario sin "@", ej: "shindokan.cba"
  facebook: "",    // URL completa
  email: ""
};

/* Días: 1=lunes … 5=viernes.
   precisa: true  -> la coordenada corresponde al lugar exacto.
   precisa: false -> coordenada del barrio/localidad (revisar y ajustar).   */
window.SEDES = [
  {
    id: "sociedad-belgrano",
    nombre: "Sociedad Belgrano",
    direccion: "Alem 1702",
    zona: "Córdoba Capital",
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

/* Videos: assets/videos/<nombre>.mp4 + <nombre>.jpg (portada). */
window.VIDEOS = [
  { video: "kata-1", titulo: "Kata con bo" },
  { video: "kata-2", titulo: "Kata" },
  { video: "kata-3", titulo: "Kata con bo" }
];
