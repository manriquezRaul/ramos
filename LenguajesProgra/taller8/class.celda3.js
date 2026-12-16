class Celda {
    constructor(fila, col, padreTablero) {
        this.contenido = "";
        this.idCelda = `celda_${fila}_${col}`;
        this.oculta = true;
        this.fila = fila;
        this.col = col;
        this.padre = padreTablero;
    }

    fija_bandera() {
        if (this.oculta) {
            this.contenido = "🚩";
            let elem = document.getElementById(this.idCelda);
            if (elem) {
                elem.innerHTML = "🚩";
                elem.style.backgroundColor = "#fff";
            }
        }
    }

    muestra_en_tablero() {
        this.oculta = false;
        let elem = document.getElementById(this.idCelda);
        if (!elem) return;
        elem.style.backgroundColor = "#fff";
        if (this.es_mina()) {
            elem.innerHTML = "💣";
        } else if (this.es_numero()) {
            elem.innerHTML = this.contenido;
            if (this.contenido === 1) elem.style.color = "blue";
            else if (this.contenido === 2) elem.style.color = "green";
            else elem.style.color = "red";
        } else {
            elem.innerHTML = "";
        }
    }

    oculta_en_tablero() {
        this.oculta = true;
        let elem = document.getElementById(this.idCelda);
        if (!elem) return;
        elem.style.backgroundColor = "#ccc";
        elem.innerHTML = "";
    }

    recibeClick() {
        if (!this.oculta) return;

        if (this.padre.modoAccion === "bandera") {
            this.fija_bandera();
        } else {
            if (this.es_mina()) {
                this.muestra_en_tablero();
                if (this.padre.error) {
                    this.padre.error.sumaError();
                }
            } else {
                this.muestra_en_tablero();
            }
        }
    }

    fija_numero(num) {
        this.contenido = num;
    }

    fija_mina() {
        this.contenido = "M";
        return true;
    }

    cuenta_minas_vecinas() {
        if (this.es_mina()) return 0;
        let vecinas = 0;
        for (let di = -1; di <= 1; di++) {
            for (let dj = -1; dj <= 1; dj++) {
                if (di === 0 && dj === 0) continue;
                let ni = this.fila + di;
                let nj = this.col + dj;
                if (ni >= 0 && ni < this.padre.ancho && nj >= 0 && nj < this.padre.alto) {
                    if (this.padre.mis_celdas[ni][nj].es_mina()) {
                        vecinas++;
                    }
                }
            }
        }
        return vecinas;
    }

    es_mina() { return this.contenido === "M"; }
    es_numero() { return typeof this.contenido === "number" && this.contenido > 0; }
    esta_vacia() { return this.contenido === 0 || this.contenido === ""; }
    es_celda() { return true; }
}