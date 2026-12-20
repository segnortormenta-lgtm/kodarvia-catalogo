# Serena Design & Branding · Catálogo con consulta armada

Catálogo de servicios de diseño con lista de consulta armada. Proyecto para Kodarvia.

Estudio ficticio de La Serena (Chile) que trabaja branding, sitios web, marketing digital, diseño gráfico e ilustración. La persona arma su lista de servicios, ve un total estimado y envía la consulta completa de una sola vez.

## Cómo abrir la aplicación

1. Descargar `index.html`.
2. Abrirlo con doble clic en un navegador actual (Chrome, Edge, Firefox).
3. Hace falta conexión a internet: React, Tailwind y las tipografías se cargan desde internet. No hay que instalar nada.

## Estado actual

- Hecho: catálogo con 5 áreas y 11 servicios, botón «Sumar a mi consulta», pantalla «Mi consulta» (lista, quitar, total, formulario con validaciones, meses con cupo), confirmación con código, envío por WhatsApp, guardado en el navegador (localStorage), motor de reglas (comandos repetidos, rechazo sin cambios) y revisión de cambios del catálogo.
- Pendiente: gestión completa de fallos y migración v1 a v2 con copia de seguridad, bandeja de registros, editor de configuración, roles de demo, copia JSON y botón «Restablecer datos de ejemplo», pruebas, compilar Tailwind en un archivo propio, publicación con GitHub Pages y README completo.

## Motor de reglas

- Todas las acciones (sumar, quitar, revisar y confirmar) pasan por el **motor**, una pieza separada de las pantallas que decide si se aceptan o se rechazan.
- **Todo o nada:** si una acción se rechaza, el estado no cambia en absoluto y se muestra el motivo.
- **Comandos repetidos:** cada acción lleva un identificador. El mismo identificador con los mismos datos produce un solo efecto y devuelve el mismo resultado (por ejemplo, un doble clic en «Confirmar» crea una sola consulta). Con datos distintos, se rechaza sin escribir nada.
- **Revisión desactualizada:** la consulta recuerda la versión del catálogo con que se armó y los precios vistos. Si el catálogo cambia, «Mi consulta» muestra los precios de antes y de ahora, y no se puede confirmar hasta pulsar «Revisar y aceptar precios actualizados».
- **Precios congelados:** una consulta confirmada guarda sus precios y la versión del catálogo; si después cambian los precios, no se modifica.
- El motor está disponible como `window.SerenaMotor` para probarlo sin pasar por los botones.

## Dónde se guardan los datos

- Todo se guarda en el **localStorage** del navegador, bajo una sola clave propia: `serena-design-catalogo`. La aplicación no lee ni borra claves de otras páginas.
- Se guarda: el catálogo con su versión, la consulta en curso, lo escrito en el formulario, las consultas confirmadas (con precios aplicados y versión del catálogo), los cupos de cada mes y los comandos ya aplicados.
- **Primera visita:** si no hay nada guardado, se cargan los datos de ejemplo (cupos de los 3 meses siguientes y consulta vacía).
- **Datos del formato anterior (versión 1):** se convierten automáticamente al formato actual (versión 2) sin perder consultas, códigos ni cupos.
- **Si el navegador bloquea el guardado** (por ejemplo, en modo privado): aparece un aviso amarillo; la página funciona, pero los cambios se pierden al recargar.
- **Si lo guardado está dañado:** aparece un aviso amarillo, se muestran los datos de ejemplo y **lo guardado no se sobrescribe**, para no perderlo.
- **Cómo verlo en Chrome:** pulsar F12 → pestaña «Application» (Aplicación) → «Local storage» → elegir la página → clave `serena-design-catalogo`.

## Herramientas de la demo

En el pie de la página, el panel desplegable **«Herramientas de la demo»** permite revisar el proyecto sin pedir datos al negocio:
- **Simular cambio de precios (+10 %):** sube todos los precios y crea una versión nueva del catálogo, para ver la revisión de cambios. Se reemplazará por el editor de configuración.

## Limitaciones de la demo

- **Sin servidor:** las consultas confirmadas se guardan en el navegador de quien usa la página. El estudio no las recibe en su propio equipo hasta que Kodarvia conecte un backend. Mientras tanto, el botón de WhatsApp es la forma de que la consulta llegue al estudio.
- **Datos por navegador:** cada navegador y cada ordenador tiene sus propios datos guardados.
- **Tailwind desde internet:** se usa la versión de Tailwind que se carga desde internet, pensada para prototipos; el navegador muestra un aviso en la consola (F12). Pendiente: antes de publicar, preparar los estilos en un archivo propio.

## Decisiones tomadas

- **Sector en lugar de rubro:** el alcance pide un campo «rubro (obligatorio)». En la aplicación se llama **Sector**, por ser el término más neutro y formal en español, tanto en España como en Latinoamérica. Funciona igual: es obligatorio y se elige de una lista cerrada (Gastronomía, Comercio, Salud y bienestar, Turismo, Servicios profesionales, Educación, Tecnología, Otro).
- **Total «desde»:** los precios del catálogo son «desde», así que el total se muestra como «desde $X» y se aclara que es orientativo.
- **Cada servicio cuenta una sola vez:** según los criterios de aceptación, un servicio no se puede sumar dos veces; su cantidad es siempre 1.
- **Código de consulta:** formato SDB-001, SDB-002… (iniciales de Serena Design & Branding y número consecutivo, que continúa desde el mayor guardado).
- **WhatsApp sin número:** no tenemos el número real del estudio. El botón abre WhatsApp con el texto armado y la persona elige a quién enviarlo. Para fijar el número del estudio, rellenar `WHATSAPP_ESTUDIO` en `index.html` (con código de país, sin «+» ni espacios).
- **Datos inventados:** nombre del estudio, 11 servicios, precios en pesos chilenos (CLP, sin decimales) y plazos en días hábiles son de demostración. Cupos de ejemplo: los 3 meses siguientes al actual, con capacidad 4; el primero con 1 cupo libre («Último cupo»), el segundo con 3 y el tercero con 4.
- **Nombre del emprendimiento:** mínimo 3 caracteres (pedido en el alcance) y máximo 60 (añadido para no romper el diseño).
- **Formulario:** solo aparece cuando la consulta tiene al menos un servicio. Los errores se muestran al salir de cada campo o al intentar confirmar, sin borrar lo escrito.
- **Tecnología:** React y Tailwind cargados desde internet dentro de `index.html`. No hay que instalar nada: se abre con doble clic.
- **Doble clic en «Confirmar»:** además de que el motor no duplica la consulta, los botones de la pantalla de confirmación no responden durante medio segundo, para que el segundo clic no pulse otro botón sin querer.
- **Redondeo en el cambio de precios de la demo:** los precios nuevos se redondean a decenas de mil (por ejemplo, $350.000 + 10 % = $385.000 → $390.000).
- **Solo se anotan los comandos aceptados:** un comando rechazado no deja rastro, así se puede corregir y volver a intentar.
