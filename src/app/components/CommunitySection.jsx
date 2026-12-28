'use client'
import { useTranslate } from './LanguageProvider'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { PhotoIcon } from '@heroicons/react/24/outline'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

const moments = [
  {
    title: 'DEV.to',
    year: 'Construção contínua',
    role: 'Escrita técnica · Engenharia de software',
    heading: 'Cases, experiências e aprendizados técnicos',
    summary:
      'Um espaço em construção para aprofundar os temas que levo às palestras.',
    description:
      'Quero compartilhar versões mais técnicas dos cases, experiências relevantes para a comunidade e dicas ou aprendizados de livros técnicos.',
    topics: ['Cases de palestras', 'Experiências técnicas', 'Livros técnicos'],
    image: '/images/lary/setup-devto.jpg',
    alt: 'Meu setup de trabalho com notebook, teclado e iluminação roxa',
    imageCaption: 'Meu espaço de escrita',
    links: [
      {
        label: 'Ler artigo',
        href: 'https://dev.to/larysouza/uma-feature-quatro-microsservicos-o-que-um-bug-com-monozip-me-ensinou-sobre-autonomia-e-33a5'
      },
      {
        label: 'Ver perfil no DEV.to',
        href: 'https://dev.to/larysouza'
      }
    ],
    color: 'orange'
  },
  {
    title: 'DevFest São Paulo 2026',
    year: 'Novembro de 2026',
    role: 'Palestrante',
    heading: 'Código que fala',
    summary: 'GDG Cloud São Paulo · FIAP Paulista',
    description:
      'Falei sobre observabilidade na prática, sem jargão e sem depender de ferramenta, a partir de um caso de falha em um fluxo de reembolso.',
    topics: ['Observabilidade', 'Logs', 'Métricas', 'Alertas'],
    image: '/images/lary/devfest2026-palestra.jpg',
    alt: 'Lary Souza palestrando no DevFest São Paulo 2026',
    links: [{ label: 'Ver o projeto', href: '#projeto-devfest' }],
    color: 'pink'
  },
  {
    title: 'TDC São Paulo 2026',
    year: 'Setembro de 2026',
    role: 'Palestrante | Painelista',
    heading: 'Uma feature, quatro microsserviços',
    summary: 'Trilha Arquitetura Java · The Developer’s Conference',
    description:
      'Além da palestra, integrei o painel “Arquitetura Java em Tempos de IA: fundamentos, contexto e decisões que ainda importam”. Entre palestras, revi pessoas queridas e fiz novas conexões.',
    topics: ['SDUI', 'Java', 'Programação reativa', 'Feature flag'],
    image: '/images/lary/TDCSP2026_palestra.jpg',
    alt: 'Lary Souza participando do painel no TDC São Paulo 2026',
    links: [{ label: 'Ver o projeto', href: '#projeto-tdc' }],
    color: 'purple'
  },
  {
    title: 'TDC São Paulo 2025',
    year: 'Setembro de 2025',
    role: 'Painelista',
    heading:
      'Além da sala de aula: como a comunidade tech transforma a jornada universitária',
    summary: 'Community Lounge · The Developer’s Conference',
    description:
      'Conversei sobre como as comunidades tech podem apoiar a jornada de estudantes universitários.',
    topics: ['Comunidade tech', 'Universidade', 'Carreira'],
    image: '/images/lary/TDC2025-Painel.jpg',
    alt: 'Lary Souza participando do painel no TDC São Paulo 2025',
    links: [
      {
        label: 'Registro no LinkedIn',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7377368037416460289/'
      }
    ],
    color: 'blue'
  },
  {
    title: 'IWD São Paulo 2025',
    year: 'Abril de 2025',
    role: 'Voluntária · Social Media · GDG São Paulo',
    heading: 'IWD São Paulo: Redefinir o possível',
    summary: 'Cobertura e conteúdo em tempo real para a comunidade.',
    description:
      'Atuei como voluntária nas mídias sociais do GDG São Paulo, registrando momentos e editando vídeos em tempo real durante o IWD São Paulo 2025.',
    topics: ['Voluntariado', 'Comunicação', 'Comunidade'],
    image: '/images/lary/IWD2025-FotoOficial.png',
    alt: 'Foto oficial do IWD São Paulo 2025, com a comunidade reunida',
    links: [
      {
        label: 'Registro no LinkedIn',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7316176871044341762/'
      }
    ],
    color: 'yellow'
  },
  {
    title: 'COMPWEEK · UNASP 2024',
    year: 'Outubro de 2024',
    role: 'Palestrante',
    heading: 'Codificando um mundo melhor',
    summary:
      'O papel de quem desenvolve na criação de tecnologia mais inclusiva.',
    description:
      'Falei sobre como criar soluções mais inclusivas e acessíveis, inclusive para pessoas com deficiências auditivas ou visuais. Depois da palestra, estudantes me procuraram para conversar sobre um projeto de inclusão na faculdade.',
    topics: ['Inclusão', 'Acessibilidade', 'Carreira'],
    image: '/images/lary/Compweek-Palestra.png',
    alt: 'Lary Souza palestrando na COMPWEEK 2024',
    links: [
      {
        label: 'Palestra no Canva',
        href: 'https://canva.link/hju5c369c8g0yv0'
      },
      {
        label: 'Registro no LinkedIn',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7253436810142380032/'
      },
      {
        label: 'Comunidade 7tech',
        href: 'https://www.linkedin.com/company/comunidade7tech/'
      },
      {
        label: 'Italo Gabriel',
        href: 'https://www.linkedin.com/in/italogabrielcs/'
      }
    ],
    color: 'orange'
  },
  {
    title: 'Campus Party 16 · CPBR16',
    year: 'Julho de 2024',
    role: 'Voluntária · GDG São Paulo · Palco Dev',
    heading: 'Comunidade em movimento no Palco Dev',
    summary:
      'Apoio à comunidade GDG São Paulo durante a Campus Party Brasil 16.',
    description:
      'No Palco Dev, apresentei palestrantes ao público, registrei fotos e vídeos e ajudei a acompanhar as transmissões ao vivo no canal da comunidade.',
    topics: ['Voluntariado', 'GDG São Paulo', 'Palco Dev'],
    image: '/images/lary/PalcoDev-CampusParty.jpg',
    alt: 'Lary Souza no Palco Dev durante a Campus Party 16',
    links: [
      {
        label: 'Registro na Campus Party',
        href: 'https://pt.linkedin.com/feed/update/urn:li:activity:7221277205836812289/'
      },
      {
        label: 'Meu primeiro painel',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7217185799648251904/'
      }
    ],
    color: 'pink'
  }
]

const eventPhotos = [
  {
    src: '/images/lary/event-awsome-women.jpg',
    alt: 'Lary Souza de rosa com amigas no AWSome Women Community',
    caption: 'AWSome Women Community'
  },
  {
    src: '/images/lary/event-web-summit.jpg',
    alt: 'Conversa no palco do Web Summit',
    caption: 'Web Summit'
  },
  {
    src: '/images/lary/event-meli.jpg',
    alt: 'Grupo reunido em frente ao palco do MELI Celebra',
    caption: 'MELI Celebra'
  },
  {
    src: '/images/lary/event-fiap-next.jpg',
    alt: 'Quatro mulheres em frente ao painel Feel the Future',
    caption: 'FIAP · Next'
  }
]

export default function CommunitySection() {
  const t = useTranslate()
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const activeMomentRef = useRef(null)
  const shouldScrollToMomentRef = useRef(false)

  useEffect(() => {
    if (!shouldScrollToMomentRef.current) return

    shouldScrollToMomentRef.current = false
    const activeMoment = activeMomentRef.current
    if (!activeMoment) return

    const scrollToActiveMoment = () => {
      const stickyHeaderHeight =
        document.querySelector('.topbar')?.getBoundingClientRect().height ?? 0
      const targetTop =
        window.scrollY +
        activeMoment.getBoundingClientRect().top -
        stickyHeaderHeight -
        10

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth'
      })
    }
    const activeCard = activeMoment.closest('.event-card')

    if (!activeCard) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollToActiveMoment)
      })
      return
    }

    const handleTransitionEnd = event => {
      if (event.target === activeCard && event.propertyName === 'transform') {
        window.clearTimeout(fallbackTimeout)
        activeCard.removeEventListener('transitionend', handleTransitionEnd)
        scrollToActiveMoment()
      }
    }
    const fallbackTimeout = window.setTimeout(() => {
      activeCard.removeEventListener('transitionend', handleTransitionEnd)
      scrollToActiveMoment()
    }, 500)

    activeCard.addEventListener('transitionend', handleTransitionEnd)

    return () => {
      window.clearTimeout(fallbackTimeout)
      activeCard.removeEventListener('transitionend', handleTransitionEnd)
    }
  }, [active])

  const selectMoment = index => {
    if (index === active) return

    shouldScrollToMomentRef.current = true
    setExpanded(false)
    setActive(index)
  }

  const changeMoment = direction => {
    selectMoment((active + direction + moments.length) % moments.length)
  }

  return (
    <>
      <section className="section stages-section" id="palestras">
        <p className="eyebrow">{t('Palcos e bastidores')}</p>
        <h2>{t('Onde compartilho e aprendo')}</h2>
        <p className="stages-lede">
          {t(
            'Selecione um evento para explorar fotos, materiais e registros disponíveis.'
          )}
        </p>
        <div
          className="event-stack"
          style={{ '--event-count': moments.length }}
          aria-label={t('Momentos em palestras e comunidade')}
        >
          {moments.map((item, index) => {
            const distance = (index - active + moments.length) % moments.length
            const isActive = distance === 0

            return (
              <article
                className={`event-card event-${item.color}${isActive ? ' is-front' : ''}`}
                key={item.title}
                style={{
                  '--distance': distance,
                  '--layer': moments.length - distance
                }}
              >
                <button
                  className="event-tab"
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`${t('Ver momento')}: ${item.title}`}
                  onClick={() => selectMoment(index)}
                >
                  <span>{item.title}</span>
                  <small>{t(item.year)}</small>
                </button>
                {isActive && (
                  <div className={`event-body${expanded ? ' is-expanded' : ''}`}>
                    <div className="event-copy" ref={activeMomentRef}>
                      <p className="event-kicker">
                        {item.title} <span>{item.year}</span>
                      </p>
                      <p className="event-role">{t(item.role)}</p>
                      <h3>{t(item.heading)}</h3>
                      <p className="event-summary">{t(item.summary)}</p>
                      <p className="event-description">{t(item.description)}</p>
                      <ul className="topic-list" aria-label={t('Temas')}>
                        {item.topics.map(topic => (
                          <li key={topic}>{t(topic)}</li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        className="event-more"
                        aria-expanded={expanded}
                        onClick={() => setExpanded(!expanded)}
                      >
                        {t(expanded ? 'Ver menos' : 'Ver mais')}
                      </button>
                      {item.links && (
                        <div>
                          <p className="event-links-label">
                            {t('Materiais e registros')}
                          </p>
                          <div className="event-links">
                            {item.links.map(link => (
                              <a
                                className="button button-primary"
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith('#') ? undefined : '_blank'}
                                rel="noreferrer"
                              >
                                {t(link.label)}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {item.image ? (
                      <figure
                        className={`event-media${item.imageCaption ? ' event-media--portrait' : ''}`}
                      >
                        <Image
                          src={item.image}
                          alt={t(item.alt)}
                          fill
                          sizes="(max-width: 820px) 100vw, 38vw"
                        />
                        {item.imageCaption && (
                          <figcaption className="event-media-caption">
                            {t(item.imageCaption)}
                          </figcaption>
                        )}
                      </figure>
                    ) : (
                      <figure
                        className="event-media event-photo-slot"
                        role="img"
                        aria-label={`${t(item.visualCaption || 'Espaço reservado para foto')}: ${item.title}`}
                      >
                        {item.visualLabel ? (
                          <strong className="event-platform-mark">
                            {item.visualLabel}
                          </strong>
                        ) : (
                          <PhotoIcon aria-hidden="true" />
                        )}
                        <figcaption>
                          <span>
                            {t(item.visualCaption || 'Registro visual')}
                          </span>
                          <strong>{item.title}</strong>
                        </figcaption>
                      </figure>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
        <div className="event-controls">
          <p>{t('Um pouco do que construí e aprendi em cada encontro.')}</p>
          <div className="event-pager">
            <button
              type="button"
              aria-label={t('Momento anterior')}
              onClick={() => changeMoment(-1)}
            >
              <ChevronLeftIcon />
            </button>
            <span aria-live="polite">
              {String(active + 1).padStart(2, '0')} /{' '}
              {String(moments.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label={t('Próximo momento')}
              onClick={() => changeMoment(1)}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </section>

      <section
        className="section events-section"
        aria-labelledby="events-title"
      >
        <div className="events-intro">
          <div className="events-intro-copy">
            <p className="eyebrow">{t('Bastidores e comunidade')}</p>
            <h2 id="events-title">
              {t('Conexões que seguem depois do evento.')}
            </h2>
            <p className="events-lede">
              {t(
                'Entre uma palestra e outra, conheço pessoas novas, reencontro quem já faz parte da minha trajetória e troco experiências. Esses encontros ampliam meu olhar sobre tecnologia e comunidade.'
              )}
            </p>
          </div>
          <figure className="events-notebook">
            <Image
              src="/images/lary/computer-illustration.png"
              alt={t(
                'Ilustração de um notebook com código e uma xícara de café'
              )}
              width={439}
              height={285}
              sizes="(max-width: 820px) 80vw, 30vw"
            />
          </figure>
        </div>
        <ul className="event-gallery">
          {eventPhotos.map((photo, index) => (
            <li key={t(photo.caption)}>
              <figure>
                <div className="gallery-image">
                  <Image
                    src={photo.src}
                    alt={t(photo.alt)}
                    fill
                    sizes="(max-width: 700px) 48vw, 24vw"
                  />
                </div>
                <figcaption>
                  <span>0{index + 1}</span>
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
