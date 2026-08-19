/**
 * EQUIPE — arquivo central para editar os integrantes.
 *
 * Para trocar a foto: informe a URL (ou caminho importado) no campo `photo`.
 * Enquanto `photo` estiver vazio, é exibido um placeholder elegante
 * com as iniciais do nome.
 */
export interface TeamMember {
  id: string
  name: string
  role: string
  description: string
  /** URL da foto (pode ser um import: photo: minhaFoto). Deixe vazio para usar o placeholder. */
  photo?: string
}

export const team: TeamMember[] = [
  {
    id: 'joao',
    name: 'João',
    role: 'Estratégia & Marketing',
    description:
      'Responsável pelo planejamento estratégico, posicionamento e desenvolvimento de campanhas digitais.',
    // photo: 'https://...', // ← adicione a URL da foto aqui
  },
  {
    id: 'nunez',
    name: 'Nunez',
    role: 'Tecnologia & Desenvolvimento',
    description:
      'Atua no desenvolvimento de sites, soluções digitais e implementação de novas tecnologias.',
    // photo: 'https://...',
  },
  {
    id: 'pedro',
    name: 'Pedro',
    role: 'Performance & Criativos',
    description:
      'Focado em anúncios, criativos e estratégias para melhorar aquisição e conversão.',
    // photo: 'https://...',
  },
]
