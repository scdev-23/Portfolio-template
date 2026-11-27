import Button from '../Button/Button'
import { MAILTO } from '../../data/contacto'
import styles from './Contact.module.css'

function Contact() {
  return (
    <section className={styles.section} id="contacto">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.mensaje}>
            <p className={styles.eyebrow}>03 / CONTACTO</p>
            <h2 className={styles.titulo}>¿Construimos algo que importe?</h2>
            <p className={styles.descripcion}>
              Hablemos de tu próximo producto, integración o desafío técnico.
            </p>
          </div>

          <Button href={MAILTO}>Enviar un correo</Button>
        </div>
      </div>
    </section>
  )
}

export default Contact
