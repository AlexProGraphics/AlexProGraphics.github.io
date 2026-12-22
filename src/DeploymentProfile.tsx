import { ArrowUpRight } from 'lucide-react'
import { bi, deploymentProfile as profile } from './data'
import type { Lang } from './data'
import './deployment.css'

function ImpactList({ lang }: { lang: Lang }) {
  return <ul className="deployment-impacts">
    {profile.impacts.map(({ title, detail }) => <li key={title.en}>
      <strong>{title[lang]}</strong>
      <p>{detail[lang]}</p>
    </li>)}
  </ul>
}

function DeploymentDetails({ lang }: { lang: Lang }) {
  return <div className="deployment-details">
    <div>
      <h3>{bi('Áreas de enfoque', 'Deployment skills')[lang]}</h3>
      <p>{profile.skills[lang]}</p>
      <h3>{bi('Formación', 'Education')[lang]}</h3>
      <ul>{profile.education.map(degree => <li key={degree.en}>{degree[lang]}</li>)}</ul>
    </div>
    <aside className="deployment-kit">
      <span className="eyebrow">{profile.kit.status[lang]}</span>
      <h3>{profile.kit.name}</h3>
      <p>{profile.kit.stack}</p>
    </aside>
  </div>
}

export function DeploymentFeature({ lang }: { lang: Lang }) {
  return <section id="deployment" className="section-space deployment-feature" tabIndex={-1} aria-labelledby="deployment-title">
    <div className="section-heading">
      <div>
        <span className="eyebrow">{bi('DESTACADO / IA EN PRODUCCIÓN', 'FEATURED / AI IN PRODUCTION')[lang]}</span>
        <h2 id="deployment-title">{profile.headline}</h2>
        <p className="deployment-roles">{profile.roles}</p>
      </div>
      <a className="button-primary" href="./deployment-strategist/">
        {bi('Ver perfil en inglés', 'View deployment profile')[lang]}<ArrowUpRight size={16} aria-hidden="true"/>
      </a>
    </div>
    <ImpactList lang={lang}/>
    <DeploymentDetails lang={lang}/>
  </section>
}

export function DeploymentPage() {
  return <main className="deployment-page">
    <a className="deployment-back" href="../?lang=en">← Full portfolio</a>
    <header className="deployment-header">
      <p className="eyebrow">Alejandro Muñoz de la Morena</p>
      <h1>{profile.headline}</h1>
      <p className="deployment-roles">{profile.roles}</p>
      <p className="deployment-location">Madrid, Spain · English C1</p>
      <p>Analyst, AI &amp; Technology Strategy at Accenture · Since March 2024</p>
      <nav className="deployment-links" aria-label="Profiles">
        <a href="https://github.com/AlexProGraphics">GitHub <ArrowUpRight size={14} aria-hidden="true"/></a>
        <a href="https://www.linkedin.com/in/alejandro-mu%C3%B1oz-de-la-morena-000b83177">LinkedIn <ArrowUpRight size={14} aria-hidden="true"/></a>
      </nav>
    </header>
    <section aria-labelledby="deployment-impact">
      <h2 id="deployment-impact">Production impact</h2>
      <ImpactList lang="en"/>
      <DeploymentDetails lang="en"/>
    </section>
  </main>
}
