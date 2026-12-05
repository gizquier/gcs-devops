Guía de Uso — Inventario de Equipos Tecnológicos

Audiencia: Operador de Bodega / Usuario Final (interfaz web, sin acceso a consola).

Condiciones de uso: No requiere usuario ni contraseña (sin login). Los datos se mantienen en memoria temporal mientras el servicio esté activo.
1. Abrir la Interfaz Web

    Abra el navegador web e ingrese a la dirección del entorno aceptado:

        Staging: http://127.0.0.1:3001

        Producción: http://127.0.0.1:3002

    Verifique en pantalla el indicador de revisión activa y las secciones Registrar equipo, Filtro de stock bajo y Listado de inventario.

2. Registrar un Equipo y Comprobar el Listado

    En Registrar equipo, escriba Router en Nombre y 2 en Stock, luego pulse Guardar producto.

    Confirme que el mensaje de éxito aparece y que Router figura en la tabla con ID 1 y Stock 2.

    (Opcional) Registre Switch con Stock 8 y verifique que ambos equipos aparecen en el listado.

3. Filtrar por Stock Bajo

    En Filtro de stock bajo, escriba 3 en el campo numérico de umbral y pulse Filtrar.

    Compruebe que solo se muestran los equipos con stock menor o igual a 3 (Router con stock 2).

4. Recuperación ante un Error de Captura

    Si intenta guardar un producto con el nombre vacío o con un stock negativo (por ejemplo -5), el sistema mostrará una alerta clara de validación sin eliminar los equipos ya registrados.

    Corrija los valores (por ejemplo Cable UTP, stock 4) y vuelva a pulsar Guardar producto para completar el registro.
