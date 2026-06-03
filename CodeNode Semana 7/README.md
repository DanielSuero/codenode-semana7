## PROYECTO NEXT.JS (La Tarea)

### Como Usarlo

1. **Entra a la carpeta:**
```bash
cd nextjs-portfolio
```

2. **Instala dependencias:**
```bash
npm install
```

3. **Ejecuta el servidor:**
```bash
npm run dev
```

4. **Abre en navegador:**
```
http://localhost:3000
```

### Lo que ves

- **`/`** → Página de inicio con nombre y descripción
- **`/proyectos`** → Lista de proyectos (consume API de WordPress)
- **`/proyectos/[slug]`** → Detalle de cada proyecto

### Configuración (Importante)

Abre `.env.local` y verifica la URL de WordPress:

```
NEXT_PUBLIC_WORDPRESS_API_URL=http://localhost:8000
```

Si tu WordPress está en otra URL, cámbiala en ese mismo archivo.

### Build para producción

```bash
npm run build
npm start
```