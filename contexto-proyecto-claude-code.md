# Contexto del proyecto — Pomodoro de Aaron

Pega este bloque en la sección de contexto/instrucciones del proyecto nuevo de Claude Code (o guárdalo como `CLAUDE.md` en la raíz del proyecto).

```markdown
# Pomodoro de Aaron — contexto del proyecto

## Qué es
Temporizador Pomodoro personal de Aaron Nieto Alonso, con ambición de
producto: primero para uso propio diario, después quizá publicable.
Dos entregables con la misma identidad: extensión de Chrome
(Manifest V3) y app + widget de macOS (SwiftUI + WidgetKit).

## Estado actual (2026-12-16)
- MVP de la extensión ya construido por Alfred (asistente personal de
  Aaron en Muse) e instalado por Aaron en su Chrome en modo
  desarrollador, cargado descomprimido desde una carpeta local.
- MVP: popup 25/50 min de enfoque y 5/15 de descanso, badge con los
  minutos restantes en el icono, notificación al cambiar de fase,
  contador de pomodoros del día, atajo Cmd+Shift+P para
  empezar/pausar. JavaScript sin frameworks: manifest.json,
  background.js (service worker, chrome.alarms + chrome.storage),
  popup.html, popup.js, icons/.
- La extensión debe seguir cargando descomprimida desde la misma
  carpeta tras cada cambio; Aaron la prueba en su MacBook Air M4.

## Quién es Aaron y para qué lo usa
- Trabaja lun-vie 09:00-14:00 y 16:00-19:00 en empresas familiares
  del sector del juego (TRUSS / Recreativos Cytiland, Elche y
  Santa Pola). Grado en Diseño y Desarrollo de Videojuegos.
- Uso principal: bloques de proyecto y formación de 3-4 h/semana
  (formación e-commerce, automatización, proyectos con IA) y
  sesiones de trabajo concentrado. Un solo frente activo cada vez.
- Valores: bondad y libertad. Estética cuidada, nada de diseño
  genérico; le gustan las cosas visuales y bien presentadas.
- Idioma de la interfaz y de la comunicación: español (es-ES).

## Reglas del proyecto
- Deep research de competencia antes de programar; propuesta
  diferenciadora aprobada por Aaron antes de construir.
- Evolucionar el MVP existente, no duplicar ni partir de cero sin
  justificarlo. Conservar la máquina de estados y la persistencia.
- Todo local y privado: sin cuentas, sin telemetría, sin red salvo
  para el research. Datos en el dispositivo, exportables.
- Diseño vistoso con identidad propia, modo claro/oscuro,
  accesibilidad AA, teclado y VoiceOver.
- Fases con OK de Aaron: research → dirección visual → MVP mejorado
  → estadísticas/bloqueo/sonidos → macOS.
- Commits pequeños y descriptivos; README con instalación y
  checklist de prueba manual de 10 minutos.
- Si un límite de Chrome o WidgetKit impide algo, decirlo con la
  alternativa más cercana; nunca simular funciones.

## Relación con otros proyectos de Aaron
- Alfred (Muse) es su asistente personal y lleva sus gestiones;
  Claude lleva su Atlas Bitácora Personal. Este proyecto es solo el
  Pomodoro: no mezclar datos personales ni del Atlas en el código.
```
