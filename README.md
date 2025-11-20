# Generador de Token — Vite + React

Proyecto sencillo que muestra un formulario para generar un token (cliente-side) usando Vite y React.

Requisitos

- Node.js 18+ y npm instalados.

Instalación (PowerShell)

```powershell
cd C:\Users\Xiomara\Desktop\front-aws\token-app
npm install
npm run dev
```

Esto levantará la app en http://localhost:5173 por defecto.

Notas

- El token se genera localmente en el navegador (window.crypto) y no se envía a ningún servidor.
- Puedes ajustar la longitud en la UI (hasta 1024 caracteres hex).
