# Txerrera Estudio Creativo · Catálogo con consulta armada

Catálogo con el que un estudio de diseño muestra sus servicios y recibe consultas ya armadas. Proyecto para Kodarvia. Cliente (alias): **Txerrera Estudio Creativo**, Chile. Reto: «Lista de diseño con identidad estable».

Una emprendedora de La Serena va a abrir una cafetería y necesita logo, carta y redes. En lugar de preguntar servicio por servicio, arma su lista, ve un total estimado, elige el mes de inicio con cupo y deja la consulta lista para que el estudio la lea con todo el contexto.

## Previsualización

**https://segnortormenta-lgtm.github.io/kodarvia-catalogo/**

Se actualiza sola con cada cambio subido al repositorio. Todos los datos son ficticios.

## Cómo abrir la aplicación

- **En línea:** abrir la dirección de previsualización.
- **En local:** descargar `index.html` y `estilos.css`, dejarlos **juntos en la misma carpeta** y abrir `index.html` con doble clic en un navegador actual (Chrome, Edge, Firefox). Hace falta conexión a internet porque React, Babel y las tipografías se cargan desde internet. No hay que instalar nada.

## Qué está simulado

| Funcionalidad | Cómo se comporta en esta demo |
|---|---|
| Envío de la consulta al estudio | No hay servidor: la consulta confirmada queda guardada en el navegador. Para hacerla llegar, «Enviar por WhatsApp» abre WhatsApp con el texto ya armado (la persona elige el destinatario y lo envía ella) y «Copiar texto» la copia para pegarla donde se quiera. **Nada se envía solo.** |
| Correos | No se envía ningún correo. |
| Pagos y cuentas | No hay pagos, cuentas ni registro. Los precios son «desde», orientativos. |
| Perfiles Operación, Revisor y Auditora | Se eligen en «Estoy actuando como», sin contraseña. Los permisos los aplica el motor de reglas, pero no es seguridad real. |
| Bandeja y Editor del estudio | Muestran y cambian los datos de este navegador. En una versión real necesitarían servidor e inicio de sesión. |
| Datos de ejemplo | Ficticios: catálogo del briefing, 4 consultas (TXE-001 a TXE-004), propuestas y un historial de 6 acciones. |
| Fallo de guardado | Pie → «Herramientas de la demo» → «Simular fallo en el próximo guardado»: la siguiente acción no se guarda, se avisa y se puede reintentar. |

## Cómo reiniciar los datos de ejemplo

- **Con el botón:** pie de la página → recuadro «Tus datos» → **Restablecer datos de ejemplo** → confirmar.
- **Borrando el localStorage** (Chrome o Edge): F12 → pestaña «Application» («Aplicación») → «Local storage» → la dirección de la página → clic derecho sobre `txerrera-catalogo` → «Delete» → recargar la página. Al no encontrar su clave, la app vuelve a cargar los datos de ejemplo. En Firefox: F12 → «Almacenamiento» → «Almacenamiento local».
- Si existe `txerrera-catalogo:copia-v1`, es una copia de seguridad de una migración y también se puede borrar.

## Stack

| Pedido en el briefing | Cómo se cumple |
|---|---|
| React | React 18. Se carga desde internet junto con Babel, que traduce el código al abrir la página: no hay que instalar nada ni compilar. |
| Tailwind CSS | Tailwind 3, ya compilado en `estilos.css` (configuración en `tailwind.config.js`). |
| localStorage | Única persistencia: una instantánea versionada bajo la clave `txerrera-catalogo`. |
| Lovable | No se usó. El briefing admite entregar un repositorio en GitHub o un proyecto en Lovable; esta entrega es un repositorio en GitHub con previsualización en GitHub Pages. |

Sin servidor, sin servicios externos de cobro, mensajería, mapas ni IA. WhatsApp solo se abre con el texto preparado y la persona decide si lo envía.

## Archivos del repositorio

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La aplicación completa: pantallas, motor de reglas, guardado y pruebas. |
| `estilos.css` | Estilos de Tailwind ya compilados. Sin él, la página se ve sin diseño. |
| `tailwind.config.js` | Paleta y tipografías. Solo hace falta para regenerar `estilos.css` si se cambian clases en `index.html` (el comando está dentro del archivo). |
| `DOMINIO.md` | Especificación de dominio: entidades y relaciones, dato editable / derivado / histórico, transiciones válidas, reglas, comandos, eventos y formato de datos. |
| `README.md` | Este documento. |

## Recorrido de demostración (unos 10 minutos)

1. Abrir la previsualización. En el pie, recuadro «Tus datos»: **Restablecer datos de ejemplo** (así se parte de la semilla).
2. **Catálogo:** sumar «Logotipo y paleta» y «Carta o menú de hasta 4 caras». El contador de «Mi consulta» pasa a 2.
3. **Mi consulta:** total **desde $420.000**. El mes actual aparece como «Último cupo».
4. Completar emprendimiento, rubro y el **mes actual**. **Confirmar consulta** → código **TXE-005**, con «Enviar por WhatsApp» y «Copiar texto».
5. Volver a «Mi consulta», sumar otro servicio: el mes actual ahora figura **«Completo»** y no se puede elegir.
6. Pie → **Bandeja del estudio (demo)**:
   - Como **Ana (Operación)**: desplegar TXE-005 → «Proponer corrección» (por ejemplo, cambiar el mes), con motivo. No cambia nada todavía.
   - Como **Bruno (Revisor)**: aprobar la propuesta. La consulta pasa a revisión 2, conserva sus valores originales y queda un ajuste vinculado.
   - Como Ana no aparecen botones para aprobar: solo propone. Como Bruno no aparecen botones para proponer: solo decide. Además, el motor rechaza que quien creó una propuesta la apruebe (prueba P14).
   - Como **Carla (Auditora)**: bajar hasta **Conciliación** → «✓ Todo coincide» y el mismo total por cuatro caminos. Buscar «TXE-005» en el historial de eventos.
7. Pie → **Editor de configuración (demo)**: como Ana, proponer subir el precio de un servicio; como Bruno, aprobarlo. La consulta TXE-005 conserva el precio con el que se confirmó.
8. Pie → **Tus datos**: Exportar copia, y luego Restaurar esa copia (se comprueba entera y pide confirmación).
9. Pie → **Pruebas automáticas** → «Ejecutar pruebas»: **29 de 29**.
10. Pie → **Herramientas de la demo** → «Simular fallo en el próximo guardado», y luego sumar un servicio: no se aplica y se avisa; el siguiente intento funciona.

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
- Cada servicio tiene un **id estable** (por ejemplo `srv-logotipo-paleta`) que no cambia aunque cambie su nombre o su precio.
- **Caso de aceptación:** Logotipo y paleta + Carta o menú = desde $420.000. Confirmar en el mes actual lo deja «Completo».

## Cupos

- Se muestran el **mes actual** y los dos siguientes, con capacidad 4. Con la semilla: mes actual 1 libre, siguiente 3, el otro 4.
- 2 o más libres: «Con cupo» (y frases como «Quedan 3 cupos en enero»); 1: «Último cupo»; 0: «Completo», no se puede elegir.
- Sumar servicios no descuenta nada: el cupo baja al confirmar. Una consulta **cerrada** conserva su cupo; una **dada de baja** lo libera.
- **Los ocupados no se guardan como número:** se calculan siempre contando las consultas de cada mes, así no pueden divergir.
- **Cuando pasa un mes**, sale de la lista y entra uno nuevo con 4 cupos (se aplica al abrir la página y se guarda).

## Pantallas

- **Catálogo** (público): las cinco áreas una debajo de la otra, cada servicio con ícono lineal, «Esto incluye», plazo, precio «desde» y botón «Sumar a mi consulta».
- **Mi consulta** (público): lista con botón para quitar, total estimado, emprendimiento, rubro, mes de inicio con cupo y comentario. Al confirmar: código corto, «Enviar por WhatsApp» y «Copiar texto» como alternativa.
- **Bandeja del estudio** y **Editor de configuración** (internos, enlaces en el pie).

## Perfiles de demostración

En las pantallas internas hay un selector «Estoy actuando como». No hay contraseñas porque no hay servidor: la restricción la aplica el motor de reglas, pero **no es seguridad real**.

| Persona | Perfil | Puede |
|---|---|---|
| Ana | Operación | Usar los flujos y **proponer**: cambios de servicios y cupos, correcciones, cierres y bajas de consultas. |
| Bruno | Revisor | **Decidir** las propuestas: aprobarlas o rechazarlas con motivo. Nunca las que creó él. |
| Carla | Auditora | Consultar la conciliación, el historial y las propuestas. **No cambia datos.** |

- Los permisos los comprueba el **motor**, no solo los botones (se puede probar desde la consola con `window.TxerreraMotor`).
- Cada propuesta registra **creador y decisor distintos**.

## Motor de reglas

- Todas las acciones pasan por el motor, separado de las pantallas. **Todo o nada:** si una acción se rechaza, el estado no cambia y se muestra el motivo.
- **Comandos repetidos:** el mismo id con los mismos datos produce un solo efecto y el mismo resultado; con otros datos se rechaza sin escribir nada.
- **Revisión desactualizada:** si el catálogo cambia con una consulta a medias, se muestran precios de antes y de ahora y no se confirma hasta revisar. Cada consulta confirmada tiene su número de revisión, y los datos una revisión general: una acción sobre una revisión vieja se rechaza.
- **Precios congelados:** una consulta confirmada guarda precios aplicados, cantidades (siempre 1; la gestión mensual cuenta 1 mes) y versión del catálogo.
- **Las propuestas no mueven nada** mientras están pendientes; al aprobarlas se vuelven a comprobar con el estado actual.

## Bandeja de registros

- Buscador (sin importar tildes ni mayúsculas), filtros por fecha (límites incluidos) y estado: activas (confirmadas y cerradas, por defecto), confirmadas, cerradas, dadas de baja o todas.
- Resumen calculado sobre la lista filtrada; sin datos muestra «Sin datos», nunca 0.
- Detalle: precios aplicados, valores originales, ajustes, historial, propuestas pendientes y **propuestas ya resueltas** (quién propuso, quién decidió, cuándo y por qué).
- **Corrección, cierre y baja** se hacen como propuestas con motivo y vista previa. La corrección crea un ajuste vinculado sin reescribir los antecedentes; el cierre deja la consulta «Cerrada» y conserva el cupo; la baja conserva código e historial, libera el cupo y la oculta de las listas y totales activos. Nada se borra físicamente.

## Editor de configuración

- Propuestas para editar, desactivar, reactivar, dar de alta o borrar servicios y cambiar capacidades, con motivo, vista previa y confirmación.
- Cada servicio conserva su id; el catálogo sube de versión con cada cambio aprobado.
- No se puede bajar la capacidad por debajo de lo ya comprometido ni borrar servicios usados en alguna consulta (se pueden desactivar).
- Cada mes muestra sus cupos ocupados separando **reservados** (consulta confirmada, proyecto por hacer) y **atendidos** (consulta cerrada, proyecto entregado). Ambos ocupan cupo; una baja lo libera.

## Trazabilidad

- **Cada comando** guarda: id, tipo, entidad, actor, instante, revisión esperada, datos, estado (aplicado o rechazado) y revisión resultante.
- **Cada evento** guarda: comando de origen, entidad, estado anterior y nuevo, efecto, motivo, actor, instante y revisión.
- **Cada propuesta** guarda: registro y versión de partida, cambio, vista previa, motivo, creador, decisión, decisor y fechas.
- Cada acción que cambia algo sube la **revisión general** en 1. Una acción rechazada no deja evento.
- Detalle completo en `DOMINIO.md`.

## Conciliación (perfil Auditora)

Al final de la Bandeja, eligiendo a Carla. Es de solo lectura: reconstruye cada consulta desde los eventos y lo compara con lo que muestra la app.

| Comprobación | Qué compara |
|---|---|
| Consultas | Estado, revisión, mes y total de cada ficha frente a su reconstrucción desde los eventos. |
| Total activo | El mismo total por cuatro caminos: fichas, resumen de la Bandeja, copia exportable y eventos. |
| Cupos | Ocupados de cada mes frente a las consultas activas de ese mes según los eventos, sin superar la capacidad. |
| Revisiones | Revisiones consecutivas, cada acción aplicada con sus eventos y ninguna rechazada con eventos. |

Si algo no cuadra, se marca ✗ y se explica la diferencia. «Copiar informe» genera el resultado en texto. Las consultas anteriores al historial se concilian contra una **foto del punto de partida** que se guarda con la semilla o al migrar.

### Conciliación manual de un caso (con la semilla)

| Consulta | Servicios | Total | Mes | Estado |
|---|---|---|---|---|
| TXE-001 Cafetería Puerto Sur | Logotipo y paleta $280.000 + Carta o menú $140.000 | $420.000 | actual | Cerrada |
| TXE-002 Almacén Doña Rosa | Landing de una página | $350.000 | actual | Confirmada |
| TXE-003 Hostal Valle Claro | Identidad visual completa | $650.000 | actual | Confirmada |
| TXE-004 Pilates Norte | Pack de 12 piezas $180.000 + Gestión mensual $320.000 | $500.000 | siguiente | Confirmada |

- **Total activo:** 420.000 + 350.000 + 650.000 + 500.000 = **$1.920.000**. Coincide con el resumen de la Bandeja y con el panel.
- **Cupos:** mes actual 3 ocupados (la cerrada cuenta) de 4 → «Último cupo»; siguiente 1 de 4 → «Con cupo», quedan 3.
- **Revisiones:** punto de partida 1 + 5 acciones aplicadas = **revisión 6**. La sexta acción (Carla intenta aprobar) fue rechazada y no tiene evento.
- **TXE-002:** la propuesta de baja fue rechazada, así que sigue «Confirmada» y su total sigue contando.

## Dónde se guardan los datos

- En el **localStorage** del navegador, bajo una clave propia: `txerrera-catalogo`. La app no lee ni borra claves de otras páginas.
- Se guarda una **instantánea versionada**: `schemaVersion` 2, revisión general, entidades, eventos, comandos aplicados y foto del punto de partida.
- **Primera visita:** se carga y se guarda la semilla solo si no existe la clave. Las 6 acciones de ejemplo de su historial se generan una sola vez, al crearla, y nunca se vuelven a ejecutar al cargar: se conservan cupos, cantidades y correlativos.
- **Primero se guarda, después se muestra:** si el guardado falla, no se aplica nada, se conservan el estado anterior y el borrador, y el reintento con el mismo id guarda una sola operación.
- Datos dañados o incoherentes: aviso, y no se sobrescriben ni se resiembran.
- **Migración desde la versión 1** (`schemaVersion` 1: entidades de la semilla, sin eventos ni comandos): añade revisión 1, eventos y comandos vacíos, conserva ids y cantidades, valida todo antes de reemplazar y guarda copia del original en `txerrera-catalogo:copia-v1`.
- Si se abren dos pestañas del mismo navegador, un cambio en una se refleja en la otra.
- **Cómo verlo en Chrome:** F12 → «Application» → «Local storage» → la página → `txerrera-catalogo`.

## Copia de seguridad (pie, recuadro «Tus datos»)

- **Exportar copia (JSON):** descarga `txerrera-copia-AAAA-MM-DD.json`.
- **Restaurar copia:** se comprueba entera antes de tocar nada. Se rechaza completa, sin restaurar a medias, si es desconocida, está truncada, tiene ids duplicados o referencias inexistentes, o no cuadra. Si es válida, muestra un resumen y pide confirmación. Solo toca la clave de la app. Acepta copias de la versión 1 y las convierte.
- **Restablecer datos de ejemplo:** con confirmación.

## Pruebas automáticas

- **29 pruebas** sobre datos de prueba aislados, un **almacén en memoria** y un **reloj fijo**: no tocan los datos reales y dan siempre el mismo resultado.
- **Cómo ejecutarlas:** botón «Ejecutar pruebas» en el pie, o en la consola del navegador (F12 → Console): `TxerreraPruebas.ejecutar()`.
- Antes de ejecutarse, todas figuran como «no ejecutada»: ninguna se da por aprobada sin ejecutarse.

| Lo que pide el briefing | Pruebas |
|---|---|
| Caso 100 + 200 = 300 | P01 |
| Comando repetido | P03, P04 |
| Revisión desactualizada | P05, P06, P21 |
| Fallo del adaptador; el reintento guarda una sola operación | P09, P10, P25 |
| Migración v1 | P11, P12, P22 |
| Reloj fijo y límites inclusivos | P02, P26, P27 |
| Unidades y redondeos (pesos enteros, promedio) | P29 |
| «Sin datos» si el denominador es cero | P19, P24 |
| Perfiles, propuestas, correcciones, cierres y bajas | P14 a P18, P20 |
| Trazabilidad, semilla y conciliación | P21, P23, P24 |
| Caso de aceptación con el catálogo real ($420.000) | P28 |

- **Se verificó que detectan errores:** al romper a propósito reglas concretas (duplicados, capacidad, autoaprobación, guardar primero, cupos calculados, filtro de fechas, límite del nombre, comandos repetidos y renovación de meses), falló en cada caso la prueba correspondiente.
- También pasan en otra zona horaria (comprobado en un navegador con hora UTC).

## Identidad visual

- Paleta del briefing: fondo #FAFAF7, tarjetas #FFFFFF, texto #1B1B1F, acento coral #FF5A4E, verde petróleo #2F6F73 (estados positivos) y mostaza #F2C14E (avisos).
- Tipografía: Bricolage Grotesque (títulos) e Inter (texto).
- Mucho blanco, áreas como tarjetas separadas con franja coral, títulos grandes y precios a la vista. Íconos lineales, sin fotos.
- Accesibilidad: el coral solo se usa en títulos grandes, íconos y fondos con texto oscuro; para letra pequeña se usa un coral oscuro (#B8352A, contraste calculado 5,6 a 1). Marco coral visible al navegar con teclado. Usable en 360 px.
- Uso completo con teclado: el foco nunca se pierde (al sumar se queda en el botón, al cambiar de pantalla va al título, al abrir un formulario va a su primer campo y al cerrarlo vuelve al botón que lo abrió) y los resultados de las propuestas se anuncian a los lectores de pantalla. Revisado a 360 px en las cuatro pantallas y con los tres perfiles.

## Decisiones tomadas

- **Idioma rioplatense** en la app, según el briefing, con formatos de precio y fecha de Chile (el estudio es chileno y los precios están en CLP).
- **Rubro** como campo obligatorio de lista cerrada (Gastronomía, Comercio, Salud y bienestar, Turismo, Servicios profesionales, Educación, Tecnología, Otro).
- **Total «desde»:** se muestra como «desde $X», orientativo.
- **Gestión mensual de redes:** se pide 1 mes; si se quieren más, se indica en el comentario.
- **Código de consulta:** TXE-001, TXE-002… consecutivo.
- **Ubicación:** solo «Chile», porque el briefing no indica la ciudad del estudio.
- **WhatsApp sin número:** la persona elige a quién enviarlo. Para fijar el número del estudio, rellenar `WHATSAPP_ESTUDIO` en `index.html` (con código de país, sin «+» ni espacios).
- **Nombre del emprendimiento:** mínimo 3 caracteres y máximo 60; comentario hasta 400.
- **Perfiles:** Operación propone correcciones, cierres y bajas; el Revisor decide. Así nadie cambia una consulta sin una segunda persona.
- **Cierre** como estado «Cerrada» que conserva el cupo (la consulta fue atendida).
- **Semilla con 3 propuestas:** el briefing pide una pendiente y una rechazada; hay una tercera, aprobada, porque el cierre también requiere aprobación.
- **Los intentos rechazados en uso real no se anotan** en el historial, para que «rechazado» signifique literalmente «sin cambios». El formato sí admite comandos rechazados (la semilla incluye uno).
- **Doble clic en «Confirmar»:** además del motor, los botones de la pantalla de confirmación esperan medio segundo.
- **Sin guardado no se confirma.**
- **Restaurar reemplaza todo:** al restaurar una copia antigua, los códigos posteriores se vuelven a usar.

## Mejoras añadidas (no pedidas por el briefing)

- **Propuestas resueltas en la ficha** de cada consulta, para ver en un solo sitio qué se propuso, quién lo decidió y por qué.
- **Foto del punto de partida**, para poder conciliar las consultas anteriores al historial y detectar una consulta agregada a mano.
- **Historial de eventos con buscador** y **«Copiar informe»** de conciliación.
- **Sincronización entre pestañas** del mismo navegador.
- **Pruebas ejecutables desde la propia página** y **herramientas de la demo** (simular un fallo de guardado).

## Limitaciones de la demo

- **Sin servidor:** los datos quedan en el navegador de quien usa la página. El estudio no recibe las consultas en su equipo hasta que se conecte un backend; mientras tanto, WhatsApp o «Copiar texto» son la forma de que lleguen.
- **Datos por navegador** y **sin exclusión entre computadoras**: dos personas en equipos distintos no ven los mismos datos ni se bloquean entre sí.
- **Perfiles sin contraseña:** solo demuestran los permisos.
- **Babel en el navegador:** el código se traduce al abrir la página, de ahí un aviso amarillo en la consola. Para producción convendría precompilarlo; no lo pide el briefing.
