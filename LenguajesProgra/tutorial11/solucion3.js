"use strict";
const formulario = document.getElementById("formulario");
const campoBase = document.getElementById("base");
const campoAltura = document.getElementById("altura");
const campoLargo = document.getElementById("largo");
const resultado = document.getElementById("resultado");
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const textoBase = campoBase.value.trim();
    const textoAltura = campoAltura.value.trim();
    const textoLargo = campoLargo.value.trim();
    if (textoBase === "" || textoAltura === "" || textoLargo === "") {
        resultado.textContent = "Error: debe ingresar los tres valores.";
        return;
    }
    const base = Number(textoBase);
    const altura = Number(textoAltura);
    const largo = Number(textoLargo);
    if (!Number.isFinite(base) || !Number.isFinite(altura) || !Number.isFinite(largo)) {
        resultado.textContent = "Error: todos los valores deben ser numéricos.";
        return;
    }
    if (base <= 0 || altura <= 0 || largo <= 0) {
        resultado.textContent = "Error: todos los valores deben ser positivos.";
        return;
    }
    const volumen = base * altura * largo;
    resultado.textContent = `El volumen del paralelepípedo es: ${volumen}`;
});
