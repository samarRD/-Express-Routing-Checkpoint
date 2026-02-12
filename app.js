const express = require("express");
const app = express();

// moteur de template
app.set("view engine", "ejs");

// fichiers statiques
app.use(express.static("public"));

// Middleware personnalisé (heures de travail)
const workingHours = (req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // 0 = dimanche, 6 = samedi
  const hour = date.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send("<h1>⛔ Site disponible du lundi au vendredi, de 9h à 17h</h1>");
  }
};

app.use(workingHours);

// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Lancement serveur
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
