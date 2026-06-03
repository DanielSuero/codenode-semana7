// Configuración de la API de WordPress
export const API_CONFIG = {
    // Cambia esta URL según donde esté tu WordPress
    // Para desarrollo local: http://localhost:8000
    BASE_URL: process.env.WORDPRESS_API_URL || 'http://localhost:8000',
    
    // CPT (Custom Post Type) para proyectos
    POST_TYPE: 'projects',
    
    // Cantidad de proyectos a obtener por página
    PER_PAGE: 100,
};
