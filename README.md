# Tablero del equipo — Piso de operaciones

Tablero Kanban para gestionar tareas de un equipo pequeño (hasta 10 personas).

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Personalizar tu equipo

Edita `lib/seed.ts`:
- `members`: agrega o quita personas de tu equipo (nombre, iniciales, color)
- `columns`: cambia las etapas del flujo y su capacidad (usada para el medidor de carga)
- `initialTasks`: las tareas de ejemplo — puedes dejarlo vacío una vez que empieces a usar el tablero

## Qué incluye

- Arrastrar y soltar tareas entre columnas
- Filtro por integrante del equipo
- Prioridad visual (LED verde/ámbar/rojo) por tarea
- Medidor de carga por columna (capacidad vs. tareas actuales)
- Crear y eliminar tareas
- **Vista Equipo**: qué está haciendo cada persona ahora y qué sigue en su cola
- **Vista Producción**: panorama general (cuántas tareas hay en cada etapa), alerta de tareas estancadas (+5 días sin moverse) y bitácora de actividad (quién movió/creó/eliminó qué y cuándo)
- **Vista Nave**: plano de zonas/estaciones de trabajo — quién está en cada una y qué tarea tiene activa
- **Vista Metas**: objetivos generales del equipo, separados de las tareas del día a día, con avance ajustable
- Selector "Soy [nombre]" para que cada acción quede atribuida a una persona — se recuerda por navegador

## Personalizar la nave

En `lib/seed.ts`, el array `zones` define las estaciones (Recepción, Producción, Empaque, Control de calidad, Despacho, Oficina) y cada `member` tiene un `zoneId` que indica dónde está parado. Cambia nombres, agrega zonas, o reasigna personas editando esos dos arrays — no hay interfaz para esto todavía porque cambia poco día a día; si empiezas a moverlo seguido, ese sería el momento de agregarle una interfaz de arrastrar y soltar.

## Qué no incluye (siguiente paso si lo necesitas)

Este proyecto guarda el estado solo en memoria del navegador — se reinicia al recargar la página. Si necesitas que persista entre sesiones o que varias personas lo usen a la vez, el siguiente paso natural es conectar una base de datos (por ejemplo Postgres vía Vercel/Supabase) y una capa de autenticación. Puedo ayudarte con eso si decides que lo necesitas — pero no lo agregué de entrada porque para un equipo de menos de 10 personas administrando su propio tablero, empezar simple (y gratis, sin infraestructura) suele ser suficiente hasta que sientas la necesidad real de compartirlo entre varios dispositivos.
