import { API_CONFIG } from '../config';

export interface Proyecto {
    id: number;
    title: {
        rendered: string;
    };
    excerpt: {
        rendered: string;
    };
    content: {
        rendered: string;
    };
    slug: string;
    _links?: {
        self?: Array<{ href: string }>;
    };
}

export interface ProyectoSimplificado {
    id: number;
    slug: string;
    titulo: string;
    descripcion: string;
    contenido?: string;
}

/**
 * Fetch a la API de WordPress de proyectos
 * @returns Promesa con array de proyectos o array vacío si hay error
 */
export async function fetchProyectosDeWordPress(): Promise<ProyectoSimplificado[]> {
    try {
        const url = `${API_CONFIG.BASE_URL}/wp-json/wp/v2/${API_CONFIG.POST_TYPE}?per_page=${API_CONFIG.PER_PAGE}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            console.error(`Error en WordPress API: ${response.status} ${response.statusText}`);
            return [];
        }
        
        const datos: Proyecto[] = await response.json();
        
        // Transformar datos de WordPress a nuestro formato
        return datos.map(proyecto => ({
            id: proyecto.id,
            slug: proyecto.slug,
            titulo: proyecto.title.rendered,
            descripcion: extraerTextoPlano(proyecto.excerpt.rendered),
            contenido: proyecto.content.rendered,
        }));
    } catch (error) {
        console.error('Error fetching proyectos desde WordPress:', error);
        return [];
    }
}

/**
 * Fetch de un proyecto específico por slug
 * @param slug - El slug del proyecto
 * @returns Promesa con el proyecto o null si no existe
 */
export async function fetchProyectoPorSlug(slug: string): Promise<ProyectoSimplificado | null> {
    try {
        const url = `${API_CONFIG.BASE_URL}/wp-json/wp/v2/${API_CONFIG.POST_TYPE}?slug=${slug}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            console.error(`Error en WordPress API: ${response.status}`);
            return null;
        }
        
        const datos: Proyecto[] = await response.json();
        
        if (datos.length === 0) {
            return null;
        }
        
        const proyecto = datos[0];
        return {
            id: proyecto.id,
            slug: proyecto.slug,
            titulo: proyecto.title.rendered,
            descripcion: extraerTextoPlano(proyecto.excerpt.rendered),
            contenido: proyecto.content.rendered,
        };
    } catch (error) {
        console.error('Error fetching proyecto de WordPress:', error);
        return null;
    }
}

/**
 * Extrae texto plano de HTML (para quitar etiquetas)
 */
function extraerTextoPlano(html: string): string {
    return html
        .replace(/<[^>]*>/g, '') // Quita etiquetas HTML
        .replace(/&nbsp;/g, ' ')  // Reemplaza &nbsp; con espacio
        .replace(/&amp;/g, '&')   // Reemplaza &amp; con &
        .replace(/&quot;/g, '"')  // Reemplaza &quot; con "
        .replace(/&#039;/g, "'")  // Reemplaza &#039; con '
        .trim();
}
