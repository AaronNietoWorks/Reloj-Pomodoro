# Prompt para Claude Code — Pomodoro de nivel profesional

Copia todo lo que hay dentro del bloque y pégalo en Claude Code.

```text
Actúa como un equipo senior de producto: product designer, ingeniero frontend
y especialista en extensiones de Chrome y en macOS (SwiftUI + WidgetKit).
Vamos a construir «Pomodoro de Aaron», un temporizador Pomodoro que sea
visiblemente mejor que la competencia, no otro clon genérico.

## Punto de partida: ya existe un MVP instalado

Aaron ya tiene instalada y funcionando una extensión de Chrome MVP
(Manifest V3, JavaScript sin frameworks) construida por Alfred:
popup 25/50 enfoque y 5/15 descanso, badge con minutos en el icono,
notificación al cambiar de fase, contador diario y atajo Cmd+Shift+P.
Archivos: manifest.json, background.js (service worker con
chrome.alarms + storage), popup.html, popup.js, icons/.

No partas de cero ni dupliques el proyecto: audita ese MVP, conserva
lo que funciona (sobre todo la máquina de estados y la persistencia
con el service worker dormido) y evoluciona el mismo código hacia el
producto final. Si decides reescribir alguna parte (p. ej. pasar a
TypeScript), justifícalo y migra sin romper la instalación existente:
la extensión debe seguir cargando descomprimida desde la misma
carpeta tras cada fase.

## Fase 0 — Deep research antes de escribir una línea de código

Investiga en internet (web search / fetch) el estado actual de los
temporizadores Pomodoro y de enfoque. Como mínimo:

- Extensiones de Chrome más valoradas: Marinara Timer, Focus To-Do,
  Otto / Pomofocus (web), Forest, Session, Flow, Be Focused, Tide,
  Focus Keeper, Tomato Clock, Strict Workflow, BlockSite (bloqueo).
- Apps macOS: Flow, Session, Be Focused Pro, Focus Matrix, Horo,
  Dato, MenuBar Pomodoro, widgets de WidgetKit existentes.
- Lee reseñas y quejas reales (Chrome Web Store, App Store, Reddit
  r/productivity y r/pomodoro, Product Hunt): qué echa en falta la
  gente, qué abandonan y por qué, qué funciones se piden y nadie da.

Entrega primero un informe breve (RESEARCH.md) con:
1. Tabla comparativa: producto, plataforma, precio, funciones clave,
   puntos fuertes, puntos débiles y quejas recurrentes.
2. Huecos de mercado: 5-8 oportunidades concretas que la competencia
   no cubre bien.
3. Nuestra propuesta diferenciadora: elige las 3-5 funciones que nos
   separan y justifica cada una con evidencia de la investigación.
No empieces a programar hasta que yo apruebe ese informe.

## Producto

Dos entregables que comparten identidad visual y lógica de estado:

A) Extensión de Chrome (Manifest V3)
- Popup con el temporizador, side panel opcional con estadísticas.
- Badge en el icono con los minutos restantes y color por modo.
- Notificaciones del sistema al cambiar de fase, con botones de acción
  (empezar descanso / saltar / +5 min).
- Atajos de teclado configurables (empezar/pausar, saltar, reiniciar).
- El temporizador sobrevive a cerrar popup, pestañas y a que el
  service worker se duerma: estado persistido + chrome.alarms.
- Bloqueo opcional de sitios distractores durante el enfoque
  (declarativeNetRequest), con lista editable y modo estricto.
- Nueva pestaña opcional con el temporizador a pantalla completa.

B) App + widget de macOS (SwiftUI + WidgetKit)
- Widget en tamaños pequeño, mediano y grande para el escritorio y
  el centro de notificaciones, con cuenta atrás en vivo
  (Text(timerInterval:)) y botones interactivos (App Intents) para
  empezar/pausar sin abrir la app.
- App de barra de menú con el tiempo restante siempre visible.
- Live Activity / Dynamic Island si el target lo permite, y
  notificaciones con acciones.
- Sincronización de estado entre app y widget vía App Group.

## Funciones que deben diferenciarnos (valida y amplía con tu research)

- Tareas asociadas a cada pomodoro: «¿en qué vas a trabajar?» antes de
  empezar, estimación de pomodoros por tarea y registro de lo hecho.
- Estadísticas honestas: racha, horas de enfoque por día/semana,
  mejor hora del día, interrupciones registradas; exportar a CSV/JSON.
- Modos adaptativos: 25/5 clásico, 50/10, 90/20 (ultradiano) y
  temporizador libre que cuenta hacia arriba y sugiere el descanso
  proporcional (técnica Flowtime) para quien odia que le corten.
- Descansos guiados: micro-rutinas de estiramiento, respiración o
  mirar lejos (regla 20-20-20) en vez de una cuenta atrás vacía.
- Sonidos ambientales generados o empaquetados (lluvia, café, ruido
  marrón) con mezcla de volumen, sin depender de red.
- Integración con mi rutina: bloques de proyecto de 3-4 h/semana,
  objetivo diario configurable y resumen de fin de día.
- Todo local y privado: sin cuentas, sin telemetría, datos en el
  dispositivo; sincronización opcional solo si es trivial y segura.

## Diseño — que sea vistoso de verdad

- Identidad propia: tomate reinventado o metáfora nueva (amanecer,
  marea, órbita…), nada de clip-art. Propón 2-3 direcciones visuales
  con paleta, tipografía y rationale antes de implementar.
- Anillo de progreso con gradiente y micro-animaciones suaves
  (transición enfoque/descanso, celebración discreta al completar).
- Tipografía tabular grande y legible de un vistazo; modo claro y
  oscuro impecables; acento de color distinto por modo.
- Accesibilidad: contraste AA, VoiceOver, navegación por teclado,
  respeto a «reducir movimiento» y a Dynamic Type en macOS.
- Iconos en todos los tamaños generados desde un SVG maestro.

## Ingeniería y calidad

- Chrome: TypeScript + Vite (o esbuild), Manifest V3, sin frameworks
  pesados en el popup; tests unitarios de la máquina de estados del
  temporizador (pausas, saltos, cambio de día, service worker dormido).
- macOS: Swift 5.9+, SwiftUI, WidgetKit con App Intents, macOS 14+.
- README con instalación paso a paso (cargar descomprimida en Chrome;
  compilar en Xcode y añadir el widget), arquitectura y decisiones.
- Commits pequeños y descriptivos; al final, lista de verificación
  manual para que yo pruebe cada función en 10 minutos.

## Forma de trabajar

1. RESEARCH.md y propuesta diferenciadora → espero mi OK.
2. Dirección visual elegida → espero mi OK.
3. MVP de la extensión de Chrome funcionando de principio a fin.
4. Estadísticas, bloqueo de sitios y sonidos.
5. App + widget de macOS.
En cada fase, enséñame cómo probarlo y qué queda pendiente. Si algo
de lo pedido choca con límites reales de Chrome o WidgetKit, dilo
con la alternativa más cercana, no lo simules.
```
