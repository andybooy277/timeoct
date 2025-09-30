# mi-timer-vercel

Endpoint minimalista para Nightbot con cuenta regresiva por evento.

## Estructura
- `api/mensaje.js`: endpoint para Vercel (Edge/Serverless).
- `package.json`: configuración básica.

## Despliegue rápido

1. Instalar Vercel CLI (si no lo tenés):
   ```bash
   npm i -g vercel
   ```
2. Desde la carpeta del proyecto:
   ```bash
   vercel
   ```
3. Copiá la URL que te da Vercel y agregá el comando en Nightbot:
   ```
   !addcom !evento $(urlfetch https://TU-APP.vercel.app/api/mensaje)
   ```

### Notas
- Horarios configurados (GMT-3): 
  - 2025-10-01 20:00 → Sorteo (a la hora: "En unos minutos se realizará el sorteo 💸")
  - 2025-10-03 20:00 → Evento de setups (a la hora: "En unos minutos comenzará el evento de setups 🔥")
- Antes de cada evento muestra cuenta regresiva, después deja el mensaje fijo.
