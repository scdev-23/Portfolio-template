import styles from './SectionTitle.module.css'

type Props = {
  /** El "02" de "02 / PROYECTOS SELECCIONADOS". */
  numero: string
  etiqueta: string
  titulo: string
}

function SectionTitle({ numero, etiqueta, titulo }: Props) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.eyebrow}>
        {numero} / {etiqueta}
      </p>
      <h2 className={styles.titulo}>{titulo}</h2>
    </div>
  )
}

export default SectionTitle
