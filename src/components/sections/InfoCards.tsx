/**
 * Sección de tarjetas informativas (título, subtítulo y 3 tarjetas con ícono).
 * La usan "IA en Vitrina" y "Calidad y testing".
 */
import type { ReactNode } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './InfoCards.module.css';

export interface InfoCard {
  icon: ReactNode;
  title: string;
  text: string;
  /** Línea adicional, debajo del texto. */
  note?: string;
}

export function InfoCards({ id, title, subtitle, items }: { id: string; title: string; subtitle: string; items: InfoCard[] }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeading id={`${id}-title`} title={title} subtitle={subtitle} />
        <ul className={styles.cards}>
          {items.map((item, i) => (
            <li
              key={item.title}
              className={`card ${styles.card}`}
              data-reveal
              style={{ '--reveal-delay': `${i * 0.1}s` } as React.CSSProperties}
            >
              <span className={styles.icon}>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.note && <p>{item.note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
