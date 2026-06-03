'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProyectoPorSlug } from '@/lib/wordpress';

export default function ProyectoDetail({ params }: { params: { slug: string } }) {
  const [proyecto, setProyecto] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProyectoPorSlug(params.slug)
      .then((data) => {
        if (!data) setError('Proyecto no encontrado');
        else setProyecto(data);
      })
      .catch(() => setError('Error al cargar el proyecto'))
      .finally(() => setLoading(false));
  }, [params.slug]);

  if (loading) return <div style={styles.center}>Cargando...</div>;
  if (error) return <div style={styles.error}>{error}</div>;
  if (!proyecto) return <div style={styles.error}>Proyecto no encontrado</div>;

  return (
    <div>
      <Link href="/proyectos" style={styles.backLink}>← Volver</Link>
      <article style={styles.article}>
        <h1>{proyecto.titulo}</h1>
        <div dangerouslySetInnerHTML={{ __html: proyecto.contenido }} />
      </article>
    </div>
  );
}

const styles = {
  center: { textAlign: 'center' as any, padding: '2rem' },
  error: { background: '#f8d7da', color: '#721c24', padding: '1rem', borderRadius: '4px' },
  backLink: { color: '#007bff', textDecoration: 'none', marginBottom: '1rem', display: 'block' },
  article: { background: '#fff', padding: '2rem', borderRadius: '4px', maxWidth: '800px', margin: '0 auto' },
};
