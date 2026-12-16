function calcularArea(ancho: number, alto: number): number {
    return ancho * alto;}

function calcularVolumen(ancho: number, alto: number, largo: number): number {
    return ancho * alto * largo;}

let ancho: number = 5;
let alto: number = 3;
let largo: number = 4;

let area: number = calcularArea(ancho, alto);
let volumen: number = calcularVolumen(ancho, alto, largo);

console.log(`El área del rectángulo es: ${area}`);
console.log(`El volumen del paralelepípedo es: ${volumen}`);
