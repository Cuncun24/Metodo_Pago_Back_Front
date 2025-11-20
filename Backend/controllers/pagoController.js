
const pagosService = require("../services/pagosService");

const pagoController = {
    async getPago(req, res) {
        const pagos = await pagosService.getPago();
        res.json(pagos);
    },
    async crearPago(req, res) {
        const pago = req.body;
        const creado = await pagosService.crearPago(pago);
        res.json({mensaje: "Pago creado", pago: creado});
    },
    async eliminarPago(req, res) {
        await pagosService.eliminarPago(req.params.id);
        res.json({mensaje: "Pago eliminado"});
    },
};

module.exports = pagoController;