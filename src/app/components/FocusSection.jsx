'use client'
import { useTranslate } from './LanguageProvider'
import Image from 'next/image'

const focusAreas = [
  {
    number: '01',
    title: 'Engenharia',
    icon: '/images/lary/microsservicos-noite.svg',
    color: 'orange',
    description:
      'Meu foco é backend, e também sou desenvolvedora full stack. A experiência com diferentes camadas amplia minha visão de como os sistemas se conectam. Trabalho com Java, Golang e Kotlin em sistemas de larga escala.'
  },
  {
    number: '02',
    title: 'Palestras',
    icon: '/images/lary/palestra-creme.svg',
    color: 'pink',
    description:
      'Conteúdo técnico e de carreira em conferências e eventos universitários, de arquitetura Java a inclusão e acessibilidade.'
  },
  {
    number: '03',
    title: 'Comunidade',
    icon: '/images/lary/comunidade-creme.svg',
    color: 'purple',
    description:
      'Também me voluntario para contribuir com comunidades em eventos, compartilhar aprendizados e aproximar mais pessoas da tecnologia.'
  },
  {
    number: '04',
    title: 'Mentoria',
    icon: '/images/lary/jornada-creme.svg',
    color: 'blue',
    description:
      'Já trabalho com mentoria através da ONG Instituto Joule.',
    link: { href: 'https://institutojoule.org/instituto', label: 'Conheça o Instituto Joule' }
  }
]

export default function FocusSection() {
  const t = useTranslate()
  return (
    <section className="section focus-section" id="areas">
      <p className="eyebrow">{t('Áreas')}</p>
      <h2>{t('Onde eu atuo')}</h2>
      <div className="focus-grid">
        {focusAreas.map(area => (
          <article
            className={`focus-item${area.next ? ' focus-next' : ''}`}
            key={area.number}
          >
            <span
              className={`focus-icon focus-icon-${area.color}`}
              aria-hidden="true"
            >
              <Image
                src={area.icon}
                alt=""
                width={60}
                height={60}
                sizes="60px"
              />
            </span>
            <span className="focus-number">
              {area.number}
            </span>
            <h3>{t(area.title)}</h3>
            <p>{t(area.description)}</p>
            {area.link && (
              <a className="focus-link" href={area.link.href} target="_blank" rel="noreferrer">
                {t(area.link.label)} ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
