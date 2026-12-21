const posiciones = new Map();

export function guardarScroll(ruta, altura) {
  posiciones.set(ruta, altura);
}

export function leerScroll(ruta) {
  return posiciones.get(ruta) || 0;
}