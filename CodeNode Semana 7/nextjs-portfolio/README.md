# Next.js Portfolio - Versión Simple

Proyecto Next.js simple que consume la API de WordPress.

## Instalación

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`

## Rutas

- `/` - Página de inicio
- `/proyectos` - Lista de proyectos
- `/proyectos/[slug]` - Detalle de cada proyecto

## Configuración

Edita `.env.local`:
```
NEXT_PUBLIC_WORDPRESS_API_URL=http://localhost:8000
```

## Estructura

```
app/
├── layout.tsx         # Layout principal
├── page.tsx           # Página de inicio
└── proyectos/
    ├── page.tsx       # Lista de proyectos
    └── [slug]/page.tsx # Detalle dinámico

lib/
└── wordpress.ts       # Funciones de API
```
