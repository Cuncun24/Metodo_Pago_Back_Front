
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const pagosService = {
    async getPago() {
        return await prisma.modoPago.findMany();
    },
    async crearPago(datosPago) {
        return await prisma.modoPago.create({
            data: datosPago,
        });
    },
    async eliminarPago(id){
        return await prisma.modoPago.delete({where: {num_pago:Number(id)}})
    }
    
};

module.exports = pagosService;