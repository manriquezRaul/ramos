class CeldaErrores {
    constructor(idDiv) {
        this.idDiv = idDiv;
        this.num_actual = 0;
    }

    sumaError() {
        this.num_actual++;
        let el = document.getElementById(this.idDiv);
        if (el) {
            el.innerText = this.num_actual;
        }
    }

    total() {
        return this.num_actual;
    }
}