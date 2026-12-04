function manejadorErrores(err, req, res, _next) {
  if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return res.status(400).json({
      error: { codigo: 'JSON_INVALIDO', mensaje: 'El cuerpo de la solicitud no es JSON válido' }
    });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      error: { codigo: 'PAYLOAD_GRANDE', mensaje: 'El cuerpo excede el límite de 16 KiB' }
    });
  }
  const status = err.status || 500;
  const codigo = err.codigo || 'ERROR_INTERNO';
  const mensaje = err.message || 'Error interno del servidor';
  return res.status(status).json({ error: { codigo, mensaje } });
}

module.exports = { manejadorErrores };
