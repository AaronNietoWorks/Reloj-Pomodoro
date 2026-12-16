# 🍅 Pomodoro de Aaron

Temporizador Pomodoro personal de Aaron Nieto Alonso, construido entre Aaron y Alfred (Muse) y en evolución con Claude Code.

## Estado

- **MVP extensión de Chrome** (Manifest V3): popup 25/50 min de enfoque y 5/15 de descanso, cuenta atrás en el icono, notificación al cambiar de fase, contador diario y atajo `Cmd+Shift+P`. Instalado y funcionando en el Chrome de Aaron desde el 2026-12-16.
- **En curso con Claude Code**: deep research de competencia y evolución del MVP hacia un producto diferenciado, más app y widget de macOS (SwiftUI + WidgetKit).

## Estructura

| Ruta | Contenido |
|---|---|
| `chrome-extension/` | Código de la extensión (manifest, service worker, popup, iconos) |
| `pomodoro.html` | Temporizador suelto en un solo archivo HTML |
| `prompt-claude-code-pomodoro.md` | Prompt profesional para Claude Code: research, diseño y fases |
| `contexto-proyecto-claude-code.md` | Contexto del proyecto para Claude Code |
| `CLAUDE.md` | Contexto e instrucciones permanentes del proyecto |

## Instalar la extensión

1. En Chrome abre `chrome://extensions`.
2. Activa **Modo de desarrollador**.
3. **Cargar descomprimida** y elige la carpeta `chrome-extension/`.
4. Fija el icono del tomate en la barra.

No muevas la carpeta después: Chrome la carga desde esa ruta.

## Reglas

Todo local y privado, sin cuentas ni telemetría. Interfaz y comunicación en español. Evolucionar el MVP, no duplicarlo.
