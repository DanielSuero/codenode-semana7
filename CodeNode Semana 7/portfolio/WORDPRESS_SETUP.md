# Configuración WordPress API - Portfolio

## 📋 Requisitos

Para que la conexión a WordPress funcione correctamente, necesitas:

1. **WordPress instalado localmente** (XAMPP, Local, o similar)
2. **REST API de WordPress habilitada** (viene habilitada por defecto en WordPress 4.7+)
3. **Un Custom Post Type llamado "projects"** o ajustar la configuración

## ⚙️ Pasos de Configuración

### 1. Verificar que WordPress esté ejecutándose
- Abre tu gestor local (XAMPP, Local, Docker, etc.)
- Asegúrate que Apache y MySQL estén activos
- Accede a tu WordPress en: `http://localhost:8000` (o el puerto que uses)

### 2. Configurar la URL de la API
Edita `src/config.ts` y cambia la URL según tu configuración:

```typescript
BASE_URL: process.env.WORDPRESS_API_URL || 'http://localhost:8000'
// O directamente:
BASE_URL: 'http://localhost:8000'
```

**Puertos comunes:**
- XAMPP: `http://localhost` (puerto 80)
- Local by Flywheel: `http://site-name.local`
- Docker: `http://localhost:8000` o el que configures

### 3. Crear Posts como Proyectos

Para que el portfolio obtenga los proyectos, puedes:

#### Opción A: Usar Posts ordinarios
Si quieres usar posts normales, edita `src/config.ts`:
```typescript
POST_TYPE: 'posts'  // En lugar de 'projects'
```

#### Opción B: Crear un Custom Post Type (recomendado)
Crea un plugin o usa un plugin como **Custom Post Type UI** para crear un CPT llamado "projects".

En WordPress:
1. Ve a Plugins → Agregar nuevo
2. Busca "Custom Post Type UI"
3. Crea un nuevo CPT llamado "projects"
4. Crea varios proyectos en este CPT

### 4. Crear Proyectos en WordPress

1. En WordPress, ve a Posts (o Projects si creaste el CPT)
2. Crea nuevos posts/proyectos con:
   - **Título**: Nombre del proyecto
   - **Contenido**: Descripción completa
   - **Extracto**: Descripción corta (aparece en la lista)

3. Publica los posts

### 5. Verificar la API

Abre en tu navegador para verificar que funciona:
```
http://localhost:8000/wp-json/wp/v2/posts?per_page=10
```

O si usas projects:
```
http://localhost:8000/wp-json/wp/v2/projects?per_page=10
```

Deberías ver un JSON con tus posts/proyectos.

## 🧪 Testing

### Desarrollo Local
```bash
npm run dev
```

Visita `http://localhost:3000/proyectos` y deberías ver:
- ✅ Tus proyectos de WordPress si todo funciona
- ⚠️ Un aviso + datos de demo si WordPress está apagado

### Build y Deploy
```bash
npm run build
```

El sitio sigue funcionando incluso si WordPress está apagado (usando datos de fallback).

## 🔧 Variables de Entorno (Opcional)

Puedes crear un `.env` para la URL:

```env
WORDPRESS_API_URL=http://localhost:8000
```

Luego en tu hosting asignar la URL correcta:
```env
WORDPRESS_API_URL=https://tu-dominio-wordpress.com
```

## ⚠️ Solución de Problemas

### "No hay proyectos disponibles"
- ✓ WordPress está apagado → Actívalo
- ✓ No hay posts en WordPress → Crea algunos
- ✓ Wrong POST_TYPE → Verifica `src/config.ts`
- ✓ URL incorrecta → Prueba: http://localhost:8000/wp-json/

### CORS errors
Si ves errores de CORS:
1. Instala plugin "WP CORS" en WordPress
2. O agrega headers CORS en tu hosting

### "Error fetching proyectos desde WordPress"
- Verifica console.log en terminal Astro
- Asegúrate que la URL es correcta
- Intenta desde navegador directamente: `http://tu-url/wp-json/wp/v2/posts`

## 🚀 Funcionamiento

### Cuando WordPress funciona:
1. Astro hace fetch a la API
2. Transforma los datos
3. Genera las páginas estáticas con datos reales
4. Devuelve HTML con los proyectos

### Cuando WordPress está apagado:
1. Astro intenta conectar (timeout/error)
2. Atrapa la excepción
3. Usa datos de fallback
4. Muestra aviso al usuario
5. Funciona sin problemas

## 📝 Notas

- El fetch ocurre en **build time**, no en runtime
- Los proyectos se cachean estáticamente
- Si quieres que cambios en WordPress aparezcan, debes hacer rebuild
- Para actualizaciones en vivo, necesitarías On-Demand ISR o SSR
