import styles from './Tag.module.css'

type Props = {
  children: string
  /**
   * 'tecnologia' es la píldora chica con borde de las tarjetas de proyecto.
   * 'especialidad' es la más grande y sin borde de la sección Sobre mí.
   */
  variante?: 'tecnologia' | 'especialidad'
}

function Tag({ children, variante = 'tecnologia' }: Props) {
  return <li className={`${styles.tag} ${styles[variante]}`}>{children}</li>
}

export default Tag
