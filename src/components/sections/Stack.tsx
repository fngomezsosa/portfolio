import type { ReactNode } from 'react';
import { stack } from '../../data/stack';
import { getDict, type Lang } from '../../i18n/translations';
import { SectionHeading } from '../ui/SectionHeading';
import { TechIcon } from '../ui/TechIcon';
import styles from './Stack.module.css';

/**
 * Sección Stack. El carrusel (island) entra como `children` desde la página:
 * así esta sección es HTML estático y solo el carrusel carga JavaScript.
 */
export function Stack({ children, lang }: { children?: ReactNode; lang: Lang }) {
  const t = getDict(lang).stack;
  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="container">
        <div className={`card ${styles.panel}`} data-reveal>
          <div className={styles.intro}>
            <SectionHeading id="stack-title" title={t.title} subtitle={t.subtitle} />
          </div>
          <div className={styles.carousel}>{children}</div>
        </div>

        <div className={styles.groups}>
          {stack.map((group, i) => (
            <section
              key={group.id}
              className={styles.group}
              aria-labelledby={`stack-${group.id}`}
              data-reveal
              style={{ '--reveal-delay': `${(i % 3) * 0.08}s` } as React.CSSProperties}
            >
              <h3 id={`stack-${group.id}`}>{t.categories[group.id]}</h3>
              <ul>
                {group.items.map((tech) => (
                  <li key={tech.name}>
                    <TechIcon icon={tech.icon} size={16} />
                    {t.techNames[tech.name] ?? tech.name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
