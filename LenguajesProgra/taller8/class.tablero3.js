class Tablero {
    constructor(ancho, alto) {
        if (Tablero.instance) return Tablero.instance;
        Tablero.instance = this;

        this.errores = 0;
        this.ancho = ancho;
        this.alto = alto;
        this.mis_celdas = [];
        this.modoAccion = "despeja";
        
        // Relación con CeldaErrores ("error 1" según el UML)
        this.error = null;

        for (let i = 0; i < ancho; i++) {
            this.mis_celdas[i] = [];
            for (let j = 0; j < alto; j++) {
                this.mis_celdas[i][j] = new Celda(i, j, this);
            }
        }
    }

    despliega(target_div_id) {
        let contenedor = document.getElementById(target_div_id);
        contenedor.innerHTML = "";
        let tabla = document.createElement("table");

        for (let i = 0; i < this.ancho; i++) {
            let fila = document.createElement("tr");
            for (let j = 0; j < this.alto; j++) {
                let celdaUI = document.createElement("td");
                let objCelda = this.mis_celdas[i][j];
                celdaUI.id = objCelda.idCelda;
                
                celdaUI.onclick = function() {
                    objCelda.recibeClick();
                };

                fila.appendChild(celdaUI);
            }
            tabla.appendChild(fila);
        }
        contenedor.appendChild(tabla);
    }

    creaMinasAlAzar(cantidad) {
        let minasColocadas = 0;
        while (minasColocadas < cantidad) {
            let r = Math.floor(Math.random() * this.ancho);
            let c = Math.floor(Math.random() * this.alto);
            if (!this.mis_celdas[r][c].es_mina()) {
                this.mis_celdas[r][c].fija_mina();
                minasColocadas++;
            }
        }
    }

    creaNumerosVecinos() {
        for (let i = 0; i < this.ancho; i++) {
            for (let j = 0; j < this.alto; j++) {
                if (!this.mis_celdas[i][j].es_mina()) {
                    let cant = this.mis_celdas[i][j].cuenta_minas_vecinas();
                    this.mis_celdas[i][j].fija_numero(cant);
                }
            }
        }
    }

    errores_acumulados() {
        return this.error ? this.error.total() : 0;
    }
}