# Style IA Studio

Landing page premium para peluquería con asesoría de imagen por inteligencia artificial. Incluye probador virtual interactivo, captura de leads con sin base de datos + formularios demo, widget de WhatsApp dorado con flujo de asesoría y optimización CRO/UX completa.

## Stack Tecnológico

- **Next.js 15.1.0** (App Router + TypeScript)
- **Tailwind CSS v4** con tema personalizado premium
- **Framer Motion** para animaciones fluidas
- **sin base de datos + formularios demo** para almacenamiento de leads (opcional)
- **shadcn/ui** como base de componentes
- **Lucide React** para iconografía

## Requisitos Previos

- Node.js 18+ (recomendado: 20+)
- npm (viene con Node.js)

## Instalación

```bash
# 1. Descomprimir el archivo ZIP (si aplica)
unzip style-ia-studio-fixed.zip

# 2. Entrar en la carpeta del proyecto
cd style-ia-studio-fixed

# 3. Instalar dependencias
npm install

# 4. (Opcional) Inicializar base de datos local
```

## Ejecutar Localmente

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Compilar para Producción

```bash
npm run build
```

Este comando:
- Compila TypeScript
- Genera páginas estáticas
- Optimiza JavaScript y CSS
- Crea el bundle de producción

## Iniciar en Producción

```bash
npm run build
npm start
```

## Subir a GitHub

```bash
# 1. Inicializar git
git init

# 2. Añadir todos los archivos
git add .

# 3. Primer commit
git commit -m "feat: Style IA Studio v1.0 - Vercel ready"

# 4. Conectar con repositorio remoto
git remote add origin https://github.com/TU-USUARIO/style-ia-studio.git

# 5. Subir
git branch -M main
git push -u origin main
```

## Desplegar en Vercel (desde el dashboard)

1. Ir a [vercel.com](https://vercel.com) e iniciar sesión con GitHub
2. Click en **"New Project"**
3. Seleccionar el repositorio `style-ia-studio`
4. Configuración (se detecta automáticamente):
   - **Framework Preset**: Next.js
   - **Root Directory**: `.`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
5. Click en **"Deploy"**

## Desplegar en Vercel (con CLI)

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Desplegar
vercel

# 3. Para produccion
vercel --prod
```

## Variables de Entorno (Vercel)

Este proyecto no necesita variables de entorno para funcionar como demo comercial.
El formulario y el probador funcionan en modo demostración/preparado para futura API.

## Estructura del Proyecto

```
style-ia-studio-fixed/
├── package.json
├── next.config.mjs          # Config Next.js (Vercel compatible)
├── tsconfig.json
├── postcss.config.mjs
├── components.json
├── .gitignore
├── .env.example
├── README.md
├── public/
│   ├── before-demo.png       # Imagen "antes" del slider
│   ├── after-demo.png        # Imagen "después" del slider
│   ├── whatsapp-dorado.png   # Icono dorado de WhatsApp
│   ├── logo.svg              # Logo SVG
│   ├── hero-woman.png        # Fondo CTA final
│   ├── before-after.png      # Referencia visual
│   └── robots.txt            # Directivas crawlers
└── src/
    ├── app/
    │   ├── layout.tsx        # Root layout + SEO + Schema.org
    │   ├── page.tsx          # Página principal
    │   ├── globals.css       # Tema custom (gold, cream, charcoal)
    │   └── api/
    │       └── leads/
    │           └── route.ts   # API POST leads (DB opcional)
    ├── components/
    │   ├── style-ia/         # 13 componentes del landing
    │   │   ├── Navbar.tsx
    │   │   ├── HeroSection.tsx
    │   │   ├── BeforeAfterSlider.tsx
    │   │   ├── AITryOnSection.tsx
    │   │   ├── LeadCaptureDialog.tsx
    │   │   ├── BenefitsSection.tsx
    │   │   ├── ServicesSection.tsx
    │   │   ├── HowItWorksSection.tsx
    │   │   ├── WhyChooseUsSection.tsx
    │   │   ├── TestimonialsSection.tsx
    │   │   ├── FinalCTA.tsx
    │   │   ├── WhatsAppWidget.tsx
    │   │   └── Footer.tsx
    │   └── ui/               # 5 componentes shadcn/ui necesarios
    │       ├── button.tsx
    │       ├── dialog.tsx
    │       ├── input.tsx
    │       ├── toast.tsx
    │       └── toaster.tsx
    ├── hooks/
    │   ├── use-toast.ts
    │   └── use-mobile.ts
    └── lib/
        ├── db.ts             # sin base de datos (graceful fallback)
        └── utils.ts
```

## Personalización

### Cambiar número de WhatsApp

Buscar y reemplazar `34600000000` en:
- `src/components/style-ia/HeroSection.tsx`
- `src/components/style-ia/ServicesSection.tsx`
- `src/components/style-ia/WhatsAppWidget.tsx`
- `src/components/style-ia/FinalCTA.tsx`
- `src/components/style-ia/Footer.tsx`

### Cambiar dirección y horarios

- `src/components/style-ia/Footer.tsx`
- `src/app/layout.tsx` (Schema.org)

### Cambiar imágenes

Reemplazar archivos en `public/`:
- `before-demo.png` / `after-demo.png` (slider antes/después)
- `hero-woman.png` (fondo CTA final)
- `logo.svg` (logo del salón)
- `whatsapp-dorado.png` (icono WhatsApp)

### Conectar IA real

Editar `src/components/style-ia/AITryOnSection.tsx`, buscar la función `handleGenerateLook` y reemplazar la simulación con una llamada API real (Replicate, Fal.ai, OpenAI Images, Perfect Corp).

### Conectar CRM

Editar `src/app/api/leads/route.ts` y añadir integración con HubSpot, Salesforce, Zoho, etc.

## Características

- Slider Before/After interactivo (touch + mouse)
- Probador virtual IA con upload de foto
- Captura de leads con nombre, WhatsApp, email
- Widget WhatsApp dorado con chatbot de asesoría
- Animaciones premium con Framer Motion
- Texto brillante animado (gradiente dorado)
- SEO: Schema.org LocalBusiness, Open Graph, Twitter Cards
- Responsive: móvil, tablet y escritorio
- Optimización CRO completa

## Notas Técnicas

- Compatible con Vercel (probado y verificado)
- Base de datos opcional: funciona sin formularios demo (logs como fallback)
- `npm run build` compila sin errores
- Next.js 15.1.0 estable
