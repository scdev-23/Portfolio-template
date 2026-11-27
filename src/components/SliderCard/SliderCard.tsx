import StackSlider from '../StackSlider/StackSlider'
import atom from '../../assets/atom.svg'
import type { Slide } from '../../data/stack'
import styles from './SliderCard.module.css'

type Props = {
  eyebrow: string
  /** Nombre del carrusel para lectores de pantalla */
  label: string
  slides: Slide[]
  /** Foto de fondo: si está, reemplaza al átomo y el texto pasa a claro */
  foto?: string
  className?: string
}

/** Recuadro de vidrio con el átomo de fondo y un slider adentro. */
function SliderCard({ eyebrow, label, slides, foto, className = '' }: Props) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      {/* Manchas de color detrás del recuadro: le dan algo que refractar al vidrio */}
      <div className={styles.fondo} aria-hidden="true">
        <span className={`${styles.mancha} ${styles.coral}`} />
        <span className={`${styles.mancha} ${styles.amarillo}`} />
        <span className={`${styles.mancha} ${styles.durazno}`} />
      </div>

      <div className={`${styles.visual} ${foto ? styles.conFoto : ''}`}>
        {/* Foto y átomo son decorativos: se ocultan a lectores de pantalla */}
        {foto ? (
          <img className={styles.foto} src={foto} alt="" aria-hidden="true" />
        ) : (
          <img
            className={styles.atom}
            src={atom}
            alt=""
            width={260}
            height={260}
            aria-hidden="true"
          />
        )}
        <StackSlider eyebrow={eyebrow} label={label} slides={slides} />
      </div>
    </div>
  )
}

export default SliderCard
