'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ContainerGRI } from '@/components/layout/ContainerGRI'
import { useI18n } from '@/lib/i18n/LocaleProvider'

const PRIVACY_PDF =
  'https://www.inapi.cl/docs/default-source/default-document-library/politica_de_privacidad.pdf?sfvrsn=b781d48b_2'

type Acceso = {
  label: string
  href: string
  external?: boolean
}

const ACCESOS: Acceso[] = [
  { label: 'Atajos del Teclado', href: 'https://www.inapi.cl/atajos-del-teclado', external: true },
  {
    label: 'Descarga de Visualizadores',
    href: 'https://www.inapi.cl/descarga-de-visualizadores',
    external: true,
  },
  { label: 'Glosario', href: '/glosario' },
  { label: 'Mapa del Sitio', href: 'https://www.inapi.cl/mapa-del-sitio', external: true },
  {
    label: 'Uso de los Contenidos de este Sitio',
    href: 'https://www.inapi.cl/uso-de-los-contenidos-de-este-sitio',
    external: true,
  },
  { label: 'Accesibilidad', href: 'https://www.inapi.cl/accesibilidad', external: true },
  { label: 'Política de privacidad', href: PRIVACY_PDF, external: true },
]

const SOCIAL_LINKS = [
  {
    id: 'facebook' as const,
    label: 'Facebook de INAPI',
    href: 'https://www.facebook.com/inapi.cl',
  },
  {
    id: 'x' as const,
    label: 'INAPI en X (Twitter)',
    href: 'https://twitter.com/inapi_cl',
  },
  {
    id: 'instagram' as const,
    label: 'Instagram de INAPI',
    href: 'https://www.instagram.com/inapi.cl',
  },
  {
    id: 'linkedin' as const,
    label: 'LinkedIn de INAPI',
    href: 'https://www.linkedin.com/company/inapi',
  },
]

const headingClass =
  'border-b border-gob-text-inverse/25 pb-gob-3 font-heading text-gri-h1 font-semibold leading-tight text-gob-text-inverse'
const leadClass = 'text-gri-body-sm font-normal leading-[1.5] text-gob-text-inverse/72'
const bodyClass = 'text-gri-body-sm font-normal leading-[1.5] text-gob-text-inverse/78'
const nameClass = 'text-gri-body font-semibold leading-[1.5] text-gob-text-inverse'
const linkClass =
  'text-gri-body-sm font-normal leading-[1.5] text-gob-text-inverse/90 underline-offset-4 transition-colors hover:text-gob-text-inverse hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gob-focus'
const accesoLinkClass =
  'text-gri-body-sm font-normal leading-[1.5] text-gob-text-inverse/78 underline-offset-4 transition-colors hover:text-gob-text-inverse hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gob-focus'

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]['id'] }) {
  const common = {
    viewBox: '0 0 24 24',
    width: 20,
    height: 20,
    fill: 'currentColor',
    'aria-hidden': true,
  } as const

  if (id === 'facebook') {
    return (
      <svg {...common}>
        <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56H16.8V4.14A21.4 21.4 0 0 0 14.37 4C11.9 4 10.2 5.5 10.2 8.24v2.36H7.5v3.2h2.7V22h3.3Z" />
      </svg>
    )
  }
  if (id === 'x') {
    return (
      <svg {...common}>
        <path d="M17.6 3.5h2.7l-5.9 6.74L21.5 20.5h-5.3l-4.16-5.44-4.76 5.44H4.56l6.32-7.22L2.7 3.5h5.44l3.76 4.98 4.7-4.98Zm-.95 15.3h1.5L7.42 5.1H5.8l10.85 13.7Z" />
      </svg>
    )
  }
  if (id === 'instagram') {
    return (
      <svg {...common}>
        <path d="M12 7.2A4.8 4.8 0 1 0 16.8 12 4.81 4.81 0 0 0 12 7.2Zm0 7.92A3.12 3.12 0 1 1 15.12 12 3.13 3.13 0 0 1 12 15.12Zm6.12-8.16a1.12 1.12 0 1 1-1.12-1.12 1.12 1.12 0 0 1 1.12 1.12ZM12 4.56c1.64 0 1.84 0 2.49.04a4.3 4.3 0 0 1 1.44.27 2.88 2.88 0 0 1 1.64 1.64 4.3 4.3 0 0 1 .27 1.44c.04.65.04.85.04 2.49s0 1.84-.04 2.49a4.3 4.3 0 0 1-.27 1.44 2.88 2.88 0 0 1-1.64 1.64 4.3 4.3 0 0 1-1.44.27c-.65.04-.85.04-2.49.04s-1.84 0-2.49-.04a4.3 4.3 0 0 1-1.44-.27 2.88 2.88 0 0 1-1.64-1.64 4.3 4.3 0 0 1-.27-1.44c-.04-.65-.04-.85-.04-2.49s0-1.84.04-2.49a4.3 4.3 0 0 1 .27-1.44 2.88 2.88 0 0 1 1.64-1.64 4.3 4.3 0 0 1 1.44-.27c.65-.04.85-.04 2.49-.04Zm0-1.56c-1.67 0-1.88 0-2.54.04a5.86 5.86 0 0 0-1.94.37 4.44 4.44 0 0 0-2.55 2.55 5.86 5.86 0 0 0-.37 1.94C4.56 10.12 4.56 10.33 4.56 12s0 1.88.04 2.54a5.86 5.86 0 0 0 .37 1.94 4.44 4.44 0 0 0 2.55 2.55 5.86 5.86 0 0 0 1.94.37c.66.04.87.04 2.54.04s1.88 0 2.54-.04a5.86 5.86 0 0 0 1.94-.37 4.44 4.44 0 0 0 2.55-2.55 5.86 5.86 0 0 0 .37-1.94c.04-.66.04-.87.04-2.54s0-1.88-.04-2.54a5.86 5.86 0 0 0-.37-1.94 4.44 4.44 0 0 0-2.55-2.55 5.86 5.86 0 0 0-1.94-.37C13.88 3 13.67 3 12 3Z" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M6.54 8.75a1.79 1.79 0 1 1 0-3.58 1.79 1.79 0 0 1 0 3.58ZM4.9 10.2h3.28V19.5H4.9Zm5.3 0h3.14v1.27h.04a3.44 3.44 0 0 1 3.1-1.7c3.32 0 3.93 2.18 3.93 5.02V19.5h-3.28v-4.15c0-.99-.02-2.26-1.38-2.26-1.38 0-1.59 1.08-1.59 2.19V19.5H10.2Z" />
    </svg>
  )
}

function AccesoLink({ item }: { item: Acceso }) {
  const { tx } = useI18n()
  const aria = item.external ? tx(`${item.label} (abre inapi.cl)`) : undefined
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={accesoLinkClass}
        aria-label={aria}
      >
        {tx(item.label)}
      </a>
    )
  }
  return (
    <Link href={item.href} className={accesoLinkClass}>
      {tx(item.label)}
    </Link>
  )
}

export function FooterINAPI() {
  const { tx } = useI18n()
  return (
    <footer className="home-footer-dusk relative z-[1] mt-auto w-full text-gob-text-inverse">
      <div className="home-footer-rule" aria-hidden />

      <ContainerGRI
        size="wide"
        className="grid gap-x-gob-8 gap-y-gob-7 py-gob-8 min-[700px]:grid-cols-2 min-[1280px]:grid-cols-[minmax(11rem,0.85fr)_repeat(4,minmax(0,1fr))]"
      >
        <div className="space-y-gob-4 min-[1280px]:max-w-[14rem]">
          <Image
            src="/inapi-mvp/inapi-logo.jpg"
            alt={tx('INAPI — Ministerio de Economía, Fomento y Turismo, Gobierno de Chile')}
            width={160}
            height={64}
            className="h-[84px] w-auto object-contain"
          />
          <p className="text-gri-body-sm font-medium leading-[1.5] text-gob-text-inverse/90">
            {tx('Instituto Nacional de Propiedad Industrial (INAPI)')}
          </p>
        </div>

        <section className="space-y-gob-5" aria-labelledby="footer-donde">
          <h2 id="footer-donde" className={headingClass}>
            {tx('Dónde estamos')}
          </h2>
          <ul className="space-y-gob-3">
            <li className={nameClass}>{tx('Instituto Nacional de Propiedad Industrial (INAPI)')}</li>
            <li className={bodyClass}>RUT: 65.999.669-3</li>
            <li className={bodyClass}>{tx("Av. Libertador Bernardo O'Higgins 194, Santiago")}</li>
          </ul>
        </section>

        <section className="space-y-gob-5" aria-labelledby="footer-atencion">
          <h2 id="footer-atencion" className={headingClass}>
            {tx('Atención al usuario')}
          </h2>
          <p className={leadClass}>
            {tx('Consulte solamente sobre marcas, patentes y estados de sus trámites.')}
          </p>
          <ul className="space-y-gob-3">
            <li>
              <a href="tel:+56228870400" className={linkClass}>
                (+562) 2 887 0400
              </a>
              <span className={`mt-gob-1 block ${bodyClass}`}>
                {tx(
                  'Atención telefónica: lunes a jueves de 09:00 a 18:00 y viernes de 09:00 a 17:00.',
                )}
              </span>
            </li>
            <li>
              <a href="mailto:inapi@inapi.cl" className={linkClass}>
                inapi@inapi.cl
              </a>
            </li>
            <li>
              <Link href="/contacto/siac" className={linkClass}>
                {tx('Formulario de contacto web (SIAC)')}
              </Link>
            </li>
            <li className={bodyClass}>
              {tx('Atención presencial: lunes a viernes de 09:00 a 14:00 hrs.')}
            </li>
          </ul>
        </section>

        <section className="space-y-gob-5" aria-labelledby="footer-partes">
          <h2 id="footer-partes" className={headingClass}>
            {tx('Oficina de Partes')}
          </h2>
          <p className={leadClass}>
            {tx(
              'Recepción de documentos administrativos como cartas, oficios y resoluciones (no incluye procesos de marcas ni patentes).',
            )}
          </p>
          <ul className="space-y-gob-3">
            <li>
              <a href="tel:+56228870446" className={linkClass}>
                (+562) 2 887 0446
              </a>
            </li>
            <li>
              <a href="mailto:oficinadepartes@inapi.cl" className={linkClass}>
                oficinadepartes@inapi.cl
              </a>
            </li>
            <li>
              <p className={`font-medium text-gob-text-inverse/90 ${bodyClass}`}>
                {tx('Horario de atención')}
              </p>
              <ul className={`mt-gob-1 space-y-1 ${bodyClass}`}>
                <li>{tx('Mañana: lunes a viernes, 09:00 a 14:00.')}</li>
                <li>{tx('Tarde: lunes a jueves, 15:00 a 16:30.')}</li>
                <li>{tx('Viernes tarde: 15:00 a 15:30.')}</li>
              </ul>
            </li>
          </ul>
        </section>

        <nav className="space-y-gob-5" aria-labelledby="footer-accesos">
          <h2 id="footer-accesos" className={headingClass}>
            {tx('Accesos')}
          </h2>
          <ul className={`list-disc space-y-gob-2 pl-5 ${bodyClass}`}>
            {ACCESOS.map(item => (
              <li key={item.href}>
                <AccesoLink item={item} />
              </li>
            ))}
          </ul>
        </nav>
      </ContainerGRI>

      <ContainerGRI size="wide">
        <nav
          className="flex flex-wrap justify-end gap-gob-3 pb-gob-5"
          aria-label={tx('Redes sociales de INAPI')}
        >
          {SOCIAL_LINKS.map(item => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-10 items-center justify-center rounded-full border border-gob-text-inverse/45 text-gob-text-inverse transition-colors hover:border-gob-text-inverse hover:bg-gob-text-inverse/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gob-focus"
              aria-label={tx(`${item.label} (abre en una pestaña nueva)`)}
            >
              <SocialIcon id={item.id} />
            </a>
          ))}
        </nav>
      </ContainerGRI>

      <div className="home-footer-rule" aria-hidden />
      <ContainerGRI size="wide">
        <p className="flex flex-wrap items-baseline gap-x-gob-6 gap-y-gob-2 py-gob-5 text-gri-body-sm text-gob-text-inverse/78">
          <span>{tx('©2026 INAPI. Todos los derechos reservados')}</span>
          <span>{tx('Actualizado: 9 de diciembre de 2026')}</span>
        </p>
      </ContainerGRI>
    </footer>
  )
}
