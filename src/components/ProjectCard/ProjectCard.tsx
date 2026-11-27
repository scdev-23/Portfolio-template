import ArrowUpRight from '../ArrowUpRight/ArrowUpRight'
import ImageSlider from '../ImageSlider/ImageSlider'
import Tag from '../Tag/Tag'
import type { Proyecto } from '../../data/proyectos'
import styles from './ProjectCard.module.css'

type Props = {
  proyecto: Proyecto
}

function ProjectCard({ proyecto }: Props) {
  return (
    <article className={styles.card}>
      {/* Primera slide: la tarjeta de siempre. Después, las capturas. */}
      <ImageSlider
        className={styles.slider}
        images={proyecto.imagenes ?? []}
        label={`Capturas de ${proyecto.titulo}`}
        titulo={proyecto.titulo}
      >
        {/* El nombre ya está al lado: el logo es decorativo */}
        <div className={styles.empresa}>
          <div className={styles.iconBox}>
            <img className={styles.logo} src={proyecto.icono} alt="" width={64} height={64} />
          </div>
          <p className={styles.cliente}>{proyecto.cliente}</p>
        </div>

        <div className={styles.content}>
          <h3 className={styles.titulo}>{proyecto.titulo}</h3>
          <p className={styles.descripcion}>{proyecto.descripcion}</p>
        </div>

        <ul className={styles.tags}>
          {proyecto.tecnologias.map((tecnologia) => (
            <Tag key={tecnologia}>{tecnologia}</Tag>
          ))}
        </ul>

        {proyecto.href && (
          <a className={styles.link} href={proyecto.href}>
            Ver caso
            <ArrowUpRight size={15} />
          </a>
        )}
      </ImageSlider>
    </article>
  )
}

export default ProjectCard
