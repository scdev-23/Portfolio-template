import logo from '../../assets/logo.svg'
import styles from './Brand.module.css'

/** 👉 El nombre de la marca vive acá (y en el título de index.html).
 *  La primera parte va con el degradé; la segunda, más liviana. */
const NOMBRE = 'TU'
const SUFIJO = 'MARCA'

type Props = {
  /** 'lg' es la versión grande del Footer; por defecto, la del Header. */
  size?: 'md' | 'lg'
}

function Brand({ size = 'md' }: Props) {
  const clase = size === 'lg' ? `${styles.brand} ${styles.lg}` : styles.brand

  return (
    <a className={clase} href="#inicio">
      <img className={styles.symbol} src={logo} alt="" width={34} height={34} />
      <span className={styles.name}>
        <span className={styles.destacado}>{NOMBRE}</span> {SUFIJO}
      </span>
    </a>
  )
}

export default Brand
