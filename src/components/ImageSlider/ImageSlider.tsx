import { useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode, TouchEvent } from 'react'
import styles from './ImageSlider.module.css'

export type Imagen = {
  src: string
  alt: string
  /** Qué parte se ve al llenar el recuadro (object-position). Por defecto, 'left center'. */
  posicion?: string
}

type Props = {
  /** Primera slide: el contenido de siempre (texto, ícono, etc.) */
  children: ReactNode
  /** Slides siguientes: cubren todo el recuadro */
  images: Imagen[]
  /** Nombre del carrusel para lectores de pantalla */
  label: string
  /** Se muestra arriba de las imágenes para saber de qué son */
  titulo?: string
  className?: string
}

// Distancia mínima en px para que un deslizamiento cuente como swipe
const UMBRAL_SWIPE = 40

/** Muestra el contenido y después las imágenes, sin autoplay:
    se cambia con flechas, barras, teclado o swipe.
    Tocando una imagen se abre ampliada. */
function ImageSlider({ children, images, label, titulo, className = '' }: Props) {
  const [actual, setActual] = useState(0)
  const inicioToque = useRef<{ x: number; y: number } | null>(null)
  const visor = useRef<HTMLDialogElement>(null)

  // La slide 0 es el contenido; de la 1 en adelante, las imágenes
  const total = images.length + 1
  const hayVarias = total > 1
  const imagenActual = images[actual - 1]

  const siguiente = () => setActual((i) => (i + 1) % total)
  const anterior = () => setActual((i) => (i - 1 + total) % total)

  // En el visor solo se recorren las imágenes (1..n), sin pasar por el contenido
  const siguienteImagen = () => setActual((i) => (i % images.length) + 1)
  const anteriorImagen = () =>
    setActual((i) => ((i - 2 + images.length) % images.length) + 1)

  const alTocar = (e: TouchEvent) => {
    const toque = e.touches[0]
    inicioToque.current = { x: toque.clientX, y: toque.clientY }
  }

  // Solo cuenta si el gesto es más horizontal que vertical: así no traba el scroll
  const alSoltar = (e: TouchEvent, adelante: () => void, atras: () => void) => {
    if (!inicioToque.current) return
    const toque = e.changedTouches[0]
    const dx = toque.clientX - inicioToque.current.x
    const dy = toque.clientY - inicioToque.current.y
    inicioToque.current = null
    if (Math.abs(dx) < UMBRAL_SWIPE || Math.abs(dx) < Math.abs(dy)) return
    if (dx < 0) adelante()
    else atras()
  }

  const alPresionarTecla = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') siguiente()
    if (e.key === 'ArrowLeft') anterior()
  }

  // El visor está dentro del slider en el DOM: sus eventos no deben llegar
  // a los handlers del slider, o se movería dos veces
  const alPresionarTeclaVisor = (e: KeyboardEvent) => {
    e.stopPropagation()
    if (e.key === 'ArrowRight') siguienteImagen()
    if (e.key === 'ArrowLeft') anteriorImagen()
  }

  const ampliar = () => visor.current?.showModal()
  const cerrar = () => visor.current?.close()

  return (
    <div
      className={`${styles.slider} ${className}`}
      data-foto={actual > 0}
      aria-roledescription="carrusel"
      aria-label={label}
      {...(hayVarias && {
        onTouchStart: alTocar,
        onTouchEnd: (e: TouchEvent) => alSoltar(e, siguiente, anterior),
        onKeyDown: alPresionarTecla,
      })}
    >
      {/* inert: lo que no se ve tampoco se puede enfocar */}
      <div className={styles.portada} data-activo={actual === 0} inert={actual !== 0}>
        {children}
      </div>

      {/* La imagen llena el recuadro; entera se ve en el visor */}
      {images.map((imagen, i) => (
        <div
          key={`${imagen.src}-${i}`}
          className={styles.foto}
          data-activo={i + 1 === actual}
          inert={i + 1 !== actual}
        >
          <button
            type="button"
            className={styles.ampliar}
            aria-label={`Ampliar imagen ${i + 1} de ${images.length}`}
            onClick={ampliar}
          >
            <img
              className={styles.imagen}
              src={imagen.src}
              alt={imagen.alt}
              style={imagen.posicion ? { objectPosition: imagen.posicion } : undefined}
              loading="lazy"
              draggable={false}
            />
          </button>
        </div>
      ))}

      {/* Decorativo para lectores de pantalla: el título ya está en la portada */}
      {titulo && actual > 0 && (
        <p className={styles.titulo} aria-hidden="true">
          {titulo}
        </p>
      )}

      {hayVarias && (
        <>
          <p className={styles.counter}>
            {String(actual + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>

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
              {Array.from({ length: total }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={styles.segment}
                  aria-label={i === 0 ? 'Ver descripción' : `Ver imagen ${i} de ${images.length}`}
                  aria-current={i === actual}
                  onClick={() => setActual(i)}
                >
                  {/* En la última imagen la barra se llena con una animación CSS
                      (como en StackSlider); al terminar, vuelve a la portada */}
                  <span
                    className={styles.fill}
                    data-lleno={i <= actual}
                    data-volviendo={i === actual && i === total - 1}
                    onAnimationEnd={i === total - 1 ? () => setActual(0) : undefined}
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
        </>
      )}

      {/* Visor: <dialog> nativo, así Esc, el foco y el fondo los maneja el navegador.
          Tocar fuera de la imagen lo cierra. */}
      {images.length > 0 && (
        <dialog
          ref={visor}
          className={styles.visor}
          aria-label={`${titulo ?? label}: imagen ampliada`}
          onClick={(e) => e.target === e.currentTarget && cerrar()}
          onKeyDown={alPresionarTeclaVisor}
          onTouchStart={(e) => {
            e.stopPropagation()
            alTocar(e)
          }}
          onTouchEnd={(e) => {
            e.stopPropagation()
            alSoltar(e, siguienteImagen, anteriorImagen)
          }}
        >
          <div className={styles.visorBarra}>
            {titulo && <p className={styles.visorTitulo}>{titulo}</p>}
            {images.length > 1 && (
              <p className={styles.visorContador}>
                {actual} / {images.length}
              </p>
            )}
            <button
              type="button"
              className={styles.flecha}
              aria-label="Cerrar"
              onClick={cerrar}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          {imagenActual && (
            <img
              key={imagenActual.src + actual}
              className={styles.visorImagen}
              src={imagenActual.src}
              alt={imagenActual.alt}
              draggable={false}
            />
          )}

          {images.length > 1 && (
            <>
              <button
                type="button"
                className={`${styles.flecha} ${styles.visorFlecha} ${styles.visorAnterior}`}
                aria-label="Imagen anterior"
                onClick={anteriorImagen}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                type="button"
                className={`${styles.flecha} ${styles.visorFlecha} ${styles.visorSiguiente}`}
                aria-label="Imagen siguiente"
                onClick={siguienteImagen}
              >
                <span aria-hidden="true">›</span>
              </button>
            </>
          )}
        </dialog>
      )}
    </div>
  )
}

export default ImageSlider
