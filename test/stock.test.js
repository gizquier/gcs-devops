const { stockValido } = require('../src/producto');

describe('RF-01 · Fronteras y clases de equivalencia de stockValido (src/producto.js)', () => {
  test.each([
    [0, true, 'frontera inferior válida (0)'],
    [1, true, 'entero positivo válido mínimo (1)'],
    [2147483647, true, 'frontera superior entera de 32 bits (2147483647)'],
    [-1, false, 'entero negativo fuera del rango inferior (-1)'],
    [1.5, false, 'número decimal / punto flotante (1.5)'],
    [2147483648, false, 'desbordamiento sobre el máximo entero de 32 bits (2147483648)'],
    ['10', false, 'cadena numérica sin coerción implícita ("10")'],
    [true, false, 'tipo booleano (true)'],
    [null, false, 'valor nulo (null)']
  ])('stockValido(%p) => %s (%s)', (entrada, esperado) => {
    expect(stockValido(entrada)).toBe(esperado);
  });
});
