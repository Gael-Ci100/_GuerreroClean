# GuerreroClean V8.3.2

Actualización incremental basada en V8.2.2. Mantiene almacenamiento local y compatibilidad con los datos existentes.

## Cambios V8.3.2
- Selector de artículos ordenado alfabéticamente; “Otro artículo” aparece siempre al inicio.
- Mejor legibilidad y área de selección del selector.
- Al elegir “Otro artículo” se puede seleccionar Kg, Pieza, Par, Juego, Docena o una unidad personalizada.
- El cálculo por Kg conserva redondeo a peso entero; otras unidades calculan cantidad por precio.
- Catálogo de administración ordenado alfabéticamente y con prevención de nombres duplicados.
- Administración de referencias desde el menú: permite eliminar una referencia de las sugerencias o restaurarla. Los tickets históricos no se modifican.
- Al editar un ticket, WhatsApp y Guardar imagen guardan primero los cambios pendientes; Guardar actualiza el registro sin compartir ni descargar.
- Compartir y descargar desde la consulta de solo lectura utilizan el ticket guardado seleccionado, sin pedir artículos ni modificar el historial.
- Ajuste de tamaño, alineación y estilo minimalista de los tres botones de acción.
- Caché del Service Worker actualizada a V8.3.2.

## Conservación de datos
- No se borra el historial ni se recalculan tickets anteriores.
- Los artículos incluidos en tickets conservan el nombre, unidad, cantidad, precio e importe guardados.
- El borrado de una referencia afecta solamente las sugerencias; no elimina referencias de tickets históricos.
- Los datos permanecen en el almacenamiento local del dispositivo. Se recomienda crear una copia de seguridad antes de actualizar.

## Validaciones realizadas
- `node --check app.js`
- Validación JSON de `manifest.json`
- Revisión de integridad del ZIP

No se ejecutó una prueba real de interfaz en Android/Chrome en este entorno. Se recomienda probar creación, edición, guardado automático, compartir, descarga y referencias en el dispositivo antes de publicar.


V8.3.2: se incorpora un selector visual de artículos con búsqueda, se elimina la confirmación al navegar directamente a Nuevo ticket y se simplifican los iconos de las tres acciones del ticket.
