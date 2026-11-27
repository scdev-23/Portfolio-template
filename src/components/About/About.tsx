import MarcaAgua from '../MarcaAgua/MarcaAgua'
import SectionTitle from '../SectionTitle/SectionTitle'
import SliderCard from '../SliderCard/SliderCard'
import Tag from '../Tag/Tag'
import { sobreMi } from '../../data/sobreMi'
import styles from './About.module.css'

const especialidades = [
  'Arquitectura escalable',
  'Producto digital',
  'Integración empresarial',
]

function About() {
  return (
    <section className={styles.section} id="sobre-mi">
      <MarcaAgua className={styles.marcaAgua} />

      <div className={`container ${styles.contenido}`}>
        <div className={styles.inner}>
          <div className={styles.encabezado}>
            <SectionTitle
              numero="01"
              etiqueta="SOBRE MÍ"
              titulo="Tecnología con contexto de negocio."
            />
          </div>

          <div className={styles.resumen}>
            <div className={styles.intro}>
              <p className={styles.texto}>
                Escribí acá una presentación breve: qué hacés, para quién y qué
                te diferencia. Dos o tres líneas alcanzan para que se entienda
                tu propuesta.
              </p>

              <ul className={styles.especialidades}>
                {especialidades.map((especialidad) => (
                  <Tag key={especialidad} variante="especialidad">
                    {especialidad}
                  </Tag>
                ))}
              </ul>
            </div>

            <SliderCard
              className={styles.tarjeta}
              eyebrow="Sobre mí"
              label="Más sobre mí"
              slides={sobreMi}
              foto="/img/sobre-mi.svg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
