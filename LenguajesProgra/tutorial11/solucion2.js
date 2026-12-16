"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("node:readline"));
function preguntar(entrada, mensaje) {
    return new Promise((resolve) => {
        entrada.question(mensaje, resolve);
    });
}
async function main() {
    const entrada = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    // Arreglo de tuplas [nombre, edad, direccion]
    let personas = [];
    console.log("INGRESO DE PERSONAS");
    console.log("Nombre vacío para terminar.\n");
    try {
        while (true) {
            let nombre = await preguntar(entrada, "Nombre: ");
            if (nombre.trim() === "")
                break;
            let edadTexto = await preguntar(entrada, "Edad: ");
            let edad = Number(edadTexto);
            if (!Number.isInteger(edad) || edad < 0) {
                console.log("Edad inválida.\n");
                continue;
            }
            let direccion = await preguntar(entrada, "Dirección: ");
            personas.push([nombre, edad, direccion]);
        }
        personas.sort((a, b) => a[1] - b[1]);
        console.log("\nPERSONAS ORDENADAS POR EDAD:");
        for (let persona of personas) {
            console.log(`${persona[0]} - Edad: ${persona[1]} - Dirección: ${persona[2]}`);
        }
    }
    finally {
        entrada.close();
    }
}
main();
