# Serena Design & Branding · Catálogo con consulta armada

Catálogo de servicios de diseño con lista de consulta armada. Proyecto para Kodarvia.

Estudio ficticio de La Serena (Chile) que trabaja branding, sitios web, marketing digital, diseño gráfico e ilustración. La persona arma su lista de servicios, ve un total estimado y envía la consulta completa de una sola vez. El estudio revisa las consultas en una bandeja interna y gestiona su catálogo con un editor de cambios aprobados.

## Cómo abrir la aplicación

1. Descargar `index.html`.
2. Abrirlo con doble clic en un navegador actual (Chrome, Edge, Firefox).
3. Hace falta conexión a internet: React, Tailwind y las tipografías se cargan desde internet. No hay que instalar nada.

## Estado actual

- Hecho: catálogo, «Mi consulta» con formulario y cupos, confirmación con código, WhatsApp, guardado en el navegador, motor de reglas, revisión de cambios del catálogo, fallos de guardado, migración del formato 1 al 2, copia JSON y restablecer, bandeja de registros con correcciones y bajas, roles de demostración y editor de configuración con propuestas.
- Pendiente: pruebas automáticas, especificación de dominio, compilar Tailwind en un archivo propio, publicación con GitHub Pages y README final (recorrido de demostración y conciliación manual de un caso).

## Pantallas

- **Catálogo** (público): 5 áreas, cada servicio con ícono, qué incluye, plazo en días hábiles, precio «desde» y botón «Sumar a mi consulta».
- **Mi consulta** (público): lista con botón para quitar, total estimado, formulario (emprendimiento, sector, mes de inicio con cupo, comentario), confirmación con código y WhatsApp.
- **Bandeja del estudio** (interna, enlace en el pie): consultas confirmadas, buscador, filtros, resumen, detalle, correcciones y bajas.
- **Editor de configuración** (interno, enlace en el pie): servicios, cupos y propuestas de cambio.

## Roles de demostración

En las pantallas internas hay un selector «Estoy actuando como». No hay contraseñas porque no hay servidor; en la versión real cada persona iniciaría sesión.

| Persona | Rol | Puede |
|---|---|---|
| Ana | Editora | Proponer cambios en servicios y cupos. |
| Bruno | Revisor | Aprobar o rechazar propuestas ajenas; corregir y dar de baja consultas. |
| Carla | Auditora | Solo consultar: bandeja, historial, propuestas y exportar. |

- Los permisos los comprueba el **motor**, no solo los botones: una acción sin permiso se rechaza sin cambiar nada aunque se llame directamente a `window.SerenaMotor`.
- **Quien crea una propuesta no puede aprobarla.**

## Motor de reglas

- Todas las acciones pasan por el **motor**, una pieza separada de las pantallas que decide si se aceptan o se rechazan.
- **Todo o nada:** si una acción se rechaza, el estado no cambia en absoluto y se muestra el motivo.
- **Comandos repetidos:** cada acción lleva un identificador. El mismo identificador con los mismos datos produce un solo efecto y devuelve el mismo resultado (un doble clic en «Confirmar» crea una sola consulta). Con datos distintos, se rechaza sin escribir nada. Solo se anotan los comandos aceptados.
- **Revisión desactualizada:** la consulta en curso recuerda la versión del catálogo y los precios vistos; si el catálogo cambia, muestra antes y ahora y no se puede confirmar hasta pulsar «Revisar y aceptar precios actualizados». Cada consulta confirmada tiene un número de revisión: si cambió mientras alguien la editaba (por ejemplo, en otra pestaña), la corrección se rechaza.
- **Precios congelados:** una consulta confirmada guarda sus precios aplicados, sus cantidades (siempre 1) y la versión del catálogo; si después cambian los precios, no se modifica.

## Bandeja de registros

- **Buscador** por código o emprendimiento (sin importar tildes ni mayúsculas) y **filtros** por fecha y estado (confirmada / dada de baja).
- **Resumen** (consultas, total y promedio) calculado sobre la misma lista filtrada que se ve. Si no hay datos muestra «—», nunca 0.
- **Detalle:** servicios con el precio aplicado, versión del catálogo, comentario, valores originales, ajustes e historial.
- **Corregir** (Revisor): se puede cambiar emprendimiento, sector, mes y comentario, con motivo obligatorio y vista previa. Se vuelve a comprobar todo (el mes nuevo debe tener cupo) y se mueve el cupo. **No se reescribe lo anterior:** se añade un ajuste con antes/después, autor, fecha y motivo, y se conservan los valores originales. Servicios y precios no se cambian.
- **Dar de baja** (Revisor): con motivo; la consulta no se borra, conserva su código e historial y libera su cupo.
- Si otra pestaña del mismo navegador cambia los datos, esta se actualiza sola.

## Editor de configuración

- **Propuestas:** la Editora propone editar un servicio (nombre, precio, plazo, qué incluye), desactivarlo o reactivarlo, dar de alta uno nuevo, borrarlo o cambiar la capacidad de un mes. Cada propuesta muestra su vista previa. **Mientras está pendiente no cambia nada.**
- **Aprobación:** el Revisor aprueba o rechaza (con motivo). Al aprobar, el motor vuelve a comprobar la propuesta con los datos actuales; si ya no es válida, no se aplica y sigue pendiente.
- Cada cambio aprobado en servicios crea una **versión nueva del catálogo**.
- **Id estable:** cada servicio tiene un id que no cambia aunque cambie su nombre (los nuevos se generan a partir del nombre, por ejemplo `srv-podcast-de-marca`).
- **Capacidad:** no se puede bajar por debajo de las consultas ya confirmadas para ese mes.
- **Borrar:** solo si el servicio no aparece en ninguna consulta, ni confirmada ni en curso. Si ya se usó, se puede **desactivar**: deja de verse en el catálogo y las consultas lo conservan.

## Dónde se guardan los datos

- Todo se guarda en el **localStorage** del navegador, bajo una clave propia: `serena-design-catalogo`. La aplicación no lee ni borra claves de otras páginas.
- Se guarda: catálogo con su versión, consulta en curso, formulario, consultas confirmadas, cupos, comandos aplicados y propuestas.
- **Primera visita:** se cargan y se guardan al momento los datos de ejemplo (11 servicios en 5 áreas, cupos de los 3 meses siguientes con el primero en «Último cupo» y consulta vacía).
- **Cómo verlo en Chrome:** F12 → pestaña «Application» (Aplicación) → «Local storage» → elegir la página → clave `serena-design-catalogo`.

## Fallos de guardado

- **Primero se guarda, después se muestra:** si el guardado falla, no se aplica nada (no se confirma, no se descuenta cupo) y lo escrito se conserva.
- **Navegador que no permite guardar** (por ejemplo, en modo privado): aviso; se puede armar la consulta, pero no confirmarla.
- **Datos guardados dañados o incoherentes:** se detectan al abrir; aviso, datos de ejemplo en pantalla y **lo guardado no se sobrescribe**. Se puede recuperar restaurando una copia.

## Migración del formato 1 al 2

- El formato 1 guardaba cupos, consultas confirmadas, consulta en curso y formulario. El formato 2 añade catálogo con versión, precios vistos, comandos y propuestas.
- Al encontrar datos del formato 1: se convierten, se **comprueba todo** y, solo si es correcto, se guarda primero una **copia del original** en `serena-design-catalogo:copia-v1` y después el formato nuevo. Se conservan ids y códigos.
- Si la conversión tiene errores o no se puede guardar la copia, **no se toca lo original**.

## Copia de seguridad (pie, zona «Tus datos»)

- **Exportar copia (JSON):** descarga `serena-copia-AAAA-MM-DD.json` con todos los datos.
- **Restaurar copia:** comprueba el archivo completo antes de tocar nada; si hay problemas se rechaza entero con los motivos; si es válido muestra un resumen y pide confirmar o cancelar. Acepta copias del formato 1 y 2.
- **Restablecer datos de ejemplo:** pide confirmación y vuelve a los datos de ejemplo, sin consultas.

## Herramientas de la demo

En el pie, «Herramientas de la demo» → **Simular fallo en el próximo guardado**: la siguiente acción que guarde datos falla a propósito una vez, para comprobar que no se pierde nada.

## Limitaciones de la demo

- **Sin servidor:** los datos se guardan en el navegador de quien usa la página. El estudio no recibe las consultas en su equipo hasta que Kodarvia conecte un backend; mientras tanto, WhatsApp es la forma de que lleguen.
- **Datos por navegador:** cada navegador y ordenador tiene sus propios datos.
- **Roles sin contraseña:** cualquiera puede elegir persona en el selector; es solo para demostrar los permisos.
- **Tailwind desde internet:** versión pensada para prototipos; el navegador muestra un aviso en la consola (F12). Pendiente: preparar los estilos en un archivo propio antes de publicar.

## Decisiones tomadas

- **Sector en lugar de rubro:** el alcance pide «rubro (obligatorio)». En la aplicación se llama **Sector**, término más neutro y formal en español. Es obligatorio y de lista cerrada (Gastronomía, Comercio, Salud y bienestar, Turismo, Servicios profesionales, Educación, Tecnología, Otro).
- **Total «desde»:** los precios son «desde», así que el total se muestra como «desde $X», orientativo.
- **Cada servicio cuenta una sola vez:** su cantidad es siempre 1.
- **Código de consulta:** SDB-001, SDB-002… consecutivo desde el mayor guardado.
- **WhatsApp sin número:** la persona elige a quién enviarlo. Para fijar el número del estudio, rellenar `WHATSAPP_ESTUDIO` en `index.html` (con código de país, sin «+» ni espacios).
- **Datos inventados:** nombre del estudio, servicios, precios en pesos chilenos (CLP, sin decimales), plazos en días hábiles y cupos (capacidad 4; primer mes con 1 libre, segundo con 3, tercero con 4).
- **Nombre del emprendimiento:** mínimo 3 caracteres (alcance) y máximo 60 (añadido para el diseño).
- **Formulario:** solo aparece con al menos un servicio; los errores se muestran al salir del campo o al confirmar, sin borrar lo escrito.
- **Tecnología:** React y Tailwind cargados desde internet dentro de `index.html`; se abre con doble clic.
- **Doble clic en «Confirmar»:** además del motor, los botones de la pantalla de confirmación esperan medio segundo.
- **Sin guardado no se confirma.**
- **Restaurar reemplaza todo:** al restaurar una copia antigua, los códigos posteriores se vuelven a usar.
- **Roles:** Editora, Revisor y Auditora, con las funciones de la tabla de arriba (el briefing solo nombra Revisor y Auditor).
