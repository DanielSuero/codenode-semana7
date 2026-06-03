// Función para obtener proyectos de WordPress
export async function getProyectos() {
  try {
    const url = `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/wp/v2/posts?per_page=100`;
    const res = await fetch(url);
    
    if (!res.ok) return [];
    
    const posts = await res.json();
    return posts.map((post: any) => ({
      id: post.id,
      slug: post.slug,
      titulo: post.title.rendered,
      descripcion: post.excerpt.rendered.replace(/<[^>]*>/g, ''),
      contenido: post.content.rendered,
    }));
  } catch (error) {
    console.error('Error fetching proyectos:', error);
    return [];
  }
}

// Función para obtener un proyecto por slug
export async function getProyectoPorSlug(slug: string) {
  try {
    const url = `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/wp/v2/posts?slug=${slug}`;
    const res = await fetch(url);
    
    if (!res.ok) return null;
    
    const posts = await res.json();
    if (posts.length === 0) return null;
    
    const post = posts[0];
    return {
      id: post.id,
      slug: post.slug,
      titulo: post.title.rendered,
      descripcion: post.excerpt.rendered.replace(/<[^>]*>/g, ''),
      contenido: post.content.rendered,
    };
  } catch (error) {
    console.error('Error fetching proyecto:', error);
    return null;
  }
}
