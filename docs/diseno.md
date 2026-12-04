# Diseño Inicial - Sistema de Bodega (DIS-BODEGA v1.1.0)
1. Arquitectura: Módulo de dominio desacoplado en src/app.js (CommonJS).
2. Modelo de datos: Producto { nombre: string (trim, 1..100 chars), stock: integer (0..2147483647) }.
3. Almacenamiento: En memoria temporal.
4. Validación: Rechazo estricto de cadenas numéricas ('10'), decimales y valores fuera de rango.
