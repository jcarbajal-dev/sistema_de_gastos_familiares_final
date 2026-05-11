const { sumarGastos } = require('../gastos');

test('Debe sumar correctamente los gastos', () => {
    expect(sumarGastos([10, 20, 30])).toBe(60);
});