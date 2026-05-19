  
  
    const japon =[

{

  nombre: "Tokio",
  descripcion: "La vibrante capital de Japón, mezcla de rascacielos y tradición.",
  imagen: "tokio.jpg",
  caracteristicas: ["población: 14.040.000", "P.I.B: €950.000 millones", "superficie: 2.194 km²"]

 },



{

  nombre: "Kioto",
  descripcion: "El corazón cultural del país, famoso por sus miles de templos clásicos.",
  imagen: "kioto.jpg",
  caracteristicas: ["patrimonio: 17 monumentos UNESCO", "famoso por: templos y geishas", "superficie: 827,8 km²"]

 },

 {

  nombre: "Nara",
  descripcion: "Antigua capital conocida por sus ciervos libres y el Gran Buda.",
  imagen: "nara.jpg",
  caracteristicas: ["ciervos libres: más de 1.200", "monumento: Templo Todai-ji", "año fundación: 710 d.C."]

 },

{

  nombre: "Nikko",
  descripcion: "Ciudad montañosa con un santuario espectacular rodeado de naturaleza.",
  imagen: "nikko.jpg",
  caracteristicas: ["santuario principal: Toshogu", "entorno: Parque Nacional", "famoso por: cascadas Kegon"]

 },



{

  nombre: "Osaka",
  descripcion: "Ciudad portuaria famosa por su gastronomía callejera y vida nocturna.",
  imagen: "osaka.jpg",
  caracteristicas: ["población: 2.690.000", "comida típica: Takoyaki", "atractivo: Castillo de Osaka"]

 },



 {

  nombre: "Takayama",
  descripcion: "Pueblo histórico en los alpes japoneses con casas de madera del periodo Edo.",
  imagen: "takayama.jpg",
  caracteristicas: ["evento: Takayama Matsuri", "arquitectura: periodo Edo", "famoso por: carne de Hida"]

 },



{

  nombre: "Yokohama",
  descripcion: "La segunda ciudad más grande de Japón, con un puerto moderno espectacular.",
  imagen: "yokohama.jpg",
  caracteristicas: ["población: 3.770.000", "barrio famoso: Chinatown más grande", "distrito: Minato Mirai"]

 },

 {

  nombre: "Sapporo",
  descripcion: "Capital de la isla de Hokkaido, famosa por su festival de nieve.",
  imagen: "sapporo.jpg",
  caracteristicas: ["evento principal: Festival de la nieve", "clima: inviernos de mucha nieve", "famoso por: ramen de miso"]

 },

{

  nombre: "shinjuku",
  descripcion: "Una de las ciudades mas modernas de ocio de Japón.",
  imagen: "shinjuku.jpg",
  caracteristicas: ["estación ferroviaria: la más concurrida", "atractivo: rascacielos y neones", "barrio: Kabukicho"]

 },



{

  nombre: "Akihabara",
  descripcion: "La ciudad de la electronica , del anime y el manga",
  imagen: "akihabaraa.jpg",
  caracteristicas: ["cultura: epicentro Otaku mundial", "tiendas: videojuegos retro", "atractivo: Maid Cafés"]

 },


 
]



   //Mapeando el nombre y la descripción

     const NOMBRE = document.getElementById("nombre");
    
       const IMAGEN = document.getElementById("imagen");
       const CARACTERISTICAS = document.getElementById("descripcion")


     // Variables de control del carrusel
      let indexActual = 0;
      let temporizador = null;

// Función para actualizar los datos en la pantalla
  function mostrarCiudad() {
  const ciudad = japon[indexActual];
  
  NOMBRE.textContent = ciudad.nombre;
  IMAGEN.src = `imagenes/${ciudad.imagen}`;
  IMAGEN.alt = `Paisaje de ${ciudad.nombre}`;
  
  // Maquetamos la descripción y la lista dentro del mismo contenedor común
  let contenidoHTML = `<p>${ciudad.descripcion}</p><ul class="list-none list-inside mt-2">`;
  
  ciudad.caracteristicas.forEach(info => {
    contenidoHTML += `<li>${info}</li>`;
  });
  
  contenidoHTML += `</ul>`;
  
  // Renderizamos el bloque completo de textos e información en la pantalla
  CARACTERISTICAS.innerHTML = contenidoHTML;
}

// --- FUNCIONES DE NAVEGACIÓN ---

function avanzar() {
  indexActual++;
  if (indexActual >= japon.length) {
    indexActual = 0;
  }
  mostrarCiudad();
}

function retroceder() {
  indexActual--;
  if (indexActual < 0) {
    indexActual = japon.length - 1;
  }
  mostrarCiudad();
}

function irAnicio() {
  indexActual = 0;
  mostrarCiudad();
}

function irAfinal() {
  indexActual = japon.length - 1;
  mostrarCiudad();
}

// --- LÓGICA DEL TEMPORIZADOR AUTOMÁTICO ---

  function iniciarAuto() {
  // Si el temporizador está apagado (null), lo encendemos
  if (temporizador === null) {
    temporizador = setInterval(avanzar, 3000); 
  } 
  // Pero si ya estaba encendido, significa que el usuario ha vuelto a hacer clic para PARARLO
  else {
    pausarAuto(); 
  }
}

function pausarAuto() {
  if (temporizador !== null) {
    clearInterval(temporizador);
    temporizador = null; // Lo volvemos a dejar en null para que pueda volver a arrancar
  }
}





// Inicialización del carrusel
mostrarCiudad();