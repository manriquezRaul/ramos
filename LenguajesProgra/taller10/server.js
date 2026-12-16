import express from "express";

const app = express();
const PUERTO = 3158	;

app.set("view engine", "ejs");
app.set("views", "./vistas");
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.render("p1", { equipos: null, error: null });});
app.post("/", (req, res) => {
  const texto = req.body.jsonTexto || "";

  try {
    const objeto = JSON.parse(texto);
    if (!Array.isArray(objeto.equipos)) {
      return res.render("p1", {
        equipos: null,
        error: "El JSON debe incluir un campo llamado 'equipos'." });
    }
    res.render("p1", { equipos: objeto.equipos, error: null });
  } catch (error) {
    res.render("p1", {
      equipos: null,
      error: "El contenido no es un JSON válido."
    });
  }
});

app.listen(PUERTO, () => {
  console.log(`Servidor P1 escuchando en el puerto ${PUERTO}`);
});
