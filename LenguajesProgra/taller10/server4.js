import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const PUERTO = 3161;
const ARCHIVO_EQUIPOS = path.join(import.meta.dirname, "equipos.json");
const MAX_EQUIPOS_DEFECTO = 10;
const MAX_JUGADORES_DEFECTO = 5;

app.set("view engine", "ejs");
app.set("views", path.join(import.meta.dirname, "vistas"));
app.use(express.urlencoded({ extended: true }));

function leerDatos() {
  if (!fs.existsSync(ARCHIVO_EQUIPOS)) {
    return { equipos: [] };
  }
  const contenido = fs.readFileSync(ARCHIVO_EQUIPOS, "utf8");
  const datos = JSON.parse(contenido);
  return {
    ...datos,
    equipos: Array.isArray(datos.equipos) ? datos.equipos : []
  };
}

function guardarDatos(datos) {
  fs.writeFileSync(ARCHIVO_EQUIPOS, JSON.stringify(datos, null, 2), "utf8");
}

function indiceDesdeXopto(valor) {
  const match = /^xopto(\d+)$/i.exec((valor || "").trim());
  if (!match) return -1;
  return parseInt(match[1], 10) - 1;
}

app.get("/", (req, res) => {
  try {
    const datos = leerDatos();
    res.render("p4", {
      equipos: datos.equipos,
      mensaje: null,
      modoInicial: "equipo"
    });
  } catch (err) {
    res.render("p4", {
      equipos: [],
      mensaje: "Error al leer equipos.json: " + err.message,
      modoInicial: "equipo"
    });
  }
});

app.post("/crear-equipo", (req, res) => {
  let datos = { equipos: [] };
  try {
    datos = leerDatos();
    const nombreEquipo = (req.body.nombreEquipo || "").trim();
    const colorCamiseta = (req.body.colorCamiseta || "").trim();
    const limiteEquipos = Number(datos.maxEquipos ?? MAX_EQUIPOS_DEFECTO);

    if (!nombreEquipo) {
      return res.render("p4", {
        equipos: datos.equipos,
        mensaje: "Debe ingresar un nombre para el equipo.",
        modoInicial: "equipo"
      });
    }

    if (datos.equipos.length >= limiteEquipos) {
      return res.render("p4", {
        equipos: datos.equipos,
        mensaje: `No se puede crear el equipo "${nombreEquipo}": se alcanzó la cantidad máxima de equipos (${limiteEquipos}).`,
        modoInicial: "equipo"
      });
    }

    datos.equipos.push({
      nombre: nombreEquipo,
      color: colorCamiseta || "#00aa00",
      jugadores: []
    });

    guardarDatos(datos);

    res.render("p4", {
      equipos: datos.equipos,
      mensaje: `Equipo "${nombreEquipo}" creado correctamente. Puede realizar otro ingreso.`,
      modoInicial: "equipo"
    });
  } catch (err) {
    res.render("p4", {
      equipos: datos.equipos,
      mensaje: "Error al guardar el equipo: " + err.message,
      modoInicial: "equipo"
    });
  }
});

app.post("/crear-jugador", (req, res) => {
  let datos = { equipos: [] };
  try {
    datos = leerDatos();
    const opcionEquipo = (req.body.equipoSeleccionado || "").trim();
    const nombreJugador = (req.body.nombreJugador || "").trim();
    const idx = indiceDesdeXopto(opcionEquipo);

    if (idx < 0 || idx >= datos.equipos.length) {
      return res.render("p4", {
        equipos: datos.equipos,
        mensaje: "El equipo seleccionado no es válido.",
        modoInicial: "jugador"
      });
    }

    if (!nombreJugador) {
      return res.render("p4", {
        equipos: datos.equipos,
        mensaje: "Debe ingresar el nombre del jugador.",
        modoInicial: "jugador"
      });
    }

    const equipo = datos.equipos[idx];
    if (!Array.isArray(equipo.jugadores)) {
      equipo.jugadores = [];
    }

    const limiteJugadores = Number(equipo.maxJugadores ?? datos.maxJugadores ?? MAX_JUGADORES_DEFECTO);

    if (equipo.jugadores.length >= limiteJugadores) {
      return res.render("p4", {
        equipos: datos.equipos,
        mensaje: `No se puede agregar a "${nombreJugador}": el equipo "${equipo.nombre}" ya alcanzó el máximo de jugadores (${limiteJugadores}).`,
        modoInicial: "jugador"
      });
    }

    equipo.jugadores.push({ nombre: nombreJugador });
    guardarDatos(datos);

    res.render("p4", {
      equipos: datos.equipos,
      mensaje: `Jugador "${nombreJugador}" agregado al equipo "${equipo.nombre}". Puede realizar otro ingreso.`,
      modoInicial: "jugador"
    });
  } catch (err) {
    res.render("p4", {
      equipos: datos.equipos,
      mensaje: "Error al guardar el jugador: " + err.message,
      modoInicial: "jugador"
    });
  }
});

app.listen(PUERTO, () => {
  console.log(`Servidor P4 escuchando en el puerto ${PUERTO}`);
});
