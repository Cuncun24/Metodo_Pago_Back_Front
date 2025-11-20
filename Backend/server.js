
const express = require("express");
const app = express();
const pagoRoute = require("./routes/pagoRoute");
const cors = require("cors");

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE"],
    allowedHeaders: ["Content-Type"],
}));
app.use("/api", pagoRoute);

app.listen(3000, () => {
    console.log("Servidor corriendo ");
});