# 🍅 Pomodoro de Aaron — extensión de Chrome

Temporizador Pomodoro (25/50 enfoque, 5/15 descanso) con cuenta atrás en el icono, notificación al terminar, contador diario y atajo **Cmd+Shift+P** (Ctrl+Shift+P en Windows) para empezar/pausar sin abrir el popup.

## Instalar (modo desarrollador, 1 minuto)

1. Descomprime `pomodoro-chrome-extension.zip` en una carpeta que no vayas a mover (p. ej. `~/Pomodoro`).
2. En Chrome abre `chrome://extensions`.
3. Activa **Modo de desarrollador** (arriba a la derecha).
4. Pulsa **Cargar descomprimida** y elige la carpeta `chrome-extension`.
5. Fija el icono del tomate en la barra con la chincheta del menú de extensiones.

El temporizador sigue corriendo aunque cierres el popup o la pestaña: el estado vive en el service worker y la alarma de Chrome avisa al terminar.
