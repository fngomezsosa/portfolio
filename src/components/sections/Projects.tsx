/**
 * Sección "GP Tech": la empresa y sus tres sistemas (TuPropIA, TuAgencIA, Vitrina).
 * Las tarjetas son presentaciones visuales, sin enlaces.
 */
import { Check } from 'lucide-react';
import { projects, type Project } from '../../data/projects';
import { getDict, type Lang } from '../../i18n/translations';
import type { ResponsiveImage } from '../../lib/images';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './Projects.module.css';

/** Teléfono armado con HTML/CSS que muestra una conversación ilustrativa (decorativa). */
function PhonePreview({ title, messages, icon }: { title: string; messages: string[]; icon?: ResponsiveImage }) {
  return (
    <div className={styles.phone} aria-hidden="true">
      <div className={styles.phoneScreen}>
        <div className={styles.phoneBar}>
          {icon && <img src={icon.src} width={icon.width} height={icon.height} alt="" loading="lazy" decoding="async" />}
          <span>{title}</span>
        </div>
        <div className={styles.messages}>
          {messages.map((text, i) => (
            <p key={text} className={i % 2 === 0 ? styles.bot : styles.user}>
              {text}
            </p>
          ))}
          <p className={styles.typing}>
            <span />
            <span />
            <span />
          </p>
        </div>
      </div>
    </div>
  );
}

export interface ProjectImages {
  logo?: ResponsiveImage;
  icon?: ResponsiveImage;
  /** Logo chico de GP Tech, para la línea "Producto de GP Tech" (tarjetas sin logo propio). */
  company?: ResponsiveImage;
}

function ProjectCard({
  project,
  images,
  index,
  lang,
}: {
  project: Project;
  images: ProjectImages;
  index: number;
  lang: Lang;
}) {
  const t = getDict(lang).gptech.projects[project.id];
  const chat = 'chat' in t ? t.chat : undefined;
  const byline = 'byline' in t ? t.byline : undefined;
  const badge = 'badge' in t ? t.badge : undefined;
  return (
    <article
      className={`card ${styles.project} ${styles[project.id]}`}
      data-reveal
      style={{ '--reveal-delay': `${index * 0.1}s` } as React.CSSProperties}
    >
      <div className={styles.visual}>
        <div className={styles.brandBlock}>
          <h3 className={styles.logoHeading}>
            {images.logo ? (
              <img
                src={images.logo.src}
                srcSet={images.logo.srcSet}
                sizes="(min-width: 1024px) 15rem, 60vw"
                width={images.logo.width}
                height={images.logo.height}
                alt={project.name}
                loading="lazy"
                decoding="async"
                className={styles.logoFull}
              />
            ) : (
              <span className={styles.logoName}>{project.name}</span>
            )}
          </h3>
          {byline && (
            <p className={styles.byline}>
              {images.company && (
                <img
                  src={images.company.src}
                  width={images.company.width}
                  height={images.company.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              )}
              {byline}
            </p>
          )}
          {badge && <p className={styles.badge}>{badge}</p>}
        </div>
        {project.chat && chat && <PhonePreview title={chat.title} messages={chat.messages} icon={images.icon} />}
        {!project.chat && <div className={styles.orbit} aria-hidden="true" />}
      </div>

      <div className={styles.body}>
        <p className={styles.tagline}>{t.tagline}</p>
        <p className={styles.description}>{t.description}</p>

        <h4 className={styles.featuresTitle}>{t.featuresTitle}</h4>
        <ul className={styles.features}>
          {t.features.map((f) => (
            <li key={f}>
              <Check size={16} strokeWidth={2.5} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Projects({ images, lang }: { images: Record<string, ProjectImages>; lang: Lang }) {
  const t = getDict(lang).gptech;
  return (
    <section id="gp-tech" className="section" aria-labelledby="gp-tech-title">
      <div className="container">
        <SectionHeading id="gp-tech-title" title={t.title} subtitle={t.subtitle} note={t.note} />
        <div className={styles.grid}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} images={images[p.id]} index={i} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
