import * as readline from 'node:readline';

function preguntar(entrada: readline.Interface, mensaje: string): Promise<string> {
    return new Promise((resolve) => {
        entrada.question(mensaje, resolve);
    });
}

async function main() {
    const entrada = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    let personas: [string, number, string][] = [];

    console.log("INGRESO DE PERSONAS");
    console.log("Nombre vacío para terminar.\n");

    try {
        while (true) {
            let nombre = await preguntar(entrada, "Nombre: ");
            if (nombre.trim() === "") break;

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
    } finally {
        entrada.close();
    }
}

main();
