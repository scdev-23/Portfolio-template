/** Un slide de StackSlider: sirve para el stack del Hero y para Sobre mí */
export type Slide = {
  id: string
  nombre: string
  descripcion: string
  tecnologias: string[]
}

// 👉 Agrupá tu stack por área. Cada objeto es un slide del Hero.
export const areas: Slide[] = [
  {
    id: 'frontend',
    nombre: 'Frontend',
    descripcion: 'Interfaces rápidas, accesibles y fáciles de mantener.',
    tecnologias: ['React', 'TypeScript', 'Vite', 'CSS Modules'],
  },
  {
    id: 'backend',
    nombre: 'Backend',
    descripcion: 'APIs y servicios preparados para escalar.',
    tecnologias: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'mobile',
    nombre: 'Mobile',
    descripcion: 'Apps que funcionan aunque no haya conexión.',
    tecnologias: ['Ionic', 'Angular', 'IndexedDB'],
  },
]
