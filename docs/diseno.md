# Diseño Inicial - Sistema de Bodega (DIS-BODEGA v1.0.0)
1. Arquitectura: Módulo de dominio desacoplado en src/app.js (CommonJS).
2. Modelo de datos: Producto { nombre: string (trim, 1..100 chars), stock: integer >= 0 }.
3. Almacenamiento: En memoria temporal para v1.0.0 (persistencia planificada para LB-02).
4. Validación: Rechazo con excepción ante nombre vacío o stock negativo/no entero.
