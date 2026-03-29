// server.js
const express = require("express");
const cors = require("cors");

const app = express(); // must be first

app.use(cors());
app.use(express.json());

// Load materiel router
console.log("Loading materiel router...");
const materielRouter = require("./routes/materiel");
console.log("Materiel router loaded!");

// Mount router
//app.use("/api/materiel", materielRouter);
app.use("/api/auth", require("./routes/auth")); 

app.use("/api/pannes", require("./routes/pannes")); 

app.use("/api/materiel", require("./routes/materiel")); 

app.use("/api/interventions", require("./routes/interventions")); 

app.use("/api/stats", require("./routes/stats")); 

app.listen(5000, () => {
  console.log("Server running on port 5000");
});