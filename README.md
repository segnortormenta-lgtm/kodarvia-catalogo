# Serena Design & Branding · Catálogo con consulta armada

Catálogo de servicios de diseño con lista de consulta armada. Proyecto para Kodarvia.

Estudio ficticio de La Serena (Chile) que trabaja branding, sitios web, marketing digital, diseño gráfico e ilustración. La persona arma su lista de servicios, ve un total estimado y envía la consulta completa de una sola vez.

## Cómo abrir la aplicación

1. Descargar `index.html`.
2. Abrirlo con doble clic en un navegador actual (Chrome, Edge, Firefox).
3. Hace falta conexión a internet: React, Tailwind y las tipografías se cargan desde internet. No hay que instalar nada.

## Estado actual

- Hecho: catálogo con 5 áreas y 11 servicios, botón «Sumar a mi consulta», pantalla «Mi consulta» (lista, quitar, total, formulario con validaciones, meses con cupo), confirmación con código, envío por WhatsApp y guardado en el navegador (localStorage).
- Pendiente: motor de reglas (comandos repetidos, revisiones desactualizadas), gestión completa de fallos y migración v1 a v2, bandeja de registros, editor de configuración, roles de demo, copia JSON y botón «Restablecer datos de ejemplo», pruebas, publicación con GitHub Pages y README completo.

## Dónde se guardan los datos

- Todo se guarda en el **localStorage** del navegador, bajo una sola clave propia: `serena-design-catalogo`. La aplicación no lee ni borra claves de otras páginas.
- Se guarda: la consulta en curso, lo escrito en el formulario, las consultas confirmadas (con precios aplicados y versión del catálogo) y los cupos de cada mes.
- **Primera visita:** si no hay nada guardado, se cargan los datos de ejemplo (cupos de los 3 meses siguientes y consulta vacía).
- **Si el navegador bloquea el guardado** (por ejemplo, en modo privado): aparece un aviso amarillo; la página funciona, pero los cambios se pierden al recargar.
- **Si lo guardado está dañado:** aparece un aviso amarillo, se muestran los datos de ejemplo y **lo guardado no se sobrescribe**, para no perderlo.
- **Cómo verlo en Chrome:** pulsar F12 → pestaña «Application» (Aplicación) → «Local storage» → elegir la página → clave `serena-design-catalogo`.

## Limitaciones de la demo

- **Sin servidor:** las consultas confirmadas se guardan en el navegador de quien usa la página. El estudio no las recibe en su propio equipo hasta que Kodarvia conecte un backend. Mientras tanto, el botón de WhatsApp es la forma de que la consulta llegue al estudio.
- **Datos por navegador:** cada navegador y cada ordenador tiene sus propios datos guardados.

## Decisiones tomadas

- **Sector en lugar de rubro:** el alcance pide un campo «rubro (obligatorio)». En la aplicación se llama **Sector**, por ser el término más neutro y formal en español, tanto en España como en Latinoamérica. Funciona igual: es obligatorio y se elige de una lista cerrada (Gastronomía, Comercio, Salud y bienestar, Turismo, Servicios profesionales, Educación, Tecnología, Otro).
- **Total «desde»:** los precios del catálogo son «desde», así que el total se muestra como «desde $X» y se aclara que es orientativo.
- **Cada servicio cuenta una sola vez:** según los criterios de aceptación, un servicio no se puede sumar dos veces; su cantidad es siempre 1.
- **Código de consulta:** formato SDB-001, SDB-002… (iniciales de Serena Design & Branding y número consecutivo, que continúa desde el
