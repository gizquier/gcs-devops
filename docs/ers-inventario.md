# Especificación de Requisitos del Software (ERS v1.0) — Inventario

## Requisitos Funcionales
- **RF-01 (Crear producto):** POST /productos con JSON (<= 16 KiB). `nombre` string de 1 a 100 puntos de código Unicode tras `trim()`; `stock` entero en `0..2147483647` sin coerción de cadenas. Retorna HTTP 201 con `{ id, nombre, stock }` o HTTP 400 sin alterar estado ni consumir `id`.
- **RF-02 (Listar productos):** GET /productos retorna HTTP 200 con arreglo JSON en orden de creación (`[]` si está vacío), sin efectos colaterales.

## Atributos de Calidad y Restricciones
- **RNF-01 (Rendimiento — PENDIENTE):** La expresión «consultar rápido el inventario» queda pendiente de negociación de percentiles (p95/p99), carga y volumen antes de fijar un umbral.
- **Restricciones:** Almacenamiento temporal en RAM por instancia y formato `application/json`.
