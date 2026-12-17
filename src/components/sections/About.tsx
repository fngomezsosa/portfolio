import { ArrowRight, Code2, Rocket } from 'lucide-react';
import { siPython } from 'simple-icons';
import { aboutStatIcons } from '../../data/about';
import { getDict, type Lang } from '../../i18n/translations';
import type { ResponsiveImage } from '../../lib/images';
import { Button } from '../ui/Button';
import { BrandIcon } from '../ui/Icons';
import styles from './About.module.css';

const statIcons = {
  code: <Code2 size={30} strokeWidth={1.6} aria-hidden="true" />,
  python: <BrandIcon icon={siPython} size={28} />,
  rocket: <Rocket size={30} strokeWidth={1.6} aria-hidden="true" />,
};

export function About({ photo, lang }: { photo: ResponsiveImage; lang: Lang }) {
  const t = getDict(lang).about;
  return (
    <section id="sobre-mi" className={`section ${styles.section}`} aria-labelledby="sobre-mi-title">
      <div className="container">
        <div className={`card ${styles.card}`} data-reveal>
          <div className={styles.photo}>
            <img
              src={photo.src}
              srcSet={photo.srcSet}
              sizes="(min-width: 1024px) 18rem, (min-width: 640px) 16rem, 70vw"
              width={photo.width}
              height={photo.height}
              alt={t.photoAlt}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className={styles.text}>
            <span className={styles.bar} aria-hidden="true" />
            <h2 id="sobre-mi-title" className={styles.title}>
              {t.title}
            </h2>
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Button href="#experiencia" variant="ghost" iconEnd={<ArrowRight size={18} aria-hidden="true" />}>
              {t.seeExperience}
            </Button>
          </div>

          <ul className={styles.stats}>
            {t.stats.map((s, i) => (
              <li key={s.label}>
                <span className={styles.statIcon}>{statIcons[aboutStatIcons[i]]}</span>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
