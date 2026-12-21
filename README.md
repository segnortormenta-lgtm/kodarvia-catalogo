# Txerrera Estudio Creativo · Catálogo con consulta armada

Catálogo con el que un estudio de diseño muestra sus servicios y recibe consultas ya armadas. Proyecto para Kodarvia. Cliente (alias): **Txerrera Estudio Creativo**, Chile.

Una emprendedora va a abrir una cafetería y necesita logo, carta y redes. En lugar de preguntar servicio por servicio, arma su lista, ve un total estimado y deja la consulta lista para que el estudio la lea con todo el contexto.

## Cómo abrir la aplicación

1. Descargar `index.html`.
2. Abrirlo con doble clic en un navegador actual (Chrome, Edge, Firefox).
3. Hace falta conexión a internet: React, Tailwind y las tipografías se cargan desde internet. No hay que instalar nada.

## Estado actual

- Hecho: catálogo del briefing, «Mi consulta» con formulario y cupos, confirmación con código, WhatsApp, guardado en el navegador, motor de reglas, revisión de cambios del catálogo, fallos de guardado, migración, copia JSON y restablecer, bandeja de registros, editor de configuración con propuestas, roles de demostración, suite de 19 pruebas, idioma rioplatense e identidad visual.
- En curso (adaptación al briefing completo): «Copiar texto» además de WhatsApp, «Sin datos» en indicadores, bajas ocultas de listas activas, perfiles Operación/Revisor/Auditor con correcciones y cierres como propuestas, formato de guardado con `schemaVersion`, eventos y cupos calculados, semilla con historial de comandos y propuestas, panel de conciliación.
- Pendiente de entrega: especificación de dominio, compilar Tailwind en un archivo propio, publicación con GitHub Pages y README final.

## Catálogo (datos de ejemplo del briefing)

Precios «desde» en pesos chilenos (CLP, sin decimales) y plazos en días hábiles.

| Área | Servicio | Desde | Plazo |
|---|---|---|---|
| Branding | Logotipo y paleta | $280.000 | 10 días |
| Branding | Identidad visual completa con manual básico | $650.000 | 20 días |
| Sitios web | Landing de una página | $350.000 | 12 días |
| Sitios web | Sitio institucional de hasta 5 secciones | $780.000 | 25 días |
| Marketing digital | Pack de 12 piezas para redes | $180.000 | 7 días |
| Marketing digital | Gestión mensual de redes | $320.000 por mes | inicio en 5 días |
| Diseño gráfico | Tarjetas y papelería | $90.000 | 5 días |
| Diseño gráfico | Carta o menú de hasta 4 caras | $140.000 | 7 días |
| Diseño gráfico | Folleto o afiche | $75.000 | 4 días |
| Ilustración | Ilustración simple para marca | $120.000 | 6 días |
| Ilustración | Set de 6 íconos a medida | $160.000 | 8 días |

- «Esto incluye» de cada servicio no viene en el briefing: se completó de forma coherente.
- Cada servicio tiene un **id estable** (por ejemplo `srv-logotipo-paleta`) que no cambia aunque cambie su nombre.
- **Caso de aceptación:** Logotipo y paleta + Carta o menú = desde $420.000. Confirmar en el mes actual lo deja en «Completo».

## Cupos

- Se muestran el **mes actual** y los dos siguientes. Cupos de ejemplo: mes actual 1, siguiente 3, el otro 4 (capacidad 4 por mes).
- Con 2 o más libres: «Con cupo» (y la frase «Quedan 3 cupos en enero»); con 1: «Último cupo»; con 0: «Completo», no se puede elegir.
- Sumar servicios no descuenta nada: el cupo baja recién al confirmar.
- **Cuando pasa un mes**, sale de la lista y entra uno nuevo con 4 cupos (se aplica al abrir la página).

## Pantallas

- **Catálogo** (público): las cinco áreas una debajo de la otra, cada servicio con ícono lineal, «Esto incluye», plazo, precio «desde» y botón «Sumar a mi consulta».
- **Mi consulta** (público): lista con botón para quitar, total estimado, emprendimiento, rubro, mes de inicio con cupo, comentario, confirmación con código corto y WhatsApp.
- **Bandeja del estudio** y **Editor de configuración** (internos, enlaces en el pie).

## Roles de demostración

En las pantallas internas hay un selector «Estoy actuando como». No hay contraseñas porque no hay servidor: no es seguridad real del navegador.

| Persona | Rol | Puede |
|---|---|---|
| Ana | Editora (pasará a llamarse Operación) | Proponer cambios en servicios y cupos. |
| Bruno | Revisor | Aprobar o rechazar propuestas ajenas; corregir y dar de baja consultas. |
| Carla | Auditora | Solo consultar: bandeja, historial, propuestas y exportar. |

- Los permisos los comprueba el **motor**, no solo los botones (`window.TxerreraMotor`).
- **Quien crea una propuesta no puede aprobarla.**

## Motor de reglas

- Todas las acciones pasan por el motor, separado de las pantallas. **Todo o nada:** si una acción se rechaza, el estado no cambia y se muestra el motivo.
- **Comandos repetidos:** el mismo id con los mismos datos produce un solo efecto y el mismo resultado; con otros datos se rechaza sin escribir nada.
- **Revisión desactualizada:** si el catálogo cambia con una consulta a medias, se muestran precios de antes y de ahora y no se confirma hasta revisar. Cada consulta confirmada tiene número de revisión: una corrección sobre una revisión vieja se rechaza.
- **Precios congelados:** una consulta confirmada guarda precios aplicados, cantidades (siempre 1; la gestión mensual cuenta 1 mes) y versión del catálogo.

## Bandeja de registros y editor de configuración

- **Bandeja:** buscador (sin importar tildes ni mayúsculas), filtros por fecha y estado, resumen calculado sobre la lista filtrada (sin datos no muestra 0), detalle con precios aplicados, valores originales, ajustes e historial. Corrección con motivo, vista previa y ajuste vinculado; baja que conserva código e historial y libera el cupo.
- **Editor:** propuestas para editar, desactivar, reactivar, dar de alta o borrar servicios y cambiar capacidades. Mientras está pendiente no cambia nada; al aprobar se vuelve a comprobar. No se puede bajar la capacidad por debajo de lo confirmado ni borrar servicios ya usados (se pueden desactivar).

## Dónde se guardan los datos

- En el **localStorage** del navegador, bajo una clave propia: `txerrera-catalogo`. La app no lee ni borra claves de otras páginas.
- **Primera visita:** se carga y se guarda la semilla (catálogo, cupos y consulta vacía) solo si no existe la clave.
- **Primero se guarda, después se muestra:** si el guardado falla, no se aplica nada y se conserva lo escrito.
- Datos dañados o incoherentes: aviso y no se sobrescriben. Migración del formato 1 al 2 con copia de seguridad en `txerrera-catalogo:copia-v1`.
- **Cómo verlo en Chrome:** F12 → «Application» → «Local storage» → la página → `txerrera-catalogo`.

## Copia de seguridad (pie, zona «Tus datos»)

- **Exportar copia (JSON)**, **Restaurar copia** (se comprueba entera antes de tocar nada; si hay problemas se rechaza completa; si es válida, resumen y confirmación) y **Restablecer datos de ejemplo** (con confirmación).

## Pruebas automáticas

- 19 pruebas sobre una **fixture aislada** (catálogo de prueba con servicios de 100 y 200) y un **almacén en memoria**, con **reloj fijo**: no tocan los datos reales y dan siempre el mismo resultado.
- **Cómo ejecutarlas:** botón «Ejecutar pruebas» en el pie, o en la consola del navegador (F12 → Console): `TxerreraPruebas.ejecutar()`.
- Antes de ejecutarse, todas figuran como «no ejecutada»: ninguna se da por aprobada sin ejecutarse.
- Se verificó que detectan errores: al romper a propósito cuatro reglas (duplicados, capacidad, autoaprobación y guardar primero), falló la prueba correspondiente en cada caso.

## Identidad visual

- Paleta del briefing: fondo #FAFAF7, tarjetas #FFFFFF, texto #1B1B1F, acento coral #FF5A4E, verde petróleo #2F6F73 (estados positivos) y mostaza #F2C14E (avisos).
- Tipografía: Bricolage Grotesque (títulos) e Inter (texto).
- Mucho blanco, áreas como tarjetas separadas con franja coral, títulos grandes y precios a la vista.
- Accesibilidad: el coral solo se usa en títulos grandes, íconos y fondos con texto oscuro; para letra pequeña se usa un coral oscuro (#B8352A, contraste calculado 5,6 a 1). Marco coral visible al navegar con teclado. Usable en 360 px.

## Limitaciones de la demo

- **Sin servidor:** los datos quedan en el navegador de quien usa la página. El estudio no recibe las consultas en su equipo hasta que Kodarvia conecte un backend; mientras tanto, WhatsApp es la forma de que lleguen.
- **Datos por navegador** y **sin exclusión simultánea entre computadoras**.
- **Roles sin contraseña:** solo demuestran los permisos.
- **Tailwind desde internet:** versión para prototipos; aviso en la consola. Pendiente: preparar los estilos en un archivo propio antes de publicar.

## Decisiones tomadas

- **Idioma rioplatense** según el briefing, con formatos de precio y fecha de Chile (el estudio es chileno y los precios están en CLP).
- **Rubro** como campo obligatorio de lista cerrada (Gastronomía, Comercio, Salud y bienestar, Turismo, Servicios profesionales, Educación, Tecnología, Otro).
- **Total «desde»:** el total se muestra como «desde $X», orientativo.
- **Gestión mensual de redes:** se pide 1 mes; si se quieren más, se indica en el comentario.
- **Código de consulta:** TXE-001, TXE-002… consecutivo.
- **Ubicación:** solo «Chile», porque el briefing no indica la ciudad del estudio.
- **WhatsApp sin número:** la persona elige a quién enviarlo. Para fijar el número del estudio, rellenar `WHATSAPP_ESTUDIO` en `index.html` (con código de país, sin «+» ni espacios).
- **Nombre del emprendimiento:** mínimo 3 caracteres y máximo 60.
- **Doble clic en «Confirmar»:** además del motor, los botones de la pantalla de confirmación esperan medio segundo.
- **Sin guardado no se confirma.**
- **Restaurar reemplaza todo:** al restaurar una copia antigua, los códigos posteriores se vuelven a usar.
