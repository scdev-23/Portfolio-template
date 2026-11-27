import { useState } from 'react'
import Tag from '../Tag/Tag'
import type { Slide } from '../../data/stack'
import styles from './StackSlider.module.css'

type Props = {
  eyebrow: string
  /** Nombre del carrusel para lectores de pantalla */
  label: string
  slides: Slide[]
}

/** Muestra una lista de slides, uno a la vez, y avanza solo. */
function StackSlider({ eyebrow, label, slides }: Props) {
  const [actual, setActual] = useState(0)

  // La barra del segmento activo se llena con una animación CSS;
  // cuando termina, pasamos al siguiente slide (y del último al primero).
  const siguiente = () => setActual((i) => (i + 1) % slides.length)
  const anterior = () => setActual((i) => (i - 1 + slides.length) % slides.length)

  return (
    <div
      className={styles.slider}
      aria-roledescription="carrusel"
      aria-label={label}
    >
      <div className={styles.header}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <p className={styles.counter}>
          {String(actual + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </p>
      </div>

      {/* Todos los slides ocupan la misma celda: el alto es el del más largo
          y las barras no se mueven al cambiar. Solo el actual se ve. */}
      <div className={styles.slides}>
        {slides.map((item, i) => (
          <div
            key={item.id}
            className={styles.slide}
            data-activo={i === actual}
            aria-hidden={i !== actual}
          >
            <p className={styles.nombre}>{item.nombre}</p>
            <p className={styles.descripcion}>{item.descripcion}</p>
            {item.tecnologias.length > 0 && (
              <ul className={styles.tags}>
                {item.tecnologias.map((tecnologia) => (
                  <Tag key={tecnologia}>{tecnologia}</Tag>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className={styles.controles}>
        <button
          type="button"
          className={styles.flecha}
          aria-label="Anterior"
          onClick={anterior}
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div className={styles.segments}>
          {slides.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={styles.segment}
              aria-label={`Ver ${item.nombre}`}
              aria-current={i === actual}
              onClick={() => setActual(i)}
            >
              <span
                className={`${styles.fill} ${i < actual ? styles.done : ''}`}
                data-activo={i === actual}
                onAnimationEnd={i === actual ? siguiente : undefined}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.flecha}
          aria-label="Siguiente"
          onClick={siguiente}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </div>
  )
}

export default StackSlider
