import Brand from '../Brand/Brand'
import styles from './Header.module.css'

type Enlace = {
  label: string
  href: string
}

// Los enlaces viven en un array: agregar o quitar uno es tocar sólo esta lista.
const enlaces: Enlace[] = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

function Header() {
  return (
    <header className={styles.header}>
      {/* container es una clase global de index.css, por eso va como string */}
      <div className="container">
        <div className={styles.bar}>
          <Brand />

          <nav className={styles.nav} aria-label="Principal">
            {enlaces.map((enlace) => (
              <a className={styles.link} key={enlace.href} href={enlace.href}>
                {enlace.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
