# Especificación y Delimitación del Sistema — Inventario Demo (Incremento 1)

## 1. Límites y Actores
- Actores externos: Operador de Bodega (usuario humano) y Cliente HTTP (curl, Postman, Supertest). No son módulos internos de la API.
- Límite del software: API HTTP local en Node.js/Express (127.0.0.1:3000) y almacenamiento temporal en memoria RAM.

## 2. Entradas, Salidas y Supuestos
- Entradas: POST /productos (JSON <= 16 KiB con nombre 1..100 chars y stock entero 0..2147483647), GET /productos, GET /health.
- Salidas: HTTP 201 (producto creado con id), HTTP 200 (listado o salud), HTTP 400/404/413/415 estructurados.
- Supuesto 1: Ejecución local en Linux Ubuntu 24.04 / contenedor aislado sin exposición directa a Internet.
- Supuesto 2: Almacenamiento volátil en RAM por instancia; los datos se pierden al reiniciar el proceso.

## 3. Alcance (Incluido / Excluido / Pendiente)
- Incluido: Alta y consulta de productos en memoria, endpoint /health, validación estricta de entradas.
- Excluido: Módulo de ventas y cobros, autenticación/cuentas, reportes e interfaz gráfica web.
- Decisión pendiente: Persistencia en base de datos relacional y consulta de stock bajo.
