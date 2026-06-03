import Link from 'next/link';

export const metadata = {
  title: 'Mi Portfolio',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={styles.body}>
        <nav style={styles.nav}>
          <div style={styles.container}>
            <Link href="/" style={styles.logo}>Portfolio</Link>
            <ul style={styles.navLinks}>
              <li><Link href="/">Inicio</Link></li>
              <li><Link href="/proyectos">Proyectos</Link></li>
            </ul>
          </div>
        </nav>
        <main style={styles.container}>{children}</main>
        <footer style={styles.footer}>
          <p>&copy; 2024 Mi Portfolio</p>
        </footer>
      </body>
    </html>
  );
}

const styles = {
  body: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    margin: 0,
    padding: 0,
    backgroundColor: '#f5f5f5',
  },
  nav: {
    background: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '1rem 0',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold' as any,
    textDecoration: 'none',
    color: '#333',
  },
  navLinks: {
    display: 'flex' as any,
    listStyle: 'none',
    gap: '2rem',
    padding: 0,
    margin: 0,
  },
  footer: {
    background: '#333',
    color: '#fff',
    textAlign: 'center' as any,
    padding: '2rem',
    marginTop: '2rem',
  },
};
