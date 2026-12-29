// Para agregar una carrera: id, nombre, colores, texto, url y su logo en public/img/logo-<id>.webp. Sin url, la tarjeta muestra «Pronto».
export const completo = (c) => c.nombre;

// El orden de esta lista es el orden en que salen en la web
export const CARRERAS = [
  { id: 'agronomica', nombre: 'Ingeniería Agronómica', fondo: '#143318', acento: '#4ADE80', url: '', texto: 'Suelos, cultivos, sanidad vegetal y sistemas agroecológicos sostenibles para el campo.' },
  { id: 'agricola', nombre: 'Ingeniería Agrícola', fondo: '#2A210D', acento: '#FBBF24', url: '', texto: 'Riego, drenaje, mecanización, poscosecha, biotecnología y procesos agroindustriales.' },
  { id: 'forestal', nombre: 'Ingeniería Forestal', fondo: '#0F2F28', acento: '#2DD4BF', url: '', texto: 'Manejo de bosques, conservación, agroforestería, cuencas y aprovechamiento sostenible.' },
  { id: 'zootecnia', nombre: 'Zootecnia', fondo: '#381E14', acento: '#FB923C', url: '', texto: 'Nutrición, genética, bienestar animal y sistemas pecuarios en las estaciones agrarias.' },
];
