import ArrowUpRight from '../ArrowUpRight/ArrowUpRight'
import styles from './Button.module.css'

type Props = {
  children: string
  href: string
  variante?: 'primario' | 'secundario'
}

function Button({ children, href, variante = 'primario' }: Props) {
  return (
    <a className={`${styles.button} ${styles[variante]}`} href={href}>
      {children}
      <ArrowUpRight />
    </a>
  )
}

export default Button
