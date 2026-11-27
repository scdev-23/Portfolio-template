import MarcaAgua from '../MarcaAgua/MarcaAgua'
import ProjectCard from '../ProjectCard/ProjectCard'
import SectionTitle from '../SectionTitle/SectionTitle'
import { proyectos } from '../../data/proyectos'
import styles from './Projects.module.css'

function Projects() {
  // El contador sale del array, así no queda desactualizado al sumar un proyecto
  const contador = String(proyectos.length).padStart(2, '0')

  return (
    <section className={styles.section} id="proyectos">
      {/* Manchas de color detrás del grid: le dan algo que refractar al vidrio */}
      <div className={styles.fondo} aria-hidden="true">
        <span className={`${styles.mancha} ${styles.amarillo}`} />
        <span className={`${styles.mancha} ${styles.naranja}`} />
        <span className={`${styles.mancha} ${styles.durazno}`} />
        <span className={`${styles.mancha} ${styles.coral}`} />
        {/* Marca de agua del logo, como en el Footer */}
        <MarcaAgua className={styles.marcaAgua} />
      </div>

      <div className={`container ${styles.contenido}`}>
        <div className={styles.header}>
          <SectionTitle
            numero="02"
            etiqueta="PROYECTOS SELECCIONADOS"
            titulo="Trabajo que une sistemas y personas."
          />
          <p className={styles.contador}>{contador} proyectos</p>
        </div>

        <div className={styles.grid}>
          {proyectos.map((proyecto) => (
            <ProjectCard key={proyecto.id} proyecto={proyecto} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
