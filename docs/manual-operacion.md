# Manual de Instalación y Operación — Inventario de Equipos Tecnológicos (Avance 03)

**Audiencia:** Administrador / Operador técnico de la VM Ubuntu 24.04 LTS.  
**Carpeta controlada:** `~/gcs-lab/inventario-devops`

## 1. Requisitos, Herramientas y Puertos del Laboratorio
- **Sistema Operativo:** Ubuntu 24.04 LTS x64 (usuario no privilegiado; sin uso de `root` para `npm`).
- **Herramientas:** Node.js `v24.22.2`, npm `11.19.1`, Git, `curl`, utilidades de red (`ss` / `lsof`) y GitHub Actions Self-Hosted Runner.
- **Puertos del Laboratorio:**
  - **Puerto por defecto (desarrollo local):** `3000` (`http://127.0.0.1:3000`).
  - **Entorno Staging (`PORT=3001`):** `http://127.0.0.1:3001`.
  - **Entorno Producción (`PORT=3002`):** `http://127.0.0.1:3002`.
- **Runner CI/CD:** Servicio `systemd` `actions.runner.<repo>.<host>.service` activo (`active (running)`) para ejecutar los workflows de integración y entrega.
- **Advertencia de Memoria:** El inventario reside únicamente en memoria RAM. Reiniciar el proceso Node.js o desplegar una nueva revisión/SHA borra todos los registros existentes.

## 2. Instalación y Puertas de Calidad
```bash
cd ~/gcs-lab/inventario-devops
npm ci
npm run lint
npm run test:coverage

## 3. Operación de Staging (3001) y Producción (3002)

REV_SHA=$(git rev-parse --short HEAD)
mkdir -p ~/gcs-lab/runtime

# Iniciar Staging en puerto 3001
HOST=127.0.0.1 PORT=3001 BUILD_SHA=$REV_SHA nohup node src/server.js > ~/gcs-lab/runtime/staging.log 2>&1 &
echo $! > ~/gcs-lab/runtime/staging.pid

# Iniciar Producción en puerto 3002
HOST=127.0.0.1 PORT=3002 BUILD_SHA=$REV_SHA nohup node src/server.js > ~/gcs-lab/runtime/prod.log 2>&1 &
echo $! > ~/gcs-lab/runtime/prod.pid

# Verificar salud e identidad de revisión (SHA)
curl -s [http://127.0.0.1:3001/health](http://127.0.0.1:3001/health)
curl -s [http://127.0.0.1:3002/health](http://127.0.0.1:3002/health)

## 4. Diagnóstico de Puerto Ocupado, Actualización y Retiro Limpio
# Comprobar procesos escuchando en 3000, 3001 y 3002
ss -tulpn | grep -E ':3000|:3001|:3002'

# Detener y retirar entornos de demostración
kill $(cat ~/gcs-lab/runtime/staging.pid ~/gcs-lab/runtime/prod.pid) 2>/dev/null
rm -f ~/gcs-lab/runtime/staging.pid ~/gcs-lab/runtime/prod.pid
