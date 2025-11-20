
const express = require("express");
const router = express.Router();
const pagoController = require("../controllers/pagoController");

router.get("/pago", pagoController.getPago);
router.post("/pago", pagoController.crearPago);
router.delete("/pago/:id", pagoController.eliminarPago);

module.exports = router;