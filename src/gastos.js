function sumarGastos(gastos) {
    return gastos.reduce((total, gasto) => total + gasto, 0);
}

module.exports = { sumarGastos };