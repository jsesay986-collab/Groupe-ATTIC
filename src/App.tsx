import { createContext, useContext, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { ArrowRight, ChevronRight, Download, Mail, Menu, X } from 'lucide-react'
import { translate, type Locale } from './locales'
import packageRecords from '../content/packages.json'
import subsidiaryRecords from '../content/subsidiaries.json'
import legalDocumentRecords from '../content/legal-documents.json'
import './index.css'
import './content-pages.css'

const logo = '/attic-logo.webp'
const emblem = '/attic-emblem.webp'
const currentYear = new Date().getFullYear()
const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void } | null>(null)
const originalTextNodes = new WeakMap<Text, string>()
const originalAttributes = new WeakMap<Element, Map<string, string>>()
const translatedAttributes = ['aria-label', 'aria-description', 'title', 'placeholder', 'alt']
let lastAppliedLocale: Locale = 'fr'

function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used within LocaleContext')
  return context
}

function translateText(source: string, locale: Locale) {
  if (!source.trim()) return source
  const leading = source.match(/^\s*/)?.[0] ?? ''
  const trailing = source.match(/\s*$/)?.[0] ?? ''
  const content = source.slice(leading.length, source.length - trailing.length || undefined)
  return `${leading}${translate(content, locale)}${trailing}`
}

function applyTranslations(root: HTMLElement, locale: Locale) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node: Node | null
  while ((node = walker.nextNode())) {
    const textNode = node as Text
    if (!textNode.parentElement || textNode.parentElement.closest('script, style, noscript, svg')) continue
    const current = textNode.nodeValue ?? ''
    const knownSource = originalTextNodes.get(textNode)
    const source = knownSource === undefined || current !== translateText(knownSource, lastAppliedLocale)
      ? current
      : knownSource
    originalTextNodes.set(textNode, source)
    const translated = translateText(source, locale)
    if (current !== translated) textNode.nodeValue = translated
  }

  for (const element of root.querySelectorAll<HTMLElement>('*')) {
    for (const attribute of translatedAttributes) {
      if (!element.hasAttribute(attribute)) continue
      let values = originalAttributes.get(element)
      if (!values) {
        values = new Map()
        originalAttributes.set(element, values)
      }
      const current = element.getAttribute(attribute) ?? ''
      const knownSource = values.get(attribute)
      const source = knownSource === undefined || current !== translate(knownSource, lastAppliedLocale)
        ? current
        : knownSource
      values.set(attribute, source)
      const translated = translate(source, locale)
      if (current !== translated) element.setAttribute(attribute, translated)
    }
  }
  lastAppliedLocale = locale
}

type PackageRecord = {
  id: string
  slug: string
  name: string
  tagline: string
  targetClient: string
  description: string
  includes: string[]
  deliverables: string[]
  duration: string
  rate: { amount: number | null; currency: string; unit: string; note: string }
  colour: string
  cta: string
  published: boolean
}

type SubsidiaryRecord = {
  id: string
  slug: string
  name: string
  environmentalCommitment: string
  active: boolean
}

type LegalDocumentRecord = {
  id: string
  slug: string
  name: string
  status: string
  lastUpdated: string
  appendix: string | null
  clauses: { number: number; text: string }[]
}

const packages: PackageRecord[] = packageRecords
const subsidiaries: SubsidiaryRecord[] = subsidiaryRecords
const legalDocuments: LegalDocumentRecord[] = legalDocumentRecords

const navigation = [
  ['/', 'Accueil'],
  ['/about', 'Le Groupe'],
  ['/expertise', 'Expertises'],
  ['/sectors-ohada', 'Secteurs & OHADA'],
  ['/offers', 'Nos offres'],
  ['/resources', 'Ressources'],
  ['/contact', 'Contact'],
] as const

const services = [
  {
    id: 'management-consulting',
    title: 'Conseil en gestion',
    summary: 'Donner aux dirigeants des repères solides pour piloter leur organisation.',
    description: 'Nous aidons les équipes dirigeantes à clarifier leurs priorités, structurer leur organisation et faire évoluer leurs pratiques de pilotage.',
    deliverables: ['Diagnostic organisationnel et opérationnel', 'Objectifs et indicateurs de pilotage', 'Plan d’action priorisé'],
    image: '/images/client-advisory.png',
    imageAlt: 'Équipe travaillant ensemble autour d’un projet — image d’illustration',
    audiences: ['Dirigeants qui souhaitent clarifier les priorités', 'Organisations qui font évoluer leur fonctionnement', 'Équipes qui veulent améliorer leur suivi des résultats'],
    workAreas: ['Clarifier la stratégie et les objectifs', 'Cartographier les activités et responsabilités', 'Analyser les pratiques de gestion et de pilotage', 'Définir des indicateurs de suivi et des plans d’action'],
    questions: ['Quel problème prioritaire devons-nous résoudre ?', 'Quelles données décrivent la situation actuelle ?', 'Qui doit participer aux décisions et à leur mise en œuvre ?'],
  },
  {
    id: 'financial-engineering',
    title: 'Ingénierie financière',
    summary: 'Éclairer les choix financiers et organiser les projets de développement.',
    description: 'Nous accompagnons la préparation et l’analyse de projets afin d’en rendre les hypothèses, les besoins et les options de financement plus lisibles.',
    deliverables: ['Modélisation et analyse d’hypothèses', 'Étude de besoins de financement', 'Préparation de dossiers de décision'],
    image: '/images/financial-analysis.png',
    imageAlt: 'Professionnels examinant des documents de planification — image d’illustration',
    audiences: ['Entrepreneurs préparant une décision d’investissement', 'Organisations qui souhaitent mieux prévoir leur trésorerie', 'Porteurs de projet qui structurent un dossier de financement'],
    workAreas: ['Analyser les hypothèses, coûts et besoins de trésorerie', 'Construire des scénarios prévisionnels', 'Évaluer les sensibilités et principaux risques', 'Organiser les informations nécessaires aux échanges avec des financeurs'],
    questions: ['Les hypothèses sont-elles traçables et réalistes ?', 'Quel est le besoin de financement et à quel moment ?', 'Que se passe-t-il si les revenus, coûts ou délais varient ?'],
  },
  {
    id: 'legal-engineering',
    title: 'Ingénierie réglementaire',
    summary: 'Structurer les projets et leurs documents dans leur environnement réglementaire.',
    description: 'Nous apportons un appui à la structuration réglementaire des projets et à la compréhension des enjeux liés à leur mise en œuvre, en tenant compte du cadre applicable.',
    deliverables: ['Cartographie des enjeux et parties prenantes', 'Appui à la structuration des projets', 'Coordination avec les conseils habilités'],
    image: '/images/document-contract.png',
    imageAlt: 'Équipe préparant un plan de travail — image d’illustration',
    audiences: ['Organisations qui préparent une évolution ou un partenariat', 'Porteurs de projets confrontés à plusieurs exigences', 'Dirigeants qui souhaitent clarifier les rôles et les documents à prévoir'],
    workAreas: ['Identifier les enjeux réglementaires liés au projet', 'Clarifier les parties prenantes et responsabilités', 'Préparer les questions et documents utiles à la décision', 'Coordonner les échanges avec un professionnel du droit habilité'],
    questions: ['Quelle juridiction et quels textes sont applicables ?', 'Quelles autorisations ou formalités doivent être vérifiées ?', 'Un avis ou une représentation juridique réglementée est-il nécessaire ?'],
  },
]

const programmes = [
  {
    id: 'coaching',
    title: 'Coaching',
    summary: 'Un espace de travail pour les dirigeants et les équipes qui souhaitent avancer avec davantage de clarté.',
    details: 'Les séances sont définies selon vos objectifs : prise de recul, préparation d’une décision, cohésion d’équipe ou mise en œuvre d’un plan d’action.',
  },
  {
    id: 'training',
    title: 'Formation',
    summary: 'Des formats pratiques pour renforcer les compétences en gestion, finance et environnement OHADA.',
    details: 'Le contenu, le niveau et le format sont cadrés avec votre organisation afin de répondre à un besoin concret de montée en compétences.',
  },
]

const ohadaCountries = ['Bénin', 'Burkina Faso', 'Cameroun', 'République centrafricaine', 'Comores', 'Congo', 'Côte d’Ivoire', 'République démocratique du Congo', 'Guinée équatoriale', 'Gabon', 'Guinée', 'Guinée-Bissau', 'Mali', 'Niger', 'Sénégal', 'Tchad', 'Togo']

const engagements = [
  { title: 'Échange & cadrage', text: 'Nous écoutons votre besoin, votre contexte et les résultats attendus.' },
  { title: 'Diagnostic', text: 'Nous analysons les enjeux et les informations utiles à la décision.' },
  { title: 'Proposition', text: 'Nous présentons une démarche, un périmètre et des livrables adaptés.' },
  { title: 'Accompagnement', text: 'Après accord écrit, nous travaillons avec vos équipes selon le cadre retenu.' },
  { title: 'Bilan & suite', text: 'Nous faisons le point sur les avancées et les prochaines étapes possibles.' },
]

function subsidiaryDisplayName(item: SubsidiaryRecord, index: number) {
  return item.name.includes('[PLACEHOLDER]') ? `Filiale ${index + 1}` : item.name
}

function shouldNoIndex(pathname: string) {
  if (pathname === '/legal') return legalDocuments.some(document => document.status !== 'approved')

  const legalMatch = pathname.match(/^\/legal\/([^/]+)$/)
  if (legalMatch) return legalDocuments.find(document => document.slug === legalMatch[1])?.status !== 'approved'

  const packageMatch = pathname.match(/^\/offers\/([^/]+)$/)
  if (packageMatch && packageMatch[1] !== 'diaspora') {
    return !packages.find(item => item.slug === packageMatch[1])?.published
  }

  const subsidiaryMatch = pathname.match(/^\/subsidiaries\/([^/]+)$/)
  if (subsidiaryMatch) return !subsidiaries.find(item => item.slug === subsidiaryMatch[1])?.active

  return false
}

const resourceGuides: { slug: string; category: string; title: string; summary: string; image: string; additionalImages?: string[]; sections: [string, string][]; checklist: string[]; source?: string; sourceLabel?: string }[] = [
  {
    slug: 'diagnostic-de-gestion',
    category: 'Gestion',
    title: 'Préparer un diagnostic de gestion',
    summary: 'Définir une question utile, réunir les bonnes informations et transformer le constat en actions.',
    image: '/images/diagnostic-management.png',
    sections: [
      ['1. Formuler le sujet', 'Décrivez le problème observable plutôt qu’une solution déjà choisie. Précisez depuis quand il existe, les activités concernées et les décisions que vous devrez prendre.'],
      ['2. Comprendre le fonctionnement', 'Une analyse de gestion peut examiner les objectifs, les responsabilités, les circuits de décision, les processus, les ressources et les indicateurs existants. La profondeur de l’analyse dépend du mandat et de l’accès aux informations.'],
      ['3. Rassembler les éléments', 'Préparez les organigrammes disponibles, les plans d’activité, les budgets, les rapports de suivi, les procédures pertinentes et les retours des équipes. Ne transmettez que les données nécessaires et autorisées.'],
      ['4. Passer du constat à l’action', 'Classez les constats selon leur impact et leur urgence. Pour chaque action proposée, définissez un responsable, un délai, une ressource nécessaire et un indicateur de suivi.'],
    ],
    checklist: ['Quel résultat concret souhaitez-vous obtenir ?', 'Qui est propriétaire des données et peut autoriser leur partage ?', 'Quelles décisions dépendront des conclusions ?', 'Comment les actions seront-elles suivies ?'],
  },
  {
    slug: 'preparer-un-projet-financier',
    category: 'Finance',
    title: 'Préparer l’analyse financière d’un projet',
    summary: 'Structurer les hypothèses, les besoins de trésorerie et les scénarios avant une décision.',
    image: '/images/new-project-notebook.png',
    sections: [
      ['1. Décrire le projet', 'Précisez le produit ou service, les bénéficiaires, le calendrier, les capacités nécessaires, les partenaires et les conditions préalables. Séparez les faits observés des hypothèses à valider.'],
      ['2. Chiffrer les besoins', 'Répertoriez les investissements, les coûts de lancement, les dépenses d’exploitation, les délais de paiement et les éventuels besoins de fonds de roulement. Notez la source et la date de chaque chiffre.'],
      ['3. Tester plusieurs scénarios', 'Construisez une situation centrale et des variantes prudentes. Faites varier les hypothèses les plus sensibles, par exemple le volume d’activité, le prix, les délais de démarrage ou le coût d’approvisionnement.'],
      ['4. Préparer l’échange de financement', 'Un dossier compréhensible expose le besoin, l’utilisation prévue des fonds, la capacité de remboursement si elle est pertinente, les risques et les éléments qui restent incertains. Les critères et documents demandés diffèrent selon les financeurs.'],
    ],
    checklist: ['Les hypothèses sont-elles traçables ?', 'Le calendrier des encaissements et décaissements est-il réaliste ?', 'Quel est le scénario prudent ?', 'Quelles conditions doivent être réunies avant d’engager les dépenses ?'],
  },
  {
    slug: 'comprendre-le-cadre-ohada',
    category: 'Droit des affaires',
    title: 'Comprendre les premiers repères du droit OHADA',
    summary: 'Identifier les règles communes, les questions locales et les sources à vérifier pour un projet.',
    image: '/images/ohada-africa.png',
    sections: [
      ['Une harmonisation du droit des affaires', 'L’OHADA adopte des Actes uniformes applicables dans ses États membres aux matières définies par les textes. Les Actes uniformes et les ressources officielles sont publiés par l’Organisation pour l’Harmonisation en Afrique du Droit des Affaires.'],
      ['Un projet, plusieurs vérifications', 'Le secteur, la forme juridique, le lieu d’établissement, les autorisations, la fiscalité et les règles de procédure peuvent soulever des questions spécifiques. L’harmonisation ne signifie pas que chaque situation se résout sans vérification locale.'],
      ['Commencer par les bonnes questions', 'Déterminez le pays concerné, l’activité réelle, les parties, les contrats à conclure et les formalités envisagées. Vérifiez la version du texte applicable et sa date d’entrée en vigueur.'],
      ['Faire valider ce qui engage', 'La constitution d’une société, la rédaction d’actes, un contentieux ou une opération réglementée peuvent exiger l’intervention d’un professionnel habilité. Ce guide n’est pas un avis juridique.'],
    ],
    checklist: ['Quel État et quelle juridiction sont concernés ?', 'Quel texte officiel et quelle version s’appliquent ?', 'Existe-t-il des règles nationales complémentaires ?', 'Faut-il consulter un professionnel local habilité ?'],
    source: 'https://www.ohada.org/en/uniform-acts/',
    sourceLabel: 'Consulter les Actes uniformes sur le site officiel de l’OHADA',
  },
  {
    slug: 'choisir-une-mission-de-conseil',
    category: 'Méthode',
    title: 'Bien cadrer une mission de conseil',
    summary: 'Savoir quoi demander et quoi vérifier dans une proposition d’accompagnement.',
    image: '/images/client-advisory.png',
    sections: [
      ['Décrire le besoin et le contexte', 'Une demande claire distingue le problème, les effets constatés, les parties concernées et le résultat attendu. Signalez les contraintes de calendrier, les règles de confidentialité et les travaux déjà réalisés.'],
      ['Définir les livrables et les limites', 'Une proposition utile précise ce qui sera remis, ce qui ne l’est pas, les hypothèses de travail, les contributions attendues du client et les conditions de modification du périmètre.'],
      ['Comprendre le calendrier et les honoraires', 'Vérifiez les étapes, les dates de validation, les frais éventuels, les modalités de facturation et les conséquences d’un report ou d’une interruption. Tout point commercial doit être convenu par écrit.'],
      ['Protéger l’information', 'Déterminez quelles données sont nécessaires, qui peut y accéder, comment elles seront transmises et combien de temps elles seront conservées. Évitez les pièces contenant des données personnelles non pertinentes.'],
    ],
    checklist: ['Le résultat attendu est-il vérifiable ?', 'Les responsabilités des deux parties sont-elles claires ?', 'Le traitement des données est-il défini ?', 'Les honoraires et frais sont-ils explicités par écrit ?'],
  },
  {
    slug: 'projet-dinvestissement-diaspora',
    category: 'Investissement',
    title: 'Préparer un projet d’investissement depuis la diaspora',
    summary: 'Organiser les informations et les vérifications avant de transférer des fonds ou de s’engager.',
    image: '/images/diaspora-investment.png',
    additionalImages: ['/images/new-project-notebook.png'],
    sections: [
      ['Préciser le projet et les objectifs', 'Indiquez le pays, le secteur, l’horizon, le niveau d’implication recherché et les résultats attendus. Distinguez l’investissement patrimonial, l’activité opérationnelle et le projet familial.'],
      ['Vérifier le terrain et les partenaires', 'Identifiez les interlocuteurs locaux, leurs rôles, les références vérifiables, les autorisations et les responsabilités. Prévoyez des contrôles indépendants adaptés au risque.'],
      ['Évaluer les risques et les flux', 'Étudiez les coûts complets, le calendrier, la liquidité, les risques de change et les conditions de rapatriement applicables. Faites valider les questions fiscales et réglementaires par des professionnels compétents.'],
      ['Décider par étapes', 'Évitez de prendre des engagements irréversibles sur la base de projections non vérifiées. Définissez des conditions de passage, les preuves attendues et les critères qui conduiraient à suspendre le projet.'],
    ],
    checklist: ['Les titres, autorisations ou contrats ont-ils été vérifiés indépendamment ?', 'Les hypothèses financières sont-elles documentées ?', 'Qui contrôle les fonds et rend compte de leur utilisation ?', 'Quels risques ne peuvent pas être assurés ou supprimés ?'],
  },
]

function Header() {
  const location = useLocation()
  const { locale, setLocale } = useLocale()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === location.pathname

  return (
    <header className="header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Groupe ATTIC — accueil">
          <img src={logo} alt="" />
          <span><strong>GROUPE ATTIC</strong><small>VIVIER DE COMPÉTENCES ET DE STRATÉGIES</small></span>
        </Link>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Navigation principale">
          {navigation.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          <Link className="header-cta" to="/contact">Parlons de votre projet</Link>
        </nav>
        <div className="header-tools">
          <div className="language-switcher" role="group" aria-label="Choisir la langue">
            <button type="button" aria-pressed={locale === 'fr'} onClick={() => setLocale('fr')}>FR</button>
            <span aria-hidden="true">|</span>
            <button type="button" aria-pressed={locale === 'en'} aria-label="Anglais" onClick={() => setLocale('en')}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" aria-pressed={locale === 'es'} aria-label="Espagnol" onClick={() => setLocale('es')}>ES</button>
          </div>
          <button className="menu-button" type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpenPath(open ? null : location.pathname)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function PageWeightBadge() {
  const { pathname } = useLocation()
  const { locale } = useLocale()
  const [kilobytes, setKilobytes] = useState<number | null>(null)

  useEffect(() => {
    function measurePageWeight() {
      const localResources = performance.getEntriesByType('resource')
        .filter((entry): entry is PerformanceResourceTiming => entry instanceof PerformanceResourceTiming)
        .filter(entry => new URL(entry.name).origin === window.location.origin)
      const sharedAssets = localResources.filter(entry => {
        const path = new URL(entry.name).pathname
        return path.endsWith('.js') || path.endsWith('.css')
      })
      const pageImageUrls = new Set([
        `${window.location.origin}${logo}`,
        ...Array.from(document.querySelectorAll<HTMLImageElement>('#main-content img'), image => image.currentSrc || image.src),
      ])
      const pageImages = localResources.filter(entry => pageImageUrls.has(entry.name))
      const documentSize = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.encodedBodySize ?? 0
      const bytes = documentSize + [...sharedAssets, ...pageImages].reduce((total, entry) => total + entry.encodedBodySize, 0)
      setKilobytes(bytes > 0 ? Math.max(1, Math.round(bytes / 1024)) : null)
    }

    const firstMeasure = window.setTimeout(measurePageWeight, 120)
    const imageMeasure = window.setTimeout(measurePageWeight, 650)
    return () => {
      window.clearTimeout(firstMeasure)
      window.clearTimeout(imageMeasure)
    }
  }, [pathname])

  const weightLabel = locale === 'en'
    ? kilobytes ? `Estimated transfer size: ${kilobytes} kilobytes` : 'Page weight measurement unavailable'
    : locale === 'es'
      ? kilobytes ? `Peso de transferencia estimado: ${kilobytes} kilobytes` : 'Medición del peso de la página no disponible'
      : kilobytes ? `Poids transféré estimé : ${kilobytes} kilo-octets` : 'Mesure du poids de la page indisponible'
  const weightText = kilobytes
    ? locale === 'en' ? `Page · ≈ ${kilobytes} KB loaded` : locale === 'es' ? `Página · ≈ ${kilobytes} KB cargados` : `Page · ≈ ${kilobytes} Ko chargés`
    : translate('Page · mesure indisponible', locale)
  return <span className="page-weight" aria-label={weightLabel}>
    {weightText}
  </span>
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <img className="footer-logo" src={logo} alt="Groupe ATTIC" />
          <p>Vivier de compétences et de stratégies.</p>
        </div>
        <div><h3>Le Groupe</h3><Link to="/about">Qui sommes-nous ?</Link><Link to="/method">Notre démarche</Link><Link to="/subsidiaries">Nos filiales</Link><Link to="/careers">Nous rejoindre</Link><Link to="/sitemap">Plan du site</Link></div>
        <div><h3>Nos métiers</h3><Link to="/expertise">Expertises</Link><Link to="/sectors-ohada">Secteurs & OHADA</Link><Link to="/offers">Accompagnements</Link><Link to="/resources">Guides & ressources</Link><Link to="/faq">Questions fréquentes</Link></div>
        <div><h3>Échangeons</h3><p>Une question ou un projet à structurer ? Présentez-nous votre besoin.</p><Link to="/diagnostic">Préparer un diagnostic</Link><Link to="/customer-service">Aide & service client</Link><Link className="footer-contact" to="/contact"><Mail size={16} /> Contacter ATTIC <ArrowRight size={15} /></Link></div>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} GROUPE ATTIC</span>
        <Link to="/legal">Informations légales</Link>
        <Link to="/legal#privacy-policy">Confidentialité</Link>
        <Link to="/legal#cookie-policy">Cookies</Link>
        <span>Les contenus de ce site sont présentés à titre informatif.</span>
        <PageWeightBadge />
      </div>
    </footer>
  )
}

function PageShell({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {intro && <p className="page-intro">{intro}</p>}
        </div>
      </section>
      <main>{children}</main>
    </>
  )
}

function ContactLink({ children = 'Échanger avec notre équipe' }: { children?: ReactNode }) {
  return <Link className="button gold" to="/contact">{children} <ArrowRight /></Link>
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <div className="hero-identity">
              <p className="hero-company">ATTIC — SAS À CAPITAL VARIABLE</p>
              <p className="hero-business">CABINET DE CONSEIL EN GESTION, INGÉNIERIE FINANCIÈRE ET RÉGLEMENTAIRE</p>
              <p className="hero-slogan">Vivier de compétences et de stratégies</p>
            </div>
            <h1>Faire grandir les projets.<br /><span>Éclairer les décisions.</span></h1>
            <div className="hero-actions"><ContactLink>Parlons de votre projet</ContactLink><Link className="button ghost" to="/expertise">Explorer nos expertises</Link></div>
          </div>
          <div className="hero-visual">
            <img className="hero-granary-image" src={emblem} alt="Emblème ATTIC : grenier africain sur pilotis" />
          </div>
        </div>
      </section>

      <section className="section photo-feature-section">
        <div className="container photo-feature">
          <figure className="photo-frame">
            <img src="/images/financial-analysis.png" alt="Analyse financière et étude des indicateurs de gestion" />
            <figcaption>Conseil, analyse et prise de décision</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Une approche transversale</p>
            <h2>Comprendre la situation avant de recommander une action.</h2>
            <p>Une décision importante mobilise souvent plusieurs sujets à la fois : organisation, ressources, financement, responsabilités et calendrier. Les examiner ensemble aide à mieux définir les prochaines étapes.</p>
            <Link className="text-link" to="/method">Voir comment nous travaillons <ChevronRight /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="eyebrow">Le Groupe ATTIC</p>
            <h2>Un regard transversal sur vos enjeux.</h2>
            <p className="lead">La gestion, la finance et le droit se rencontrent dans les décisions qui font avancer une organisation.</p>
            <p>ATTIC SAS met ces expertises en dialogue pour vous aider à mieux comprendre votre situation, explorer vos options et définir une démarche adaptée à vos objectifs.</p>
            <Link className="text-link" to="/about">Découvrir le Groupe <ChevronRight /></Link>
          </div>
          <figure className="two-col-image"><img src="/images/team-values.png" alt="Équipe engagée autour d'une vision commune" /></figure>
        </div>
      </section>

      <section className="section navy">
        <div className="container">
          <div className="section-heading light"><p className="eyebrow">Nos expertises</p><h2>Des compétences complémentaires, mobilisées autour de vos priorités.</h2></div>
          <div className="card-grid three">{services.map((service, i) => <Link className="feature-card" key={service.id} to={`/expertise/${service.id}`}><span className="number">0{i + 1}</span><h3>{service.title}</h3><p>{service.summary}</p><span className="text-link">En savoir plus <ChevronRight /></span></Link>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading row"><div><p className="eyebrow">Le Groupe</p><h2>Nos filiales, en préparation.</h2></div><Link className="text-link" to="/subsidiaries">Découvrir les filiales <ChevronRight /></Link></div>
          <div className="subsidiary-grid">{subsidiaries.map((item, i) => <article className="subsidiary-card" key={item.slug}><div className="subsidiary-mark">{String(i + 1).padStart(2, '0')}</div><h3>{subsidiaryDisplayName(item, i)}</h3>{item.active ? <Link className="text-link" to={`/subsidiaries/${item.slug}`}>Découvrir <ChevronRight /></Link> : <p>Coming soon, details to be confirmed</p>}</article>)}</div>
        </div>
      </section>

      <section className="section pale">
        <div className="container">
          <div className="section-heading row"><div><p className="eyebrow">Notre démarche</p><h2>Un accompagnement lisible, du premier échange au bilan.</h2></div><Link className="text-link" to="/method">Voir les étapes <ChevronRight /></Link></div>
          <div className="process"><span>Échange</span><ChevronRight /><span>Diagnostic</span><ChevronRight /><span>Proposition</span><ChevronRight /><span>Accompagnement</span></div>
        </div>
      </section>
      <section className="cta-band"><div className="container"><div><p className="eyebrow">Un premier échange</p><h2>Votre projet commence par une conversation.</h2></div><ContactLink>Nous contacter</ContactLink></div></section>
    </>
  )
}

function About() {
  const values = [
    ['Clarté', 'Rendre les enjeux, les options et les arbitrages plus compréhensibles.'],
    ['Exigence', 'Travailler avec méthode, attention et respect des objectifs convenus.'],
    ['Transmission', 'Faire grandir les compétences et l’autonomie des organisations accompagnées.'],
  ]
  const [founderLanguage, setFounderLanguage] = useState<'fr' | 'en' | 'es' | 'pt'>('fr')
  const founderMessages = {
    fr: {
      title: 'Le Mot du Fondateur',
      role: 'Fondateur, Président et Directeur Général du Groupe ATTIC',
      paragraphs: [
        'Le GROUPE ATTIC, vivier de compétences et de stratégies, c’est avant tout une conviction, un état d’esprit et une vision.',
        'Pour le Groupe ATTIC, toute Organisation, quelle que soit sa taille, qui prospère, fût-ce d’une infime décimale de progrès, est celle qui n’hésite point à aménager, orienter les règles en prenant en compte les erreurs, les manquements, ainsi que les réalités sociales, économiques et financières intrinsèques et extrinsèques et ce, publiquement.',
        'Chez ATTIC, le projet que le partenaire porte, à notre écoute, c’est la volonté de préparer un avenir meilleur, de rendre prévisibles et maîtrisables les risques.',
        'Cette règle d’or est le leitmotiv de toutes nos interventions.',
        'Pour répondre à cette ambition, nous développons une approche orientée résultats.',
        'La valeur créée se doit d’être probante, d’impacter positivement l’existence de toutes les catégories d’âge et de personnes, instituant un climat de stabilité, de durabilité, d’optimisme économique, écologique et générationnel, limitant ainsi l’incertitude existentielle tout en préservant la dignité de l’individu, l’intégrité de la structure qui se doit d’être intemporellement transmissible et gouvernable.',
        'Chez ATTIC, nous mettons tout en œuvre pour offrir aux entreprises, aux institutions et aux porteurs de projets un accompagnement rigoureux, simple, reproductible et innovant, loin des modèles classiques et inadaptés à leurs attentes.',
        'Choisir ATTIC, c’est s’assurer les services d’un allié engagé, exigeant et digne de confiance, pour faire grandir vos projets et éclairer vos décisions.',
      ],
    },
    en: {
      title: 'The Founder’s Word',
      role: 'Founder, Chairman and Chief Executive Officer of the ATTIC Group',
      paragraphs: [
        'The ATTIC GROUP, a pool of skills and strategies, is first and foremost a conviction, a state of mind and a vision.',
        'For the ATTIC Group, any Organization, whatever its size, that prospers, even by an infinitesimal decimal of progress, is one that does not hesitate to adapt and steer the rules, taking into account errors, shortcomings, as well as intrinsic and extrinsic social, economic and financial realities, and to do so publicly.',
        'At ATTIC, the project carried by the partner, to which we lend an attentive ear, embodies the will to prepare a better future, and to render risks predictable and manageable.',
        'This golden rule is the leitmotif of all our interventions.',
        'To meet this ambition, we develop a results-oriented approach.',
        'The value created must be probative, positively impacting the existence of all age groups and categories of people, establishing a climate of stability, sustainability, and economic, ecological and generational optimism, thus limiting existential uncertainty while preserving the dignity of the individual, and the integrity of the structure, which must be timelessly transmissible and governable.',
        'At ATTIC, we do everything in our power to offer companies, institutions and project leaders rigorous, simple, reproducible and innovative support, far removed from conventional models unsuited to their expectations.',
        'To choose ATTIC is to secure the services of a committed, demanding and trustworthy ally, to grow your projects and enlighten your decisions.',
      ],
    },
    es: {
      title: 'La Palabra del Fundador',
      role: 'Fundador, Presidente y Director General del Grupo ATTIC',
      paragraphs: [
        'El GRUPO ATTIC, vivero de competencias y de estrategias, es ante todo una convicción, un estado de espíritu y una visión.',
        'Para el Grupo ATTIC, toda Organización, cualquiera que sea su tamaño, que prospera, aunque sea por una ínfima décima de progreso, es aquella que no duda en adaptar, orientar las reglas tomando en cuenta los errores, las omisiones, así como las realidades sociales, económicas y financieras intrínsecas y extrínsecas, y ello, públicamente.',
        'En ATTIC, el proyecto que el socio lleva, a nuestra escucha, es la voluntad de preparar un futuro mejor, de hacer previsibles y dominables los riesgos.',
        'Esta regla de oro es el leitmotiv de todas nuestras intervenciones.',
        'Para responder a esta ambición, desarrollamos un enfoque orientado a resultados.',
        'El valor creado debe ser probatorio, impactar positivamente la existencia de todas las categorías de edad y de personas, instituyendo un clima de estabilidad, de durabilidad, de optimismo económico, ecológico y generacional, limitando así la incertidumbre existencial, al tiempo que se preserva la dignidad del individuo, la integridad de la estructura que debe ser intemporalmente transmisible y gobernable.',
        'En ATTIC, ponemos todo en obra para ofrecer a las empresas, a las instituciones y a los portadores de proyectos un acompañamiento riguroso, sencillo, reproducible e innovador, lejos de los modelos clásicos e inadaptados a sus expectativas.',
        'Elegir ATTIC es asegurarse los servicios de un aliado comprometido, exigente y digno de confianza, para hacer crecer sus proyectos e iluminar sus decisiones.',
      ],
    },
    pt: {
      title: 'A Palavra do Fundador',
      role: 'Fundador, Presidente e Diretor-Geral do Grupo ATTIC',
      paragraphs: [
        'O GRUPO ATTIC, viveiro de competências e de estratégias, é antes de tudo uma convicção, um estado de espírito e uma visão.',
        'Para o Grupo ATTIC, toda Organização, qualquer que seja a sua dimensão, que prospera, ainda que por um ínfimo decimal de progresso, é aquela que não hesita em adaptar, orientar as regras levando em conta os erros, as falhas, bem como as realidades sociais, económicas e financeiras intrínsecas e extrínsecas, e isso, publicamente.',
        'Na ATTIC, o projeto que o parceiro porta, à nossa escuta, é a vontade de preparar um futuro melhor, de tornar previsíveis e domináveis os riscos.',
        'Esta regra de ouro é o leitmotiv de todas as nossas intervenções.',
        'Para responder a esta ambição, desenvolvemos uma abordagem orientada para resultados.',
        'O valor criado deve ser probatório, impactar positivamente a existência de todas as faixas etárias e categorias de pessoas, instituindo um clima de estabilidade, de durabilidade, de otimismo económico, ecológico e geracional, limitando assim a incerteza existencial, ao mesmo tempo que se preserva a dignidade do indivíduo, a integridade da estrutura que deve ser intemporalmente transmissível e governável.',
        'Na ATTIC, empregamos todos os meios para oferecer às empresas, às instituições e aos portadores de projetos um acompanhamento rigoroso, simples, reprodutível e inovador, longe dos modelos clássicos e inadaptados às suas expectativas.',
        'Escolher a ATTIC é assegurar-se dos serviços de um aliado empenhado, exigente e digno de confiança, para fazer crescer os seus projetos e esclarecer as suas decisões.',
      ],
    },
  }
  const founderMessage = founderMessages[founderLanguage]
  return (
    <PageShell eyebrow="Le Groupe" title="Des compétences au service des projets qui comptent." intro="ATTIC SAS associe conseil en gestion, ingénierie financière et réglementaire au sein d’une approche transversale.">
      <section className="about-hero">
        <img src="/images/client-advisory.png" alt="Conseil stratégique auprès d'un décideur" />
        <div className="about-hero-overlay">
          <p className="eyebrow">À propos d’ATTIC</p>
          <h2>Structurer les décisions.<br />Faire grandir les projets.</h2>
        </div>
      </section>
      <section className="section"><div className="container split"><div><p className="eyebrow">Notre identité</p><h2>Un partenaire engagé dans la durée.</h2><p className="lead">Le Groupe ATTIC réunit des compétences de gestion, de finance et de structuration autour d’une conviction commune : les organisations progressent lorsqu’elles comprennent leurs enjeux, maîtrisent leurs risques et choisissent leurs prochaines étapes avec méthode.</p><p>Notre accompagnement est conçu pour rester lisible, reproductible et adapté au contexte de chaque entreprise, institution ou porteur de projet.</p></div><div className="granary-card"><img src={emblem} alt="Emblème du grenier africain sur pilotis" /><h3>Un symbole de préservation et de transmission</h3><p>Comprendre ce qui existe, renforcer ce qui compte et préparer les décisions de demain.</p></div></div></section>
      <section className="section pale">
        <div className="container about-story">
          <figure><img src="/images/team-work.png" alt="Équipe ATTIC travaillant sur un dossier en commun" /></figure>
          <div>
            <p className="eyebrow">Notre histoire et notre parcours</p>
            <h2>Une vision née de la complexité des décisions.</h2>
            <p>ATTIC s’est construit autour du besoin de donner aux décideurs une lecture plus claire de situations souvent techniques, transversales et sensibles.</p>
            <p>Dans les domaines de la gestion, de la finance et de la structuration réglementaire, nous rapprochons les informations utiles, les responsabilités et les options afin de rendre l’action plus maîtrisable.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container mission-vision-grid">
          <article><img src="/images/strategic-pawn.png" alt="Symbolique de l'anticipation et du choix stratégique" /><div><p className="eyebrow">Notre mission</p><h2>Transformer la compréhension en décisions utiles.</h2><p>Éclairer les dirigeants, les institutions et les porteurs de projets, identifier les risques et structurer des actions simples, réalistes et orientées vers des résultats probants.</p></div></article>
          <article><img src="/images/precision-target.png" alt="Objectif précis et suivi des résultats" /><div><p className="eyebrow">Notre vision</p><h2>Préserver les ressources. Structurer l’action. Préparer l’avenir.</h2><p>Contribuer à des organisations plus durables, plus gouvernables et plus capables de transmettre leurs savoirs à travers les générations.</p></div></article>
        </div>
      </section>
      <section className="section founder-section">
        <div className="container founder-layout">
          <aside className="founder-profile">
            <img src="/images/founder-portrait.png" alt="Fondateur, Président et Directeur Général du Groupe ATTIC" />
            <div className="founder-caption">
              <h2>{founderMessage.role}</h2>
            </div>
          </aside>
          <div className="founder-message">
            <div className="founder-language-tabs" role="tablist" aria-label="Langue du message du fondateur">
              {(['fr', 'en', 'es', 'pt'] as const).map(language => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={founderLanguage === language}
                  key={language}
                  onClick={() => setFounderLanguage(language)}
                >
                  {language.toUpperCase()}
                </button>
              ))}
            </div>
            <p className="eyebrow">Message personnel</p>
            <h2>{founderMessage.title}</h2>
            <div className="founder-prose">
              {founderMessage.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>
      <section className="section pale">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">Nos valeurs fondamentales</p><h2>Une façon de travailler fondée sur la confiance.</h2></div>
          <div className="card-grid three values-grid">
            {values.map(([title, text], i) => (
              <article className="simple-card value-card" key={title}>
                <div className="value-icon">{String(i + 1).padStart(2, '0')}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section why-attic">
        <div className="container">
          <div className="section-heading row"><div><p className="eyebrow">Pourquoi choisir ATTIC</p><h2>Un accompagnement exigeant, lisible et adapté.</h2></div></div>
          <div className="why-grid">
            <article><img src="/images/partnership-hands.png" alt="Engagement et alliance durable" /><div><span>01</span><h3>Engagé à vos côtés</h3><p>Une écoute attentive du projet, du contexte et des contraintes réelles.</p></div></article>
            <article><img src="/images/executive-detail.png" alt="Exigence dans les détails" /><div><span>02</span><h3>Exigeant sur la méthode</h3><p>Des analyses structurées, des hypothèses explicites et des livrables convenus.</p></div></article>
            <article><img src="/images/time-management.png" alt="Organisation dans le temps" /><div><span>03</span><h3>Orienté vers l’action</h3><p>Des options compréhensibles et des prochaines étapes réalistes.</p></div></article>
            <article><img src="/images/client-handshake.png" alt="Relation de confiance professionnelle" /><div><span>04</span><h3>Digne de confiance</h3><p>Une relation professionnelle fondée sur la clarté, la responsabilité et la confidentialité.</p></div></article>
          </div>
        </div>
      </section>
      <section className="section environment-section">
        <div className="container two-col">
          <div><p className="eyebrow">Environnement</p><h2>Une politique pour GROUPE ATTIC et ATTIC SAS.</h2><p>Le Groupe place la préservation du grenier africain au cœur de sa vision : protéger ce qui nourrit, ce qui construit et ce qui se transmet.</p><Link className="text-link" to="/legal#environmental-policy">Lire la politique environnementale et écologique <ChevronRight size={16} /></Link></div>
          <figure className="environment-image"><img src="/images/team-values.png" alt="Préservation, transmission et coopération" /></figure>
        </div>
      </section>
      <section className="about-cta"><div className="container"><div><p className="eyebrow">Construisons la suite</p><h2>Votre projet mérite une lecture claire et exigeante.</h2></div><ContactLink>Échanger avec notre équipe</ContactLink></div></section>
    </PageShell>
  )
}

function Method() {
  return <PageShell eyebrow="Notre démarche" title="Une méthode structurée, construite avec vous." intro="Chaque mission est adaptée au contexte, aux objectifs et aux ressources disponibles.">
    <section className="section"><div className="container timeline">{engagements.map((step, i) => <article key={step.title}><span>{String(i + 1).padStart(2, '0')}</span><div><h2>{step.title}</h2><p>{step.text}</p></div></article>)}</div></section>
    <section className="section pale"><div className="container"><div className="section-heading"><p className="eyebrow">Le cycle d’accompagnement</p><h2>Un projet se construit étape par étape.</h2><p>Sélectionnez une étape pour explorer le parcours. La réserve qui inspire le grenier ATTIC se remplit progressivement.</p></div><LifeCycleGranary /></div></section>
    <section className="section pale"><div className="container two-col"><div><p className="eyebrow">Un cadre clair</p><h2>Des attentes et des livrables convenus à l’avance.</h2><p>Avant le démarrage, nous précisons le périmètre, les interlocuteurs, les conditions d’intervention et les livrables dans une proposition écrite. Toute mission débute après validation de ce cadre.</p></div><div className="simple-card"><h3>Ce que nous cherchons à apporter</h3><p>Une lecture partagée de la situation, des options explicites et des prochaines étapes réalistes.</p><ContactLink>Discuter de votre besoin</ContactLink></div></div></section>
  </PageShell>
}

function LifeCycleGranary() {
  const { locale } = useLocale()
  const [activeStage, setActiveStage] = useState(0)
  const stage = engagements[activeStage]
  const diagramLabel = locale === 'en'
    ? `Granary illustrating ${activeStage + 1} stage(s) explored out of ${engagements.length}`
    : locale === 'es'
      ? `Granero que ilustra ${activeStage + 1} etapa(s) explorada(s) de ${engagements.length}`
      : `Grenier illustrant ${activeStage + 1} étape(s) explorée(s) sur ${engagements.length}`
  const currentStageLabel = locale === 'en' ? 'Stage' : locale === 'es' ? 'Etapa' : 'Étape'

  return <div className="life-cycle">
    <div className="granary-diagram" role="img" aria-label={diagramLabel}>
      <div className="granary-roof" />
      <div className="granary-store">{engagements.map((item, index) => <span className={index <= activeStage ? 'granary-level filled' : 'granary-level'} key={item.title}>{String(index + 1).padStart(2, '0')}</span>)}</div>
      <div className="granary-posts"><span /><span /><span /><span /></div>
    </div>
    <div className="life-cycle-content">
      <div className="life-cycle-controls" role="group" aria-label="Étapes du cycle d’accompagnement">
        {engagements.map((item, index) => <button type="button" aria-pressed={activeStage === index} key={item.title} onClick={() => setActiveStage(index)}><span>{String(index + 1).padStart(2, '0')}</span>{item.title}</button>)}
      </div>
      <article className="life-cycle-detail" aria-live="polite"><p className="eyebrow">{currentStageLabel} {String(activeStage + 1).padStart(2, '0')}</p><h3>{stage.title}</h3><p>{stage.text}</p></article>
    </div>
  </div>
}

function Expertise() {
  const { slug } = useParams()
  const selectedProgram = programmes.find(item => item.id === slug)
  const selectedService = services.find(item => item.id === slug)
  if (slug && !selectedProgram && !selectedService) return <NotFound />
  return <PageShell eyebrow="Nos expertises" title={selectedService?.title ?? selectedProgram?.title ?? 'Conseiller. Structurer. Faire avancer.'} intro={selectedService ? selectedService.summary : selectedProgram ? selectedProgram.summary : 'Trois domaines d’expertise complémentaires, ainsi que des programmes d’accompagnement et de formation.'}>
    {selectedService ? <ServiceDetail service={selectedService} /> : selectedProgram ? <section className="section"><div className="container two-col"><div><p className="eyebrow">Programme ATTIC</p><h2>{selectedProgram.title}, adapté à vos objectifs.</h2><p>{selectedProgram.details}</p><p>Le format, le calendrier et les modalités sont définis après un échange de cadrage.</p><ContactLink>Demander des informations</ContactLink></div><div className="quote-card"><span>Notre approche</span><blockquote>Un contenu utile, défini à partir des situations concrètes rencontrées par vos équipes.</blockquote></div></div></section> :
      <>
        <section className="expertise-menu"><div className="container">{services.map(item => <a key={item.id} href={`#${item.id}`}>{item.title}</a>)}{programmes.map(item => <Link key={item.id} to={`/expertise/${item.id}`}>{item.title}</Link>)}</div></section>
        <section className="section"><div className="container expertise-list">{services.map((item, i) => <article id={item.id} key={item.id}><span>0{i + 1}</span><div><h2>{item.title}</h2><p>{item.description}</p><h3>Selon votre besoin, nous pouvons notamment travailler sur :</h3><ul>{item.deliverables.map(text => <li key={text}>{text}</li>)}</ul><Link className="button outline" to={`/expertise/${item.id}`}>Découvrir cette expertise</Link></div></article>)}</div></section>
        <section className="section pale"><div className="container"><div className="section-heading"><p className="eyebrow">Programmes complémentaires</p><h2>Apprendre et avancer avec les bonnes ressources.</h2></div><div className="card-grid three programmes-grid">{programmes.map((item, i) => <article className="simple-card programme-card" key={item.id}><img src={item.id === 'coaching' ? '/images/coaching.png' : '/images/formation.png'} alt={item.id === 'training' ? 'Session de formation professionnelle' : 'Séance de coaching avec une équipe'} /><div className="programme-card-content"><span className="offer-number">0{i + 1}</span><h3>{item.title}</h3><p>{item.summary}</p><Link className="text-link" to={`/expertise/${item.id}`}>Découvrir <ChevronRight /></Link></div></article>)}</div></div></section>
      </>}
  </PageShell>
}

function ServiceDetail({ service }: { service: (typeof services)[number] }) {
  return <>
    <section className="section service-intro">
      <div className="container service-lead">
        <figure className="photo-frame"><img src={service.image} alt={service.imageAlt} /><figcaption>Photo d’illustration · Unsplash</figcaption></figure>
        <div><p className="eyebrow">Ce que recouvre cette expertise</p><h2>Un accompagnement cadré autour de votre situation.</h2><p>{service.description}</p><p>Les sujets ci-dessous sont des exemples de travaux possibles. Le périmètre, les livrables et les responsabilités d’ATTIC doivent être confirmés dans la proposition propre à chaque mission.</p><Link className="button outline" to="/diagnostic">Préparer un diagnostic</Link> <ContactLink>Décrire mon besoin</ContactLink></div>
      </div>
    </section>
    <section className="section pale">
      <div className="container">
        <div className="section-heading"><p className="eyebrow">Situations concernées</p><h2>À qui cette expertise peut-elle être utile ?</h2></div>
        <div className="card-grid three">{service.audiences.map((audience, index) => <article className="simple-card" key={audience}><span className="offer-number">0{index + 1}</span><p>{audience}</p></article>)}</div>
      </div>
    </section>
    <section className="section">
      <div className="container service-detail-grid">
        <div><p className="eyebrow">Exemples de sujets</p><h2>Le travail peut porter sur :</h2><ul className="service-list">{service.workAreas.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="simple-card"><p className="eyebrow">Livrables possibles</p><h3>Un résultat défini au cadrage</h3><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul><p>La nature des documents remis dépend du mandat accepté et des informations disponibles.</p></div>
      </div>
    </section>
    <section className="section navy"><div className="container"><div className="section-heading light"><p className="eyebrow">Questions de préparation</p><h2>Les questions utiles avant de démarrer.</h2></div><div className="card-grid three">{service.questions.map((question, index) => <article className="feature-card" key={question}><span className="number">0{index + 1}</span><p>{question}</p></article>)}</div></div></section>
    {service.id === 'legal-engineering' && <section className="section"><div className="container rules"><strong>Limite importante :</strong> les informations de cette page ne sont pas un avis juridique. Toute consultation, représentation ou validation juridique réglementée doit être confiée à un professionnel habilité dans la juridiction concernée.</div></section>}
    {service.id === 'financial-engineering' && <section className="section"><div className="container rules"><strong>Limite importante :</strong> les projections reposent sur des hypothèses et ne garantissent ni la rentabilité d’un projet, ni l’obtention d’un financement. Les décisions d’investissement et de placement restent à la charge du décideur.</div></section>}
    <section className="cta-band"><div className="container"><div><p className="eyebrow">Prochaine étape</p><h2>Parlons de votre besoin.</h2></div><ContactLink>Nous contacter</ContactLink></div></section>
  </>
}

function Sectors() {
  const [selectedCountry, setSelectedCountry] = useState(ohadaCountries[0])
  const areas = ['Entreprises et organisations', 'Investissement et développement de projets', 'Structuration et gouvernance', 'Gestion et pilotage']
  return <PageShell eyebrow="Secteurs & OHADA" title="Une lecture des enjeux à l’échelle de votre environnement." intro="Nous accompagnons les organisations et porteurs de projets dans leur contexte économique et réglementaire, notamment dans l’espace OHADA.">
    <section className="section"><div className="container"><div className="section-heading"><p className="eyebrow">Nos terrains d’intervention</p><h2>Des enjeux transversaux, au plus près des réalités du terrain.</h2></div><div className="offers-grid">{areas.map((area, i) => <article className="offer-card" key={area}><span className="offer-number">0{i + 1}</span><h2>{area}</h2><p>Un accompagnement défini selon la maturité de votre organisation, les objectifs poursuivis et les exigences de votre secteur.</p><Link className="text-link" to="/contact">Parler de votre contexte <ChevronRight /></Link></article>)}</div></div></section>
    <section className="section pale"><div className="container ohada-layout"><article className="ohada-box"><p className="eyebrow">Repère juridique</p><h2>L’espace OHADA</h2><p>Le droit OHADA harmonise plusieurs matières du droit des affaires dans ses États membres. L’application concrète dépend de la matière, des textes en vigueur et des règles nationales complémentaires.</p><Link className="button gold" to="/ohada/uniform-acts">Explorer les Actes uniformes</Link></article><article><p className="eyebrow">17 États membres</p><h2>Choisir un pays</h2><div className="country-explorer">
      <div className="country-select" role="group" aria-label="Choisir un État membre de l’OHADA">{ohadaCountries.map(country => <button type="button" aria-pressed={selectedCountry === country} key={country} onClick={() => setSelectedCountry(country)}>{country}</button>)}</div>
      <div className="country-detail" aria-live="polite"><h3>{selectedCountry}</h3><p>Les Actes uniformes OHADA s’appliquent aux matières qu’ils régissent. Les formalités et procédures locales peuvent différer ; aucune procédure spécifique à ce pays n’est détaillée ici sans validation locale.</p><a href="https://www.ohada.org/en/uniform-acts/" target="_blank" rel="noreferrer">Vérifier les sources officielles <ArrowRight size={15} /></a></div>
    </div><p className="muted-copy">La liste des États et les règles applicables peuvent évoluer ; vérifiez-les pour chaque projet.</p></article></div></section>
  </PageShell>
}

function UniformActs() {
  return <PageShell eyebrow="OHADA · Sources officielles" title="Trouver les Actes uniformes applicables." intro="Un point de départ pour rechercher les textes officiels et préparer les vérifications propres à votre projet.">
    <section className="section"><div className="container two-col"><div><p className="eyebrow">Commencer par le texte</p><h2>Vérifiez la matière, la version et la date d’entrée en vigueur.</h2><p>L’OHADA publie les Actes uniformes qui harmonisent des domaines du droit des affaires dans les États membres. Les textes applicables dépendent de la question posée et peuvent être complétés par des règles nationales, notamment pour certaines formalités et procédures.</p><p>Avant toute décision, identifiez l’État concerné, l’activité, les parties et la date pertinente. Consultez la version officielle à jour et demandez un avis professionnel adapté aux enjeux de votre situation.</p><a className="button gold" href="https://www.ohada.org/en/uniform-acts/" target="_blank" rel="noreferrer">Consulter les Actes uniformes officiels <ArrowRight /></a></div><figure className="ohada-feature-image"><img src="/images/ohada-africa.png" alt="Carte des États africains membres de l’espace OHADA" /><figcaption>Référentiel régional OHADA</figcaption></figure></div></section>
    <section className="section pale"><div className="container rules"><strong>Information générale uniquement :</strong> cette page ne reproduit pas l’intégralité des textes, ne suit pas leurs mises à jour en temps réel et ne constitue pas un avis juridique. Le site officiel de l’OHADA fait autorité pour consulter les publications.</div></section>
  </PageShell>
}

function Offers() {
  const publishedPackages = packages.filter(item => item.published)
  return <PageShell eyebrow="Nos offres" title="Une proposition adaptée à votre besoin réel." intro="Nous ne publions pas de forfaits ou de tarifs génériques : le périmètre et les honoraires sont précisés dans une proposition écrite après échange.">
    <section className="section"><div className="container"><div className="offers-grid">{[
      ['Diagnostic & cadrage', 'Comprendre la situation, les objectifs, les contraintes et les premières options.'],
      ['Mission de conseil', 'Mobiliser une ou plusieurs expertises sur un périmètre et des livrables convenus.'],
      ['Accompagnement dans la durée', 'Soutenir la mise en œuvre, les arbitrages et le suivi des prochaines étapes.'],
    ].map(([title, text], i) => <article className="offer-card" key={title}><span className="offer-number">0{i + 1}</span><h2>{title}</h2><p>{text}</p><strong>Proposition sur mesure</strong><Link className="button outline" to="/contact">Échanger sur votre projet</Link></article>)}</div></div></section>
    {publishedPackages.length > 0 && <section className="section"><div className="container"><div className="section-heading"><p className="eyebrow">Nos forfaits</p><h2>Des accompagnements structurés.</h2></div><div className="offers-grid">{publishedPackages.map(item => <article className="offer-card" key={item.id} style={{ borderTopColor: item.colour }}><h2>{item.name}</h2><p>{item.tagline}</p><strong>{item.targetClient}</strong><Link className="button outline" to={`/offers/${item.slug}`}>Découvrir <ArrowRight size={16} /></Link></article>)}</div></div></section>}
    <section className="section pale"><div className="container offer-extra"><article><img className="offer-feature-image" src="/images/diaspora-investment.png" alt="Projet d'investissement depuis la diaspora" /><p className="eyebrow">Diaspora</p><h2>Préparer un projet d’investissement avec méthode.</h2><p>Nous pouvons aider à clarifier les objectifs, organiser les premières analyses et identifier les questions à traiter avant de décider. Les services et le périmètre sont définis au cas par cas.</p><Link className="text-link" to="/offers/diaspora">En savoir plus <ChevronRight /></Link></article><article><img className="offer-feature-image" src="/images/training-session.png" alt="Formation professionnelle avec une équipe" /><p className="eyebrow">Développement des compétences</p><h2>Coaching & formation</h2><p>Des formats ciblés, construits à partir des besoins des dirigeants et des équipes.</p><div><Link to="/expertise/coaching">Coaching</Link><Link to="/expertise/training">Formation</Link></div></article></div></section>
    <section className="section"><div className="container"><p className="eyebrow">Comment ça fonctionne</p><h2>Un processus simple et transparent.</h2><div className="process"><span>Échange initial</span><ChevronRight /><span>Analyse du besoin</span><ChevronRight /><span>Proposition écrite</span><ChevronRight /><span>Accord avant mission</span></div><div className="rules"><p>Une demande d’information n’engage ni le client ni ATTIC SAS. Toute prestation fait l’objet d’un périmètre, de conditions et d’honoraires validés par écrit avant son démarrage.</p></div></div></section>
    <section className="section"><div className="container"><OfferFinder /></div></section>
  </PageShell>
}

function OfferFinder() {
  const [focus, setFocus] = useState('')
  const [stage, setStage] = useState('')
  const [timeframe, setTimeframe] = useState('')
  const selectedOffer = [...services, ...programmes].find(item => item.id === focus)
  const guideId = focus === 'management-consulting' ? 'diagnostic-de-gestion' :
    focus === 'financial-engineering' ? 'preparer-un-projet-financier' :
      focus === 'legal-engineering' ? 'comprendre-le-cadre-ohada' : 'choisir-une-mission-de-conseil'
  const guide = resourceGuides.find(item => item.slug === guideId)
  const stages: Record<string, string> = { clarify: 'clarifier la situation', decide: 'préparer une décision', implement: 'organiser la mise en œuvre', learn: 'développer des compétences' }
  const timeframes: Record<string, string> = { soon: 'dans les prochaines semaines', planned: 'dans les prochains mois', explore: 'sans échéance arrêtée' }

  return <section className="offer-finder" aria-labelledby="offer-finder-title">
    <p className="eyebrow">Outil d’orientation</p><h2 id="offer-finder-title">Quel est le bon point de départ ?</h2>
    <p>Répondez à trois questions pour repérer une expertise et une ressource à explorer. Cet outil ne choisit pas un forfait et ne calcule aucun tarif.</p>
    <div className="finder-fields">
      <label>1. Quel sujet vous concerne le plus ?
        <select value={focus} onChange={event => setFocus(event.target.value)}><option value="">Choisir une expertise</option>{services.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}{programmes.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}</select>
      </label>
      <label>2. Où en êtes-vous ?
        <select value={stage} onChange={event => setStage(event.target.value)}><option value="">Choisir une étape</option><option value="clarify">Je clarifie le besoin</option><option value="decide">Je prépare une décision</option><option value="implement">Je veux organiser la mise en œuvre</option><option value="learn">Je veux développer des compétences</option></select>
      </label>
      <label>3. Quel est votre horizon ?
        <select value={timeframe} onChange={event => setTimeframe(event.target.value)}><option value="">Choisir un horizon</option><option value="soon">Dans les prochaines semaines</option><option value="planned">Dans les prochains mois</option><option value="explore">J’explore sans échéance fixée</option></select>
      </label>
    </div>
    {selectedOffer && stage && timeframe && <div className="finder-result" aria-live="polite"><p className="eyebrow">Votre point de départ</p><h3>{selectedOffer.title}</h3><p>Votre besoin semble d’abord porter sur {stages[stage]} {timeframes[timeframe]}. Ce repère est indicatif, pas une recommandation professionnelle.</p><div><Link className="button outline" to={`/expertise/${selectedOffer.id}`}>Explorer cette expertise</Link>{guide && <Link className="text-link" to={`/resources/${guide.slug}`}>Lire : {guide.title} <ChevronRight size={16} /></Link>}</div></div>}
    <p className="finder-note">Aucun tarif ni forfait n’est renseigné dans les informations fournies à ce site. Les honoraires ne sont communiqués qu’après cadrage et validation d’une proposition écrite.</p>
    <Link className="text-link" to="/diagnostic">Préparer un diagnostic guidé <ChevronRight size={16} /></Link>
  </section>
}

function Diagnostic() {
  const { locale } = useLocale()
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState({ focus: '', stage: '', timeframe: '' })
  const steps = [
    { key: 'focus', title: 'Quel sujet souhaitez-vous éclaircir ?', options: [['management-consulting', 'Organisation et gestion'], ['financial-engineering', 'Financement ou prévisions'], ['legal-engineering', 'Cadre réglementaire ou formalités'], ['coaching', 'Prise de recul ou décision'], ['training', 'Compétences à renforcer']] },
    { key: 'stage', title: 'Quelle est votre priorité immédiate ?', options: [['clarify', 'Comprendre la situation'], ['decide', 'Comparer des options'], ['implement', 'Structurer les prochaines étapes']] },
    { key: 'timeframe', title: 'Quel est votre horizon de travail ?', options: [['soon', 'Dans les prochaines semaines'], ['planned', 'Dans les prochains mois'], ['explore', 'Je suis encore en phase d’exploration']] },
  ] as const
  const currentStep = steps[stepIndex]
  const selectedFocus = [...services, ...programmes].find(item => item.id === answers.focus)
  const guideId = answers.focus === 'management-consulting' ? 'diagnostic-de-gestion' :
    answers.focus === 'financial-engineering' ? 'preparer-un-projet-financier' :
      answers.focus === 'legal-engineering' ? 'comprendre-le-cadre-ohada' : 'choisir-une-mission-de-conseil'
  const guide = resourceGuides.find(item => item.slug === guideId)

  function restart() {
    setAnswers({ focus: '', stage: '', timeframe: '' })
    setStepIndex(0)
  }

  return <PageShell eyebrow="Outil de préparation" title="Préparer un diagnostic, étape par étape." intro="Quelques questions pour organiser votre réflexion et repérer les informations utiles avant un premier échange.">
    <section className="section"><div className="container diagnostic-layout">
      <div className="diagnostic-intro"><img className="diagnostic-feature-image" src="/images/diagnostic-management.png" alt="Échange professionnel pour préparer un diagnostic de gestion" /><p className="eyebrow">Un repère, pas un avis</p><h2>Clarifiez votre demande avant de décider.</h2><p>Ce parcours ne réalise pas un diagnostic professionnel et ne transmet aucune réponse. Vos choix restent dans cette page et sont effacés lorsque vous la quittez.</p><p>Ne saisissez aucune information personnelle, confidentielle ou financière dans cet outil.</p></div>
      {stepIndex < steps.length ? <div className="diagnostic-panel">
        <p className="eyebrow">{locale === 'en' ? `Stage ${stepIndex + 1} of ${steps.length}` : locale === 'es' ? `Etapa ${stepIndex + 1} de ${steps.length}` : `Étape ${stepIndex + 1} sur ${steps.length}`}</p><progress value={stepIndex + 1} max={steps.length} aria-label={locale === 'en' ? `Stage ${stepIndex + 1} of ${steps.length}` : locale === 'es' ? `Etapa ${stepIndex + 1} de ${steps.length}` : `Étape ${stepIndex + 1} sur ${steps.length}`} />
        <fieldset><legend>{currentStep.title}</legend>{currentStep.options.map(([value, label]) => <label className="diagnostic-option" key={value}><input type="radio" name={currentStep.key} value={value} checked={answers[currentStep.key] === value} onChange={event => setAnswers(previous => ({ ...previous, [currentStep.key]: event.target.value }))} /><span>{label}</span></label>)}</fieldset>
        <div className="diagnostic-controls"><button className="button outline" type="button" disabled={stepIndex === 0} onClick={() => setStepIndex(index => index - 1)}>Précédent</button><button className="button gold" type="button" disabled={!answers[currentStep.key]} onClick={() => setStepIndex(index => index + 1)}>{stepIndex === steps.length - 1 ? 'Voir mon récapitulatif' : 'Continuer'} <ArrowRight size={16} /></button></div>
      </div> : <div className="diagnostic-panel diagnostic-result" aria-live="polite">
        <p className="eyebrow">Votre récapitulatif</p><h2>{selectedFocus?.title}</h2><p>Vous souhaitez {answers.stage === 'clarify' ? 'comprendre la situation' : answers.stage === 'decide' ? 'comparer des options' : 'structurer les prochaines étapes'} {answers.timeframe === 'soon' ? 'dans les prochaines semaines' : answers.timeframe === 'planned' ? 'dans les prochains mois' : 'sans échéance arrêtée'}.</p>
        {selectedFocus && <Link className="button outline" to={`/expertise/${selectedFocus.id}`}>Explorer cette expertise</Link>}
        {guide && <p><Link className="text-link" to={`/resources/${guide.slug}`}>Consulter le guide : {guide.title} <ChevronRight size={16} /></Link></p>}
        <p className="rules">Ce récapitulatif est une aide à la préparation uniquement. Il ne valide ni la faisabilité ni le résultat d’un projet.</p>
        <div className="diagnostic-controls"><button className="button outline" type="button" onClick={restart}>Recommencer</button><Link className="text-link" to="/contact">Voir les modalités de contact <ChevronRight size={16} /></Link></div>
      </div>}
    </div></section>
  </PageShell>
}

function OfferDetail() {
  const { slug } = useParams()
  if (slug === 'diaspora') {
    return <PageShell eyebrow="Accompagnement dédié" title="Diaspora : donner un cadre clair à vos projets en Afrique." intro="Un premier échange pour clarifier vos objectifs, vos questions et les prochaines étapes à instruire.">
      <section className="section"><div className="container diaspora-layout"><figure><img src="/images/diaspora-investment.png" alt="Projet d'investissement depuis la diaspora" /></figure><div><p className="eyebrow">De l’idée au cadrage</p><h2>Avancer avec une vision structurée du projet.</h2><p>Un projet d’investissement implique des choix de stratégie, de financement, d’organisation et de cadre juridique. ATTIC SAS peut vous aider à organiser ces questions et à préparer les décisions, dans le périmètre convenu avec vous.</p><ul><li>Clarifier les objectifs et les hypothèses</li><li>Identifier les informations et interlocuteurs à réunir</li><li>Organiser les étapes d’analyse et de décision</li></ul><p>La faisabilité, les rendements et les financements ne sont jamais garantis ; ils doivent être étudiés au regard de chaque situation.</p><ContactLink>Prendre contact</ContactLink></div></div></section>
    </PageShell>
  }
  const packageRecord = packages.find(item => item.slug === slug)
  if (!packageRecord?.published) return <NotFound />
  return <PageShell eyebrow="Forfait ATTIC" title={packageRecord.name} intro={packageRecord.tagline}>
    <section className="section"><div className="container two-col"><div><p className="eyebrow">Pour qui ?</p><h2>{packageRecord.targetClient}</h2><p>{packageRecord.description}</p><h3>Comprend</h3><ul>{packageRecord.includes.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul><h3>Livrables</h3><ul>{packageRecord.deliverables.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul><p>Durée : {packageRecord.duration}</p>{packageRecord.rate.amount !== null && <p>Tarif : {packageRecord.rate.amount} {packageRecord.rate.currency} / {packageRecord.rate.unit}</p>}{packageRecord.rate.note && <p>{packageRecord.rate.note}</p>}</div><div className="quote-card"><span>Prochaine étape</span><h2>{packageRecord.cta}</h2><Link className="button gold" to="/diagnostic">Préparer un diagnostic <ArrowRight size={16} /></Link></div></div></section>
  </PageShell>
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }
  return <PageShell eyebrow="Contact" title="Parlons de votre projet." intro="Décrivez-nous votre besoin pour préparer un premier échange.">
    <section className="section"><div className="container contact-layout"><div className="contact-details"><img className="contact-feature-image" src="/images/talk-project-hands.png" alt="Professionnel attentif à la préparation d'un projet" /><p className="eyebrow">Un échange de cadrage</p><h2>Commençons par comprendre votre besoin.</h2><p>Le formulaire ci-contre est une maquette d’interface et n’envoie pas encore les informations. Les coordonnées officielles seront publiées dès leur confirmation.</p><div className="placeholder-note">Pour le moment, aucune adresse e-mail ni aucun numéro de téléphone n’est configuré sur ce site.</div></div>
      {submitted ? <div className="success" role="status"><h2>Formulaire de démonstration</h2><p>Votre navigateur n’a transmis aucune information. Le formulaire doit être relié à un canal de contact officiel avant sa mise en production.</p><button className="button outline" type="button" onClick={() => setSubmitted(false)}>Modifier le formulaire</button></div> :
        <form className="form" onSubmit={handleSubmit}><div className="form-grid">
          <label>Prénom *<input required name="firstName" autoComplete="given-name" /></label><label>Nom *<input required name="lastName" autoComplete="family-name" /></label>
          <label>E-mail *<input required name="email" type="email" autoComplete="email" /></label><label>Téléphone<input name="phone" type="tel" autoComplete="tel" /></label>
          <label>Organisation<input name="organisation" autoComplete="organization" /></label><label>Pays<input name="country" autoComplete="country-name" /></label>
          <label className="full">Sujet de votre demande<select name="service" defaultValue=""><option value="">Choisir un sujet</option>{services.map(item => <option key={item.id}>{item.title}</option>)}{programmes.map(item => <option key={item.id}>{item.title}</option>)}</select></label>
          <label className="full">Votre message *<textarea required name="message" rows={5} /></label>
        </div><label className="consent"><input required type="checkbox" /> J’ai compris que ce formulaire de démonstration n’envoie pas mes informations. *</label><button className="button gold" type="submit">Vérifier le formulaire <ArrowRight /></button></form>}
    </div></section>
  </PageShell>
}

function Portal() {
  return <PageShell eyebrow="Le Groupe" title="Un écosystème de compétences." intro="Découvrez les filiales et informations disponibles au sein de GROUPE ATTIC.">
    <section className="section"><div className="container"><div className="section-heading"><p className="eyebrow">Le grenier ATTIC</p><h2>Les compartiments du Groupe.</h2></div><div className="portal-granary" aria-label="Compartiments des filiales du Groupe">{subsidiaries.map((item, i) => <details className="portal-compartment" key={item.slug}><summary><span className="subsidiary-mark">{String(i + 1).padStart(2, '0')}</span><strong>{subsidiaryDisplayName(item, i)}</strong><span className="compartment-prompt">Ouvrir</span></summary><div><p>Coming soon, details to be confirmed</p>{item.active && <Link className="text-link" to={`/subsidiaries/${item.slug}`}>Découvrir cette filiale <ChevronRight size={16} /></Link>}</div></details>)}</div></div></section>
    <section className="section pale"><div className="container two-col"><div><p className="eyebrow">Collaborer</p><h2>Vous souhaitez rejoindre le réseau ou proposer un partenariat ?</h2><p>Présentez votre organisation, votre expérience ou votre proposition. Nous pourrons préciser ensemble le canal de réception des candidatures et les modalités adaptées.</p></div><div className="simple-card"><h3>Prendre contact</h3><p>Les candidatures et demandes de partenariat ne sont pas encore collectées par ce site. Utilisez la page Contact pour connaître l’état de configuration du formulaire.</p><Link className="button outline" to="/contact">Accéder au contact</Link></div></div></section>
  </PageShell>
}

function Subsidiaries() {
  return <PageShell eyebrow="Le Groupe" title="Filiales du Groupe." intro="Les fiches de filiales seront mises à disposition lorsque leurs informations seront confirmées.">
    <section className="section"><div className="container subsidiary-grid">{subsidiaries.map((item, i) => <article className="subsidiary-card" key={item.slug}><div className="subsidiary-mark">{String(i + 1).padStart(2, '0')}</div><h3>{subsidiaryDisplayName(item, i)}</h3>{item.active ? <Link className="text-link" to={`/subsidiaries/${item.slug}`}>Découvrir <ChevronRight /></Link> : <p>Coming soon, details to be confirmed</p>}</article>)}</div></section>
  </PageShell>
}

function SubsidiaryPage() {
  const { slug } = useParams()
  const subsidiary = subsidiaries.find(item => item.slug === slug)
  if (!subsidiary?.active) return <NotFound />
  return <PageShell eyebrow="Filiale GROUPE ATTIC" title={subsidiary.name} intro="part of GROUPE ATTIC">
    <section className="section"><div className="container"><div className="simple-card"><img src={emblem} alt="Emblème de GROUPE ATTIC (emplacement provisoire)" width="72" height="72" /><p>{subsidiary.environmentalCommitment}</p><p>Coming soon, details to be confirmed</p><Link className="button gold" to="/diagnostic">Préparer un diagnostic <ArrowRight size={16} /></Link></div></div></section>
  </PageShell>
}

function FAQ() {
  const items = [
    ['Quels sont les domaines d’intervention d’ATTIC SAS ?', 'Le cabinet intervient en conseil en gestion, ingénierie financière et ingénierie réglementaire. Le périmètre précis est défini en fonction de votre besoin.'],
    ['Comment se déroule une première demande ?', 'Un premier échange permet de comprendre le contexte. Si le besoin relève de nos compétences, une proposition précisant la démarche, le périmètre et les conditions peut être préparée.'],
    ['Intervenez-vous en dehors du Sénégal ?', 'Les projets situés dans les États membres de l’OHADA peuvent être étudiés. La faisabilité et les modalités d’intervention sont examinées au cas par cas.'],
    ['Une demande sur le site constitue-t-elle un engagement ?', 'Non. Une demande d’information ne crée pas d’engagement. Une mission démarre uniquement après accord écrit sur ses conditions.'],
    ['Les contenus du site sont-ils un conseil juridique ou financier ?', 'Non. Les contenus sont d’ordre général et ne remplacent pas une analyse individualisée ni l’avis d’un professionnel habilité.'],
    ['Les offres ont-elles des tarifs fixes ?', 'Les honoraires sont établis selon la nature, le périmètre et les conditions de la mission, puis communiqués dans une proposition écrite.'],
  ]
  return <PageShell eyebrow="Aide" title="Questions fréquentes." intro="Quelques repères pour mieux comprendre nos modalités d’accompagnement.">
    <section className="section"><div className="container faq-list">{items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
  </PageShell>
}

function Resources() {
  const { locale } = useLocale()
  const { slug } = useParams()
  const guide = resourceGuides.find(item => item.slug === slug)
  if (slug && !guide) return <NotFound />
  if (guide) {
    const checklistText = `${translate(guide.title, locale)}\r\n\r\n${guide.checklist.map(item => `- ${translate(item, locale)}`).join('\r\n')}\r\n\r\n${translate('Repères informatifs uniquement. À adapter à votre situation.', locale)}`
    const checklistHref = `data:text/plain;charset=utf-8,${encodeURIComponent(checklistText)}`
    const guideEyebrow = locale === 'en'
      ? `Practical guide · ${translate(guide.category, locale)}`
      : locale === 'es'
        ? `Guía práctica · ${translate(guide.category, locale)}`
        : `Guide pratique · ${guide.category}`
    return <PageShell eyebrow={guideEyebrow} title={guide.title} intro={guide.summary}>
      <section className="section">
        <div className="container resource-article">
          <figure className="photo-frame resource-photo">{[guide.image, ...(guide.additionalImages ?? [])].length > 1 ? <div className="resource-image-pair">{[guide.image, ...(guide.additionalImages ?? [])].map(image => <img key={image} src={image} alt="Illustration du projet" />)}</div> : <img src={guide.image} alt="Scène de travail professionnelle, image d’illustration" />}<figcaption>Photo d’illustration · Unsplash</figcaption></figure>
          <div className="resource-copy">
            <p className="resource-disclaimer">Repères généraux à visée informative. Ils ne constituent ni un conseil personnalisé ni une prestation confirmée d’ATTIC.</p>
            {guide.sections.map(([heading, text]) => <article key={heading}><h2>{heading}</h2><p>{text}</p></article>)}
            <section className="resource-checklist"><h2>Questions à vous poser</h2><ul>{guide.checklist.map(item => <li key={item}>{item}</li>)}</ul></section>
            <a className="button outline checklist-download" href={checklistHref} download={`${guide.slug}-checklist.txt`}><Download size={17} /> Télécharger la check-list (.txt)</a>
            {guide.source && guide.sourceLabel && <p><a className="text-link" href={guide.source} target="_blank" rel="noreferrer">{guide.sourceLabel} <ArrowRight size={16} /></a></p>}
            <p className="rules">Ces informations sont générales et ne remplacent pas la vérification des règles applicables dans votre situation, ni l’avis d’un professionnel qualifié.</p>
            <Link className="button outline" to="/resources">Retour aux guides</Link>
          </div>
        </div>
      </section>
    </PageShell>
  }
  return <PageShell eyebrow="Centre de ressources" title="Des repères pour mieux préparer vos décisions." intro="Des guides pratiques d’information générale pour structurer un besoin, préparer un projet et savoir quelles questions poser.">
    <section className="section"><div className="container"><p className="resource-disclaimer">Ces ressources sont informatives et ne remplacent pas un conseil professionnel adapté à votre situation. Les photos sont illustratives et ne représentent pas nécessairement les équipes ou les locaux d’ATTIC.</p>
      <div className="resource-grid">{resourceGuides.map(guideItem => <article className="resource-card" key={guideItem.slug}><Link to={`/resources/${guideItem.slug}`}>{[guideItem.image, ...(guideItem.additionalImages ?? [])].length > 1 ? <div className="resource-image-pair">{[guideItem.image, ...(guideItem.additionalImages ?? [])].map(image => <img key={image} src={image} alt="Illustration du projet" />)}</div> : <img src={guideItem.image} alt="Scène de travail professionnelle, image d’illustration" />}<div className="resource-card-content"><span className="eyebrow">{guideItem.category}</span><h2>{guideItem.title}</h2><p>{guideItem.summary}</p><span className="text-link">Lire le guide <ChevronRight size={16} /></span></div></Link></article>)}</div>
    </div></section>
  </PageShell>
}

function Careers() {
  return <PageShell eyebrow="Carrières" title="Construire des projets utiles, avec des compétences engagées." intro="Vous souhaitez proposer votre profil au Groupe ATTIC ? Voici comment nous contacter et les informations utiles à partager.">
    <section className="section"><div className="container two-col"><div><p className="eyebrow">Candidature spontanée</p><h2>Présentez votre expérience et vos domaines d’intérêt.</h2><p>Le site ne publie actuellement aucune offre d’emploi vérifiée. Si vous souhaitez nous transmettre une candidature spontanée, indiquez votre métier, votre expérience, votre disponibilité et le type de collaboration recherché.</p><p>N’envoyez que les informations nécessaires et évitez d’inclure des données sensibles. Le formulaire de contact est une maquette et ne transmet pas votre message.</p><Link className="button gold" to="/contact">Voir les modalités de contact <ArrowRight /></Link></div><div className="simple-card"><p className="eyebrow">Avant de postuler</p><h3>À préparer</h3><ul><li>Un CV à jour et adapté au rôle envisagé</li><li>Un court message expliquant votre intérêt</li><li>Vos disponibilités et votre zone géographique</li><li>Des références ou exemples de travaux pertinents, si approprié</li></ul></div></div></section>
  </PageShell>
}

function CustomerService() {
  return <PageShell eyebrow="Aide & service client" title="Comment obtenir une réponse à votre demande." intro="Retrouvez les réponses fréquentes, les informations sur les demandes et les limites des canaux disponibles sur cette version du site.">
    <section className="section"><div className="container"><div className="card-grid three">
      <article className="simple-card"><p className="eyebrow">1 · Consulter</p><h2>Questions fréquentes</h2><p>Consultez les réponses sur les expertises, le déroulement d’une demande, les offres et les contenus du site.</p><Link className="text-link" to="/faq">Accéder aux questions fréquentes <ChevronRight size={16} /></Link></article>
      <article className="simple-card"><p className="eyebrow">2 · Préparer</p><h2>Décrire votre besoin</h2><p>Précisez le contexte, votre objectif, les délais importants et le type d’information dont vous avez besoin.</p><Link className="text-link" to="/resources/choisir-une-mission-de-conseil">Lire le guide de cadrage <ChevronRight size={16} /></Link></article>
      <article className="simple-card"><p className="eyebrow">3 · Contacter</p><h2>Nous écrire</h2><p>Consultez la page de contact pour les informations disponibles. Aucun numéro de téléphone ni adresse e-mail de service client n’a été confirmé pour ce site.</p><Link className="text-link" to="/contact">Voir la page contact <ChevronRight size={16} /></Link></article>
    </div><div className="rules"><strong>À savoir :</strong> le formulaire affiché est une démonstration et n’envoie ni ne stocke les informations saisies. N’y inscrivez pas de données confidentielles. Aucun délai de réponse ni assistance téléphonique n’est annoncé.</div></div></section>
  </PageShell>
}

function Sitemap() {
  const informationLinks: [string, string][] = [['/portal', 'Espace client (prototype)']]
  if (legalDocuments.every(document => document.status === 'approved')) {
    informationLinks.push(['/legal', 'Informations légales et politiques'])
  }
  legalDocuments.filter(document => document.status === 'approved').forEach(document => {
    informationLinks.push([`/legal/${document.slug}`, document.name])
  })
  const pages: { heading: string; links: [string, string][] }[] = [
    { heading: 'Découvrir ATTIC', links: [['/', 'Accueil'], ['/about', 'Le Groupe'], ['/method', 'Notre démarche'], ['/subsidiaries', 'Nos filiales'], ...subsidiaries.filter(item => item.active).map(item => [`/subsidiaries/${item.slug}`, item.name] as [string, string]), ['/careers', 'Nous rejoindre']] },
    { heading: 'Expertises et offres', links: [['/expertise', 'Toutes les expertises'], ...services.map(item => [`/expertise/${item.id}`, item.title] as [string, string]), ...programmes.map(item => [`/expertise/${item.id}`, item.title] as [string, string]), ['/sectors-ohada', 'Secteurs & OHADA'], ['/offers', 'Nos offres'], ['/offers/diaspora', 'Accompagnement diaspora'], ...packages.filter(item => item.published).map(item => [`/offers/${item.slug}`, item.name] as [string, string])] },
    { heading: 'Guides et assistance', links: [['/resources', 'Centre de ressources'], ...resourceGuides.map(item => [`/resources/${item.slug}`, item.title] as [string, string]), ['/diagnostic', 'Diagnostic guidé'], ['/faq', 'Questions fréquentes'], ['/customer-service', 'Aide & service client'], ['/contact', 'Contact']] },
    { heading: 'OHADA', links: [['/sectors-ohada', 'Secteurs & OHADA'], ['/ohada/uniform-acts', 'Actes uniformes OHADA']] },
    { heading: 'Informations', links: informationLinks },
  ]
  return <PageShell eyebrow="Navigation" title="Plan du site." intro="Accédez directement aux pages et ressources disponibles.">
    <section className="section"><div className="container sitemap-grid">{pages.map(group => <section className="simple-card" key={group.heading}><h2>{group.heading}</h2>{group.links.map(([to, label]) => <Link key={to} to={to}>{label}<ChevronRight size={15} /></Link>)}</section>)}</div></section>
  </PageShell>
}

function Legal() {
  return <PageShell eyebrow="Informations" title="Informations légales." intro="">
    <section className="section"><div className="container legal-layout"><aside>{legalDocuments.map(document => <a key={document.id} href={`#${document.slug}`}>{document.name}</a>)}</aside><div className="legal-content">
      {legalDocuments.map(document => <article id={document.slug} key={document.id}><h2>{document.name}</h2><LegalDocumentContent document={document} /></article>)}
    </div></div></section>
  </PageShell>
}

function LegalDocumentContent({ document }: { document: LegalDocumentRecord }) {
  return <div><p>Last updated: {document.lastUpdated}</p>{document.clauses.map(clause => <p key={clause.number}><strong>{clause.number}.</strong> {clause.text}</p>)}</div>
}

function LegalDocumentPage() {
  const { slug } = useParams()
  const document = legalDocuments.find(item => item.slug === slug)
  if (!document) return <NotFound />
  return <PageShell eyebrow="Informations" title={document.name} intro="">
    <section className="section"><div className="container legal-content"><article><h2>{document.name}</h2><LegalDocumentContent document={document} /><Link className="text-link" to="/legal">Retour aux documents juridiques <ChevronRight size={16} /></Link></article></div></section>
  </PageShell>
}

function NotFound() {
  return <PageShell eyebrow="Erreur 404" title="Cette page n’existe pas." intro="Le contenu recherché a peut-être été déplacé."><section className="section"><div className="container"><Link className="button gold" to="/">Revenir à l’accueil <ArrowRight /></Link></div></section></PageShell>
}

function AppRoutes() {
  const location = useLocation()
  const [locale, setLocale] = useState<Locale>(() => {
    const savedLocale = localStorage.getItem('attic-locale')
    return savedLocale === 'en' || savedLocale === 'es' ? savedLocale : 'fr'
  })

  useEffect(() => {
    localStorage.setItem('attic-locale', locale)
    document.documentElement.lang = locale
    const root = document.querySelector<HTMLElement>('.site')
    if (!root) return

    applyTranslations(root, locale)
    const observer = new MutationObserver(() => applyTranslations(root, locale))
    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: translatedAttributes,
    })
    return () => observer.disconnect()
  }, [locale])

  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.site')
    if (root) applyTranslations(root, locale)
    if (!location.hash) {
      window.scrollTo(0, 0)
    } else {
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView())
    }
    const pageTitle = document.querySelector<HTMLElement>('.page-hero h1, .hero h1')?.innerText.replace(/\s+/g, ' ').replace(/\.$/, '')
    document.title = pageTitle ? `${pageTitle} | GROUPE ATTIC` : 'GROUPE ATTIC | Conseil & ingénierie'
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) {
      description.content = locale === 'en'
        ? 'ATTIC SAS supports organizations through management consulting, financial engineering, and regulatory engineering.'
        : locale === 'es'
          ? 'ATTIC SAS acompaña a organizaciones mediante consultoría de gestión e ingeniería financiera y jurídica.'
          : 'ATTIC SAS accompagne les organisations en conseil en gestion, ingénierie financière et ingénierie réglementaire.'
    }
    let robotsMeta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (shouldNoIndex(location.pathname)) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta')
        robotsMeta.name = 'robots'
        document.head.append(robotsMeta)
      }
      robotsMeta.content = 'noindex'
    } else {
      robotsMeta?.remove()
    }
  }, [location.pathname, location.hash, locale])
  const [cookieChoice, setCookieChoice] = useState<string | null>(() => localStorage.getItem('attic-cookie-choice'))
  function chooseCookieOption(choice: 'accepted' | 'refused') {
    localStorage.setItem('attic-cookie-choice', choice)
    setCookieChoice(choice)
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}><div className="site">
    <a className="skip-link" href="#main-content">Aller au contenu principal</a>
    <Header />
    <div id="main-content" className="page-content"><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/method" element={<Method />} />
      <Route path="/expertise" element={<Expertise />} />
      <Route path="/expertise/:slug" element={<Expertise />} />
      <Route path="/sectors-ohada" element={<Sectors />} />
      <Route path="/ohada/uniform-acts" element={<UniformActs />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/offers/:slug" element={<OfferDetail />} />
      <Route path="/diagnostic" element={<Diagnostic />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/resources/:slug" element={<Resources />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/customer-service" element={<CustomerService />} />
      <Route path="/sitemap" element={<Sitemap />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/legal" element={<Legal />} />
      <Route path="/legal/:slug" element={<LegalDocumentPage />} />
      <Route path="/portal" element={<Portal />} />
      <Route path="/subsidiaries" element={<Subsidiaries />} />
      <Route path="/subsidiaries/:slug" element={<SubsidiaryPage />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="*" element={<NotFound />} />
    </Routes></div>
    <Footer />
    {!cookieChoice && <aside className="cookie-banner" aria-label="Information sur les cookies"><div><strong>Votre vie privée</strong><p>Le site utilise des cookies techniques essentiels et des cookies de mesure d’audience anonymes.</p></div><div className="cookie-actions"><button onClick={() => chooseCookieOption('refused')}>Refuser la mesure d’audience</button><button onClick={() => chooseCookieOption('accepted')}>Accepter la mesure d’audience</button><Link to="/legal#cookie-policy">En savoir plus</Link></div></aside>}
  </div></LocaleContext.Provider>
}

function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}

export default App
