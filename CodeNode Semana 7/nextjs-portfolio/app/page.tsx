import Link from 'next/link';

export default function Home() {
  return (
    <div style={styles.hero}>
      <h1>Hola, soy un Desarrollador</h1>
      <p>Bienvenido a mi portfolio personal. Aquí encontrarás mis proyectos más recientes.</p>
      <Link href="/proyectos" style={styles.btn}>
        Ver mis proyectos →
      </Link>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: 'center' as any,
    padding: '3rem 0',
    margin: '2rem 0',
  },
  btn: {
    display: 'inline-block',
    padding: '0.75rem 1.5rem',
    background: '#007bff',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    marginTop: '1rem',
  },
};
