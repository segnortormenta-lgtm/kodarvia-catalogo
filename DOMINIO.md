# Especificación de dominio · Txerrera Estudio Creativo

Describe qué guarda la aplicación, qué reglas cumple y cómo cambian los datos. Todo vive en `index.html`; las referencias entre paréntesis son nombres del código.

## 1. Entidades

### Servicio (`catalogo.servicios[]`)
| Campo | Descripción |
|---|---|
| `id` | Estable (`srv-…`). No cambia nunca, aunque cambien nombre o precio. |
| `area` | `branding`, `web`, `marketing`, `grafico` o `ilustracion`. |
| `nombre`, `incluye[]`, `icono` | Texto visible, «Esto incluye» (1 a 6 líneas) e ícono lineal. |
| `precioDesde` | Entero en CLP, de 1 a 100.000.000. |
| `plazoDias` | Días hábiles, de 1 a 365. `tipoPlazo: 'inicio'` = «inicio en N días». |
| `unidad` | Opcional (`'por mes'` en la gestión mensual). |
| `activo` | `false` = desactivado: no se puede sumar, pero las consultas que lo usan lo conservan. |

El catálogo tiene `version`, que sube en 1 con cada cambio aprobado.

### Cupo (`cupos[]`)
`{ mes: 'AAAA-MM', capacidad }`. Se muestran el mes actual y los dos siguientes. **`ocupados` no se guarda:** se calcula como el número de consultas no dadas de baja de ese mes. Estado visible: 2 o más libres «Con cupo», 1 «Último cupo», 0 «Completo».

### Consulta en curso (`consulta`)
`{ ids[], versionCatalogo, preciosVistos{} }`: lo que la persona va armando. No reserva cupo.

### Consulta confirmada / registro (`registros[]`)
| Campo | Descripción |
|---|---|
| `id`, `codigo` | Id estable y código visible `TXE-NNN` (consecutivo). |
| `estado` | `confirmada`, `cerrada` o `baja`. |
| `fecha`, `versionCatalogo` | Momento de confirmación y versión del catálogo aceptada. |
| `lineas[]` | `servicioId`, nombre, área, **`precioAplicado` (congelado)**, plazo, `cantidad` 1, `cantidadMaxima` 1. |
| `total` | Suma de `precioAplicado × cantidad`. No cambia nunca. |
| `datos` | Emprendimiento, rubro, mes y comentario vigentes. |
| `datosOriginales` | Se crea en la primera corrección y conserva los valores originales. |
| `revision` | Empieza en 1 y sube con cada corrección, cierre o baja. |
| `ajustes[]` | Correcciones vinculadas: cambios antes/después, motivo, propuesta, creador y decisor. |
| `historial[]` | Líneas legibles de lo ocurrido. |

### Propuesta (`propuestas[]`)
`id`, `cambio`, `motivo`, `entidad` (`registro`, `cupo` o `catalogo`), `registroId` y `revisionPartida` (si es sobre una consulta), `basadaEnVersion` (versión del catálogo de partida), `vistaPrevia`, `estado` (`pendiente`, `aprobada`, `rechazada`), `creadaPor`, `fecha`, `resueltaPor`, `fechaResolucion`, `motivoRechazo`.

### Comando (`comandos{}`, indexado por id)
`id`, `tipo`, `entidad`, `entidadId`, `actor`, `instante`, `revisionEsperada`, `datos`, `huella`, `estado` (`aplicado` o `rechazado`), `resultado` o `error`, `revisionResultante`.

### Evento (`eventos[]`)
`id`, `comandoId`, `tipo`, `entidad`, `entidadId`, `estadoAnterior`, `estadoNuevo`, `efecto`, `motivo`, `actor`, `instante`, `revision`.

Tipos: `SERVICIO_SUMADO`, `SERVICIO_QUITADO`, `CONSULTA_REVISADA`, `CONSULTA_CONFIRMADA`, `PROPUESTA_CREADA`, `PROPUESTA_APROBADA`, `PROPUESTA_RECHAZADA`, `CONSULTA_CORREGIDA`, `CONSULTA_CERRADA`, `CONSULTA_DADA_DE_BAJA`, `CAPACIDAD_CAMBIADA`, `CATALOGO_CAMBIADO`.

### Punto de partida (`partida`)
`{ revision, registros{ id: { estado, revision, mes, total } } }`: foto congelada de las consultas que existían antes del historial (semilla o migración). La conciliación la usa como origen de esas consultas.

### Personas (sintéticas)
| Id | Nombre | Perfil | Permisos en el motor |
|---|---|---|---|
| `ana` | Ana | Operación | `PROPONER_CAMBIO` |
| `bruno` | Bruno | Revisor | `APROBAR_PROPUESTA`, `RECHAZAR_PROPUESTA` |
| `carla` | Carla | Auditora | ninguno (solo consulta) |
| `publico` | — | Visitante del catálogo | Comandos públicos |

## 2. Relaciones

| Desde | Hacia | Cómo se enlaza | Cardinalidad |
|---|---|---|---|
| Línea de una consulta | Servicio | `lineas[].servicioId` | muchas líneas → 1 servicio |
| Consulta confirmada | Cupo (mes) | `datos.mes` | muchas consultas → 1 mes |
| Ajuste | Consulta y propuesta | vive en `registro.ajustes[]`; `propuestaId` | 1 ajuste → 1 propuesta aprobada |
| Propuesta | Consulta, servicio o mes | `registroId`, `cambio.servicioId` o `cambio.mes` | muchas propuestas → 1 elemento |
| Propuesta | Personas | `creadaPor`, `resueltaPor` (siempre distintas) | — |
| Evento | Comando | `comandoId` | 1 comando aplicado → 1 o más eventos; 1 rechazado → 0 |
| Evento | Elemento afectado | `entidad` + `entidadId` | muchos eventos → 1 elemento |
| Comando | Persona | `actor` | muchos comandos → 1 persona |
| Consulta en curso | Servicios | `consulta.ids` | sin repetidos |

Todas las referencias se validan al cargar, migrar y restaurar: una referencia a algo que no existe invalida la copia entera.

## 3. Dato editable, cálculo derivado e instantánea histórica

| Tipo | Qué es | Ejemplos | Regla |
|---|---|---|---|
| **Dato editable** | Configuración vigente; cambia solo con una propuesta aprobada | Servicios (nombre, precio, plazo, «Esto incluye», activo), capacidad de cada mes | Cada cambio sube la versión del catálogo y deja evento |
| **Cálculo derivado** | Se recalcula siempre desde su origen; **nunca se guarda** | Cupos ocupados, reservados y atendidos, libres, estado del mes, total y promedio del resumen, conciliación | Sin contadores independientes que puedan divergir |
| **Instantánea histórica** | Se congela al confirmar y no se reescribe | `precioAplicado`, `total`, `versionCatalogo`, `datosOriginales`, ajustes, historial, eventos, comandos, foto de partida | Las correcciones se añaden como ajustes; nada se borra físicamente |

## 4. Recurso reservado y recurso atendido

El recurso limitado es el **cupo de un mes**. Una consulta lo ocupa de dos formas distintas:

| Estado de la consulta | Situación del cupo | ¿Ocupa cupo? |
|---|---|---|
| `confirmada` | **Reservado:** el proyecto está comprometido pero todavía no se hizo | Sí |
| `cerrada` | **Atendido** (consumido): el proyecto se entregó | Sí |
| `baja` | Liberado | No |

El Editor muestra el reparto por mes, por ejemplo «ocupados 3 (2 reservados, 1 atendido)». Sumar servicios a la consulta en curso no reserva nada.

## 5. Transiciones válidas

### Consulta

| Estado actual | Acción | Quién | Estado nuevo | Efecto |
|---|---|---|---|---|
| — (en curso) | `CONFIRMAR_CONSULTA` | público | `confirmada` | Reserva 1 cupo; congela precios; código TXE-NNN |
| `confirmada` | Corrección aprobada | Operación propone, Revisor aprueba | `confirmada` | Revisión + 1; ajuste vinculado; si cambia el mes, el cupo se mueve |
| `confirmada` | Cierre aprobado | Operación propone, Revisor aprueba | `cerrada` | Revisión + 1; el cupo pasa de reservado a atendido |
| `confirmada` | Baja aprobada | Operación propone, Revisor aprueba | `baja` | Revisión + 1; libera el cupo; se oculta de lo activo |
| `cerrada` o `baja` | Cualquiera | — | (sin cambio) | Rechazada: estados finales |

Solo una consulta `confirmada` admite corrección, cierre o baja.

### Propuesta

| Estado actual | Acción | Quién | Estado nuevo |
|---|---|---|---|
| — | `PROPONER_CAMBIO` | Operación | `pendiente` |
| `pendiente` | `APROBAR_PROPUESTA` (revalida antes) | Revisor distinto del creador | `aprobada` |
| `pendiente` | `RECHAZAR_PROPUESTA` (con motivo) | Revisor | `rechazada` |
| `aprobada` o `rechazada` | Cualquiera | — | (sin cambio; rechazada: estados finales) |

### Servicio

| Estado actual | Cambio aprobado | Estado nuevo | Condición |
|---|---|---|---|
| — | `ALTA_SERVICIO` | activo | Id nuevo y único |
| activo | `DESACTIVAR_SERVICIO` | inactivo | Las consultas que lo usan lo conservan |
| inactivo | `REACTIVAR_SERVICIO` | activo | — |
| activo o inactivo | `EDITAR_SERVICIO` | (mismo) | El id no cambia; las consultas confirmadas conservan su precio |
| activo o inactivo | `BORRAR_SERVICIO` | eliminado | Solo si no aparece en ninguna consulta |

## 6. Comandos

| Comando | Quién | Efecto |
|---|---|---|
| `SUMAR_SERVICIO` | público | Suma un servicio activo a la consulta en curso. El mismo id dos veces deja una sola línea. |
| `QUITAR_SERVICIO` | público | Lo quita. |
| `REVISAR_CONSULTA` | público | Acepta los precios de la versión actual del catálogo. |
| `CONFIRMAR_CONSULTA` | público | Crea el registro con precios congelados y reserva cupo. Todo o nada. |
| `PROPONER_CAMBIO` | Operación | Crea una propuesta pendiente con motivo (mínimo 5 caracteres). No mueve nada. |
| `APROBAR_PROPUESTA` | Revisor | Revalida contra el estado actual y aplica el cambio. Nunca sobre una propuesta propia. |
| `RECHAZAR_PROPUESTA` | Revisor | La marca rechazada con motivo. No cambia nada más. |

Tipos de cambio que puede llevar una propuesta: `EDITAR_SERVICIO`, `DESACTIVAR_SERVICIO`, `REACTIVAR_SERVICIO`, `ALTA_SERVICIO`, `BORRAR_SERVICIO`, `CAMBIAR_CAPACIDAD`, `CORREGIR_REGISTRO` (emprendimiento, rubro, mes o comentario), `CERRAR_REGISTRO`, `DAR_DE_BAJA`.

## 7. Reglas que nunca se rompen

1. **Todo o nada:** un comando rechazado devuelve el estado intacto (el mismo objeto).
2. **Idempotencia:** mismo id y mismos datos → un solo efecto y el mismo resultado. Mismo id con otros datos → `COMANDO_REPETIDO_CON_OTROS_DATOS`, sin escrituras.
3. **Revisión:** cada comando que cambia algo sube la revisión general en 1 y deja al menos un evento. Si trae `revisionEsperada` y no coincide → `REVISION_DESACTUALIZADA`. Una propuesta sobre una consulta guarda la revisión de partida; si la consulta cambió, no se puede aprobar.
4. **Precios congelados:** cambiar el catálogo nunca altera `precioAplicado` ni `total` de una consulta confirmada.
5. **Cupos:** no se confirma en un mes completo (tampoco se corrige una consulta hacia un mes completo); la capacidad no puede bajar por debajo de lo comprometido; los ocupados siempre se calculan (sin contadores independientes).
6. **Referencias:** no se borra un servicio usado en alguna consulta; no se borra físicamente ninguna consulta confirmada.
7. **Perfiles:** los comprueba el motor (`SIN_IDENTIFICAR`, `SIN_PERMISO`, `AUTOAPROBACION`). No es seguridad real: no hay servidor ni contraseñas.
8. **Guardar primero:** la pantalla solo cambia si el guardado salió bien; si falla, se conservan estado, borrador e id de operación para reintentar.

Códigos de rechazo: `COMANDO_INVALIDO`, `SIN_IDENTIFICAR`, `SIN_PERMISO`, `COMANDO_REPETIDO_CON_OTROS_DATOS`, `REVISION_DESACTUALIZADA`, `ERROR_INTERNO`, `CONSULTA_VACIA`, `SERVICIO_INEXISTENTE`, `SERVICIO_INACTIVO`, `SERVICIO_NO_DISPONIBLE`, `DATOS_INVALIDOS`, `MOTIVO_OBLIGATORIO`, `CAMBIO_INVALIDO`, `CAMBIO_YA_NO_VALIDO`, `PROPUESTA_INEXISTENTE`, `PROPUESTA_RESUELTA`, `AUTOAPROBACION`, `SIN_GUARDADO`, `GUARDADO_FALLIDO`.

## 8. Formato guardado (instantánea)

Clave `txerrera-catalogo` en localStorage:

```json
{
  "schemaVersion": 2,
  "revision": 6,
  "catalogo": { "version": 1, "servicios": [] },
  "cupos": [{ "mes": "2026-12", "capacidad": 4 }],
  "registros": [],
  "consulta": { "ids": [], "versionCatalogo": null, "preciosVistos": {} },
  "propuestas": [],
  "eventos": [],
  "comandos": {},
  "partida": { "revision": 1, "registros": {} },
  "formulario": { "nombre": "", "rubro": "", "mes": "", "comentario": "" }
}
```

- **Versión 1:** `schemaVersion` 1 con las entidades de la semilla, sin eventos ni comandos.
- **Migración 1 → 2:** añade `revision: 1`, `eventos: []`, `comandos: {}` y la foto de partida; conserva ids y cantidades; valida todo antes de reemplazar; guarda el original en `txerrera-catalogo:copia-v1`.
- **Validación** (al cargar, migrar y restaurar): se rechaza entera una copia desconocida, truncada, con ids duplicados (servicios, consultas, códigos, propuestas, eventos), con referencias inexistentes (servicios, consultas, comandos, personas), con totales que no son la suma de sus líneas, con más consultas que capacidad, con una propuesta decidida por su creador o con eventos de un comando rechazado o con revisión posterior a la general. No hay restauración parcial ni resiembra.

## 9. Semilla

- **Punto de partida (revisión 1):** cuatro consultas confirmadas que explican los cupos: tres en el mes actual (TXE-001 a TXE-003) y una en el siguiente (TXE-004).
- **Historial (6 comandos):**
  1. Ana propone cerrar TXE-001 → revisión 2.
  2. Bruno lo aprueba → TXE-001 cerrada, revisión 3.
  3. Ana propone corregir el nombre de TXE-004 → queda **pendiente, no aplicada**, revisión 4.
  4. Ana propone dar de baja TXE-002 → revisión 5.
  5. Bruno la **rechaza** con motivo → revisión 6.
  6. Carla intenta aprobar la corrección → **rechazado** (`SIN_PERMISO`), sin evento.
- Las 6 acciones se generan **una sola vez**, al crear la semilla en la primera visita, pasando por el propio motor para que todo cuadre. Después quedan guardadas como historial y **nunca se vuelven a ejecutar al cargar**: se conservan cupos, cantidades y correlativos.
- Fechas relativas al día en que se abre la app, en horario de oficina. Con una misma fecha, la semilla es idéntica (prueba P23).

## 10. Conciliación

Se reconstruye cada consulta: origen = evento `CONSULTA_CONFIRMADA` o, si no lo hay, la foto de partida; después se aplica el `estadoNuevo` de sus eventos en orden. Se compara con la ficha (estado, revisión, mes y total), el total activo por cuatro caminos (fichas, resumen, exportación y eventos), los ocupados por mes y la secuencia de revisiones. Una consulta sin evento de confirmación ni foto de partida se marca como «sin origen».
