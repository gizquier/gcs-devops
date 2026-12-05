# Catálogo de Elementos de Configuración — Unidad 2 (S06-T01)

**Repositorio:** `inventario-devops` | **Responsable:** Galo Izquierdo

| ID Lógico | Conjunto Controlado | Ubicación / Archivos Concretos | Ref. / Versión | Estado |
| :--- | :--- | :--- | :--- | :--- |
| `EC-REQ` | Requisitos y Alcance | `docs/requisitos.md`, `docs/alcance.md`, `docs/criterios.md` | `v1.1.0-LB03` | Aprobado |
| `EC-DIS` | Diseño Modular y Contrato | `docs/diseno.md` | `v1.1.0-LB03` | Aprobado |
| `EC-SRC` | Código Fuente y Web | `src/server.js`, `src/app.js`, `src/producto.js`, `src/errores.js`, `src/public/*` | `v1.1.0-LB03` | Aprobado |
| `EC-DEP` | Dependencias y Bloqueo | `package.json`, `package-lock.json`, `eslint.config.js` | Lockfile v3 | Aprobado |
| `EC-TEST` | Pruebas Automatizadas | `test/*.test.js` | 66 tests PASS | Aprobado |
| `EC-MAN` | Manuales por Audiencia | `docs/manual-operacion.md`, `docs/guia-usuario.md` | `v1.1.0 / S05` | Revisado |
| `EC-CI` | Automatización CI/CD | `.github/workflows/ci.yml`, `.github/workflows/promover.yml`, `scripts/*` | Workflows v1 | Revisado |
| `EC-ENT` | Artefactos de Entrega | `Dockerfile`, `docs/MANIFIESTO_LB01.sha256` | `v1.1.0-LB03` | Revisado |
| `EC-CFG` | Configuración Ejemplo | `.env.example`, `.gitignore` (sin secretos) | Plantilla v1 | Aprobado |
| `EC-CHG` | Registros de Cambio | `docs/CHG-001.md`, `docs/EXPEDIENTE_MANTENIMIENTO.md` | `SM-01` | Borrador |
