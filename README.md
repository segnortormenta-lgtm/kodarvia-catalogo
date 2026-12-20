# Serena Design & Branding · Catálogo con consulta armada

Catálogo de servicios de diseño con lista de consulta armada. Proyecto para Kodarvia.

Estudio ficticio de La Serena (Chile) que trabaja branding, sitios web, marketing digital, diseño gráfico e ilustración. La persona arma su lista de servicios, ve un total estimado y envía la consulta completa de una sola vez.

## Estado actual

- Hecho: catálogo con 5 áreas y 11 servicios, botón «Sumar a mi consulta», pantalla «Mi consulta» (lista, quitar, total, formulario con validaciones, meses con cupo), confirmación con código y envío por WhatsApp.
- Pendiente: guardado en localStorage (hoy los datos se pierden al recargar), motor de reglas, bandeja de registros, editor de configuración, roles de demo, copia JSON, pruebas, publicación con GitHub Pages y README completo.

## Decisiones tomadas

- **Sector en lugar de rubro:** el alcance pide un campo «rubro (obligatorio)». En la aplicación se llama **Sector**, por ser el término más neutro y formal en español, tanto en España como en Latinoamérica. Funciona igual: es obligatorio y se elige de una lista cerrada (Gastronomía, Comercio, Salud y bienestar, Turismo, Servicios profesionales, Educación, Tecnología, Otro).
- **Total «desde»:** los precios del catálogo son «desde», así que el total se muestra como «desde $X» y se aclara que es orientativo.
- **Cada servicio cuenta una sola vez:** según los criterios de aceptación, un servicio no se puede sumar dos veces; su cantidad es siempre 1.
- **Código de consulta:** formato SDB-001, SDB-002… (iniciales de Serena Design & Branding y número consecutivo).
- **WhatsApp sin número:** no tenemos el número real del estudio. El botón abre WhatsApp con el texto armado y la persona elige a quién enviarlo. Para fijar el número del estudio, rellenar `WHATSAPP_ESTUDIO` en `index.html` (con código de país, sin «+» ni espacios).
- **Datos inventados:** nombre del estudio, 11 servicios, precios en pesos chilenos (CLP, sin decimales) y plazos en días hábiles son de demostración. Cupos de ejemplo: los 3 meses siguientes al actual, con capacidad 4; el primero con 1 cupo libre («Último cupo»), el segundo con 3 y el tercero con 4.
- **Nombre del emprendimiento:** mínimo 3 caracteres (pedido en el alcance) y máximo 60 (añadido para no romper el diseño).
- **Formulario:** solo aparece cuando la consulta tiene al menos un servicio. Los errores se muestran al salir de cada campo o al intentar confirmar, sin borrar lo escrito.
- **Tecnología:** React y Tailwind cargados desde internet dentro de `index.html`. No hay que instalar nada: se abre con doble clic. Requiere conexión a internet.
