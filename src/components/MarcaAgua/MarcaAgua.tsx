import logo from '../../assets/logo.svg'
import styles from './MarcaAgua.module.css'

type Props = {
  /** Clase de la sección que la usa: define posición y tamaño. */
  className?: string
}

/** Logo grande y tenue de fondo. Es sólo decorativo.
 *  La sección que la usa necesita position: relative, y su contenido
 *  position: relative para quedar por encima. */
function MarcaAgua({ className = '' }: Props) {
  return (
    <img
      className={`${styles.marcaAgua} ${className}`}
      src={logo}
      alt=""
      aria-hidden="true"
      width={420}
      height={420}
    />
  )
}

export default MarcaAgua
