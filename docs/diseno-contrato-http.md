# Diseño de Responsabilidades y Contrato HTTP (S03-T01)

## 1. Separación de Módulos
- `src/producto.js`: Validación de dominio (`nombre` 1..100 Unicode tras `trim()`, `stock` entero `0..2147483647`).
- `src/app.js`: Fábrica `createApp()` con memoria aislada (`productos = []`, `siguienteId = 1`) y rutas `/health`, `/productos`.
- `src/errores.js`: Formato `{ error: { codigo, mensaje } }` diferenciando `JSON_INVALIDO` de `VALIDACION`.
- `src/server.js`: Lectura de `HOST` y `PORT` y arranque con `app.listen()`.

## 2. Contrato HTTP
- `POST /productos`: Entrada JSON (`<= 16 KiB`), salida `201 Created` `{ id, nombre, stock }` o `400 Bad Request` sin mutar estado.
- `GET /productos`: Salida `200 OK` con arreglo JSON en orden de creación (`[]` si está vacío).
