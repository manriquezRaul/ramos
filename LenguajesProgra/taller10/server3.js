import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const PUERTO = 3160;
const ARCHIVO_EQUIPOS = path.join(import.meta.dirname, "equipos.json");

app.set("view engine", "ejs");
app.set("views", path.join(import.meta.dirname, "vistas"));
app.use(express.urlencoded({ extended: true }));

function leerEquipos() {
  if (!fs.existsSync(ARCHIVO_EQUIPOS)) {
    return [];
  }
  const contenido = fs.readFileSync(ARCHIVO_EQUIPOS, "utf8");
  const datos = JSON.parse(contenido);
  return Array.isArray(datos.equipos) ? datos.equipos : [];
}

app.get("/", (req, res) => {
  try {
    const equipos = leerEquipos();
    res.render("p3", { equipos, error: null });
  } catch (error) {
    res.render("p3", {
      equipos: [],
      error: "No se pudo leer o interpretar equipos.json."
    });
  }
});

app.listen(PUERTO, () => {
  console.log(`Servidor P3 escuchando en el puerto ${PUERTO}`);
});
