"use strict";
function calcularArea(ancho, alto) {
    return ancho * alto;
}
function calcularVolumen(ancho, alto, largo) {
    return ancho * alto * largo;
}
let ancho = 5;
let alto = 3;
let largo = 4;
let area = calcularArea(ancho, alto);
let volumen = calcularVolumen(ancho, alto, largo);
console.log(`El área del rectángulo es: ${area}`);
console.log(`El volumen del paralelepípedo es: ${volumen}`);
