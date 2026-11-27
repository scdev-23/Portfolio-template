type Props = {
  /** Lado del icono en px. 16 en los botones del hero, 15 en las tarjetas. */
  size?: number
}

/**
 * Icono "arrow-up-right" exportado del diseño.
 * El trazo usa currentColor, así toma el color del texto que lo acompaña
 * (blanco en el botón primario, #11131a en el secundario).
 */
function ArrowUpRight({ size = 16 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M11.3328 11.3328V4.6672H4.6672M11.3328 4.6672L4.6672 11.3328"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default ArrowUpRight
