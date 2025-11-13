# Servicio de Reparaciones - David 🔧

Página web profesional para servicios de reparaciones domésticas.

## ✨ Características

- 🎨 Diseño moderno y visualmente impactante
- � Integración directa con WhatsApp
- ⚡ Animaciones fluidas con Framer Motion
- 📲 Totalmente responsive
- 🚀 Optimizado para performance

## �️ Tecnologías

- **Astro** - Framework moderno y rápido
- **React** - Para componentes interactivos
- **Tailwind CSS v4** - Estilos utility-first
- **Framer Motion** - Animaciones fluidas
- **shadcn/ui** - Componentes UI profesionales

## 💻 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

## 📦 Despliegue en Netlify

### Opción 1: Deploy desde Git (Recomendado)

1. Sube tu código a GitHub/GitLab/Bitbucket
2. Ve a [Netlify](https://app.netlify.com) y crea una cuenta
3. Click en "Add new site" → "Import an existing project"
4. Conecta tu repositorio
5. Netlify detectará automáticamente la configuración desde `netlify.toml`
6. Click en "Deploy site"
7. ¡Tu sitio estará en línea en minutos!

### Opción 2: Deploy con Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login a Netlify
netlify login

# Construir el proyecto
npm run build

# Deploy a producción
netlify deploy --prod
```

### Opción 3: Drag & Drop

1. Ejecuta `npm run build`
2. Ve a [Netlify Drop](https://app.netlify.com/drop)
3. Arrastra la carpeta `dist/` al navegador
4. ¡Listo!

## 📱 Contacto

**WhatsApp:** 11 2726-2997  
**Disponibilidad:** Lun - Sáb | 8am - 8pm

## 📂 Estructura del Proyecto

```
/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes React
│   │   ├── ui/         # Componentes UI (Card, Button, Badge)
│   │   └── HeroSection.tsx
│   ├── lib/            # Utilidades
│   ├── pages/          # Páginas de Astro
│   └── styles/         # Estilos globales
├── netlify.toml        # Configuración de Netlify
└── package.json
```

---

© 2025 David - Reparaciones Domésticas | Profesional • Confiable • Efectivo
