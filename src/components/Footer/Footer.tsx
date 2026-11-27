import type { ReactNode } from 'react'
import logo from '../../assets/logo.svg'
import { EMAIL, LINKEDIN, MAILTO } from '../../data/contacto'
import Brand from '../Brand/Brand'
import styles from './Footer.module.css'

type Enlace = {
  label: string
  href: string
  externo?: boolean
}

type Columna = {
  titulo: string
  enlaces: Enlace[]
}

type Red = Enlace & {
  icono: ReactNode
}

// Cada columna del panel derecho: agregar una es sumar un objeto acá.
const columnas: Columna[] = [
  {
    titulo: 'Navegación',
    enlaces: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Sobre mí', href: '#sobre-mi' },
      { label: 'Proyectos', href: '#proyectos' },
      { label: 'Contacto', href: '#contacto' },
    ],
  },
  {
    titulo: 'Contacto',
    enlaces: [
      { label: EMAIL, href: MAILTO },
      { label: 'LinkedIn', href: LINKEDIN, externo: true },
    ],
  },
]

// Si la lista queda vacía, el bloque de redes no se renderiza.
// Los iconos usan currentColor, así toman el color del botón.
const redes: Red[] = [
  {
    label: 'LinkedIn',
    href: LINKEDIN,
    externo: true,
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Correo',
    href: MAILTO,
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
]

/** Atributos para abrir un enlace en otra pestaña. */
function atributosExterno(externo?: boolean) {
  return externo ? { target: '_blank', rel: 'noreferrer' } : {}
}

function Footer() {
  const anio = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.marca}>
            <Brand size="lg" />

            <div className={styles.contacto}>
              <p className={styles.saludo}>¡Hablemos!</p>

              {redes.length > 0 && (
                <ul className={styles.redes}>
                  {redes.map((red) => (
                    <li key={red.label}>
                      <a
                        className={styles.red}
                        href={red.href}
                        aria-label={red.label}
                        title={red.label}
                        {...atributosExterno(red.externo)}
                      >
                        {red.icono}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className={styles.panel}>
            {/* Marca de agua: sólo decorativa */}
            <img className={styles.marcaAgua} src={logo} alt="" width={220} height={220} />

            <nav className={styles.columnas} aria-label="Pie de página">
              {columnas.map((columna) => (
                <div key={columna.titulo} className={styles.columna}>
                  <p className={styles.tituloColumna}>{columna.titulo}</p>
                  <ul className={styles.lista}>
                    {columna.enlaces.map((enlace) => (
                      <li key={enlace.label}>
                        <a
                          className={styles.enlace}
                          href={enlace.href}
                          {...atributosExterno(enlace.externo)}
                        >
                          {enlace.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className={styles.base}>
              <p>
                © {anio} <strong>Tu Marca</strong>. Todos los derechos reservados.
              </p>
              <p>Diseñado y desarrollado con intención.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
