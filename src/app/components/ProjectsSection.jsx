'use client'
import { useTranslate } from './LanguageProvider'

const projects = [
  {
    id: 'projeto-devfest',
    title: 'Código que fala',
    context: 'Palestra · DevFest São Paulo 2026',
    problem:
      'Como aplicar observabilidade para entender o que acontece em produção, sem depender de uma ferramenta específica?',
    work: 'Criei a palestra, os slides e uma demo que simula o reembolso antes e depois de separar regra de negócio tratada de falha a investigar.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Observabilidade'],
    links: [
      {
        label: 'Slides',
        href: 'https://eu-larissasouza.github.io/devfest2026-codigo-que-fala/'
      },
      {
        label: 'Demo',
        href: 'https://eu-larissasouza.github.io/devfest2026-codigo-que-fala/demo.html'
      },
      {
        label: 'Código',
        href: 'https://github.com/eu-larissasouza/devfest2026-codigo-que-fala'
      }
    ]
  },
  {
    id: 'projeto-tdc',
    title: 'Uma feature, quatro microsserviços',
    context: 'Palestra · TDC São Paulo 2026',
    problem:
      'Como entregar uma funcionalidade que atravessa vários serviços em um ecossistema Java de alta escala?',
    work: 'Criei a palestra, os slides e uma demo sobre Server-Driven UI, programação reativa e o paralelismo com Mono.zip.',
    tech: ['Java', 'Programação reativa', 'Server-Driven UI'],
    links: [
      {
        label: 'Slides',
        href: 'https://eu-larissasouza.github.io/tdc2026-uma-feature-4-microsservicos/'
      },
      {
        label: 'Demo',
        href: 'https://eu-larissasouza.github.io/tdc2026-uma-feature-4-microsservicos/demo-mono-zip'
      },
      {
        label: 'Código',
        href: 'https://github.com/eu-larissasouza/tdc2026-uma-feature-4-microsservicos'
      }
    ]
  }
]

export default function ProjectsSection() {
  const t = useTranslate()
  return (
    <section className="section projects-section" id="projetos">
      <p className="eyebrow">{t('Projetos')}</p>
      <h2>{t('O que eu construí')}</h2>
      {/* TODO: Avaliar um carrossel quando houver mais cases. */}
      <div className="project-grid">
        {projects.map(project => (
          <article className="project-card" id={project.id} key={project.title}>
            <p className="project-context">{t(project.context)}</p>
            <h3>{t(project.title)}</h3>
            <p>
              <strong>{t('Problema')}:</strong> {t(project.problem)}
            </p>
            <p>
              <strong>{t('O que eu fiz')}:</strong> {t(project.work)}
            </p>
            <ul className="project-tech">
              {project.tech.map(item => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
            <div className="project-links">
              {project.links.map(link => (
                <a
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t(link.label)} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
