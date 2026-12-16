import express from "express";
import fs from "fs";

const app = express();
const PUERTO = 3159;
const ARCHIVO_EQUIPOS = "./equipos.json";

app.set("view engine", "ejs");
app.set("views", "./vistas");
app.use(express.urlencoded({ extended: true }));

function leerEquipos() {
  if (!fs.existsSync(ARCHIVO_EQUIPOS)) {
    return { equipos: [] };
  }
  const contenido = fs.readFileSync(ARCHIVO_EQUIPOS, "utf8");
  return JSON.parse(contenido);
}

app.get("/", (req, res) => {
  try {
    const datos = leerEquipos();
    const equipos = Array.isArray(datos.equipos) ? datos.equipos : [];
    res.render("p2", { equipos, error: null });
  } catch (error) {
    res.render("p2", {
      equipos: [],
      error: "Error al leer o interpretar equipos.json."
    });
  }
});

app.listen(PUERTO, () => {
  console.log(`Servidor P2 escuchando en el puerto ${PUERTO}`);
});
