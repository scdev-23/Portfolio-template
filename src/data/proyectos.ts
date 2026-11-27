import clienteA from '../assets/logos/cliente-a.svg'
import clienteB from '../assets/logos/cliente-b.svg'
import clienteC from '../assets/logos/cliente-c.svg'
import clienteD from '../assets/logos/cliente-d.svg'
import type { Imagen } from '../components/ImageSlider/ImageSlider'

export type Proyecto = {
  id: string
  titulo: string
  descripcion: string
  tecnologias: string[]
  /** Logo del cliente: va en el recuadro de arriba de la tarjeta */
  icono: string
  /** Nombre del cliente: se muestra al lado del logo */
  cliente: string
  /** Capturas del slider de la tarjeta. Con una sola, no se muestran controles. */
  imagenes?: Imagen[]
  /**
   * Adónde lleva el "Ver caso" de la tarjeta.
   * Si se omite, la tarjeta no muestra el enlace.
   */
  href?: string
}

// 👉 Proyectos de ejemplo con clientes ficticios. Reemplazalos por los tuyos:
//    - Logos en src/assets/logos/ (se importan arriba)
//    - Capturas en public/img/... (se referencian con ruta absoluta: '/img/...')

const captura = (titulo: string, archivo: string, n: number, total: number, posicion?: string): Imagen => ({
  src: `/img/proyectos/${archivo}.svg`,
  alt: `${titulo}: captura ${n} de ${total}`,
  ...(posicion ? { posicion } : {}),
})

export const proyectos: Proyecto[] = [
  {
    id: 'panel-de-gestion',
    titulo: 'Panel de Gestión',
    descripcion:
      'Dashboard empresarial para seguir indicadores, operaciones y pagos en tiempo real.',
    tecnologias: ['React', 'TypeScript', 'Node.js'],
    icono: clienteA,
    cliente: 'Empresa Ejemplo',
    imagenes: [
      captura('Panel de Gestión', 'dashboard', 1, 3),
      captura('Panel de Gestión', 'tabla', 2, 3),
      captura('Panel de Gestión', 'formulario', 3, 3),
    ],
    // Con href, la tarjeta muestra el enlace "Ver caso"
    href: '#',
  },
  {
    id: 'app-offline',
    titulo: 'App Mobile Offline',
    descripcion:
      'App para cargar datos en campo sin conexión, que sincroniza al recuperar señal.',
    tecnologias: ['Ionic', 'Angular', 'IndexedDB'],
    icono: clienteB,
    cliente: 'Cliente Demo',
    // Capturas de celular (verticales): se anclan arriba para que se vea el encabezado
    imagenes: [
      captura('App Mobile Offline', 'movil-login', 1, 3, 'center top'),
      captura('App Mobile Offline', 'movil-lista', 2, 3, 'center top'),
      captura('App Mobile Offline', 'movil-formulario', 3, 3, 'center top'),
    ],
  },
  {
    id: 'portal-web',
    titulo: 'Portal Web',
    descripcion:
      'Portal donde los usuarios gestionan su información, integrado a otros sistemas por API.',
    tecnologias: ['PHP', 'JavaScript', 'SQL'],
    icono: clienteC,
    cliente: 'Acme S.A.',
    imagenes: [
      captura('Portal Web', 'tabla-alt', 1, 3),
      captura('Portal Web', 'dashboard-alt', 2, 3),
      captura('Portal Web', 'formulario-alt', 3, 3),
    ],
  },
  {
    id: 'sistema-escritorio',
    titulo: 'Sistema de Escritorio',
    descripcion:
      'Programa para la gestión diaria de un comercio, con base de datos centralizada.',
    tecnologias: ['.NET', 'SQL Server'],
    icono: clienteD,
    cliente: 'Comercio Ficticio',
    // Sin "imagenes": la tarjeta se muestra sin slider
  },
]
