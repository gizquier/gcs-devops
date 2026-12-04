function stockValido(valor) {
  return typeof valor === 'number' && Number.isInteger(valor) && valor >= 0 && valor <= 2147483647;
}

function validarProducto(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    const err = new Error('El cuerpo debe ser un objeto JSON');
    err.codigo = 'VALIDACION';
    err.status = 400;
    throw err;
  }

  if (typeof payload.nombre !== 'string') {
    const err = new Error('El nombre debe ser una cadena de texto');
    err.codigo = 'VALIDACION';
    err.status = 400;
    throw err;
  }

  const nombreLimpio = payload.nombre.trim();
  const longitudUnicode = [...nombreLimpio].length;
  if (longitudUnicode < 1 || longitudUnicode > 100) {
    const err = new Error('El nombre debe tener entre 1 y 100 caracteres Unicode');
    err.codigo = 'VALIDACION';
    err.status = 400;
    throw err;
  }

  if (!stockValido(payload.stock)) {
    const err = new Error('El stock debe ser un entero entre 0 y 2147483647');
    err.codigo = 'VALIDACION';
    err.status = 400;
    throw err;
  }

  return { nombre: nombreLimpio, stock: payload.stock };
}

module.exports = { stockValido, validarProducto };
