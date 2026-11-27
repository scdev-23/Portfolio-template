import MarcaAgua from '../MarcaAgua/MarcaAgua'
import Button from '../Button/Button'
import SliderCard from '../SliderCard/SliderCard'
import { areas } from '../../data/stack'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} id="inicio">
      <MarcaAgua className={styles.marcaAgua} />

      <div className={`container ${styles.contenido}`}>
        <div className={styles.inner}>
          <div className={styles.content}>
            <p className={styles.badge}>
              <span className={styles.dot} aria-hidden="true" />
              Disponible para nuevos proyectos
            </p>

            <h1 className={styles.title}>
              Desarrollo de soluciones empresariales y aplicaciones
              escalables
            </h1>

            <p className={styles.description}>
              Transformo retos complejos en productos digitales claros, robustos
              y preparados para crecer.
            </p>

            <div className={styles.actions}>
              <Button href="#proyectos">Ver proyectos</Button>
              <Button href="#sobre-mi" variante="secundario">
                Sobre mí
              </Button>
            </div>
          </div>

          <SliderCard
            className={styles.visualWrap}
            eyebrow="Stack"
            label="Stack tecnológico por área"
            slides={areas}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
