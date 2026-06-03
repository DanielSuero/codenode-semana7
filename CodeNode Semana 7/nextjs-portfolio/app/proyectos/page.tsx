'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProyectos } from '@/lib/wordpress';

export default function ProyectosPage() {
  const [proyectos, setProyectos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProyectos()
      .then((data) => {
        setProyectos(data);
        setError('');
      })
      .catch(() => setError('Error al cargar los proyectos'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={styles.center}>Cargando...</div>;
  if (error) return <div style={styles.error}>{error}</div>;

  return (
    <div>
      <h1>Mis Proyectos</h1>
      {proyectos.length === 0 ? (
        <p style={styles.center}>No hay proyectos disponibles</p>
      ) : (
        <div style={styles.grid}>
          {proyectos.map((p) => (
            <Link key={p.id} href={`/proyectos/${p.slug}`} style={styles.card}>
              <h3>{p.titulo}</h3>
              <p>{p.descripcion.substring(0, 100)}...</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  center: { textAlign: 'center' as any, padding: '2rem' },
  error: { background: '#f8d7da', color: '#721c24', padding: '1rem', borderRadius: '4px' },
  grid: { display: 'grid' as any, gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' },
  card: { background: '#fff', padding: '1.5rem', borderRadius: '4px', textDecoration: 'none', color: '#333', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
};
