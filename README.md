# Kass, ¿saldrías conmigo? 🐱💜

Aplicación web interactiva para invitar a Kass a una cita de forma romántica, divertida y personalizada. La persona puede elegir la fecha, hora, comida y plan de la cita; al final, el resumen se prepara para enviarlo por WhatsApp.

## Características

- Flujo de invitación optimizado para celulares.
- Interfaz completamente en español.
- Botón `NO` con comportamiento humorístico y ocho intentos.
- Selector nativo de fecha y hora.
- Opciones de comida, plan y actividad posterior.
- Resumen final de todos los acuerdos.
- Confirmación por WhatsApp al número configurado.
- Imágenes de gatos reutilizadas desde `public/memes/`.
- Animaciones suaves y soporte para `prefers-reduced-motion`.

## Tecnologías

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS 3
- PostCSS y Autoprefixer
- Vercel Analytics

## Requisitos

- Node.js 18.17 o superior
- npm 10 o superior

## Instalación local

```bash
git clone https://github.com/JesusFSP/Pag-Cita.git
cd Pag-Cita
npm ci
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Verificación de producción

Antes de desplegar, ejecuta:

```bash
npx tsc --noEmit
npm run build
```

Para probar el build localmente:

```bash
npm start
```

## Despliegue en Vercel

### Opción recomendada: desde GitHub

1. Sube el proyecto al repositorio [JesusFSP/Pag-Cita](https://github.com/JesusFSP/Pag-Cita).
2. Entra en [vercel.com](https://vercel.com) e inicia sesión con GitHub.
3. Selecciona **Add New...** y luego **Project**.
4. Importa el repositorio `JesusFSP/Pag-Cita`.
5. Verifica estos valores:
   - Framework Preset: `Next.js`
   - Install Command: `npm ci`
   - Build Command: `npm run build`
   - Output Directory: dejar el valor predeterminado
6. Pulsa **Deploy**.

El archivo `vercel.json` ya contiene la configuración de Next.js, por lo que no es necesario añadir variables de entorno para esta versión.

### Opción mediante Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

Para desplegar en producción:

```bash
vercel --prod
```

## Estructura principal

```text
app/
├── globals.css       # Estilos globales y Tailwind
├── layout.tsx        # Metadatos y layout raíz
└── page.tsx          # Flujo completo de la invitación
public/memes/         # Imágenes de gatos
next.config.mjs       # Configuración de Next.js
tailwind.config.js    # Rutas de contenido Tailwind
postcss.config.js     # Procesamiento CSS
vercel.json           # Configuración de despliegue
```

## Nota sobre WhatsApp

La aplicación genera un enlace `wa.me` con el mensaje completo. El navegador abre WhatsApp o WhatsApp Web con el texto preparado; la persona debe pulsar **Enviar** manualmente. Esto evita necesitar una API privada de WhatsApp o guardar credenciales en el frontend.
