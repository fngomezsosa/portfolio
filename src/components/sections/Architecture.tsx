/**
 * Cómo funciona TuPropIA: diagrama de flujo hecho con HTML/CSS (sin imágenes),
 * decisiones de diseño y búsqueda híbrida.
 * El diagrama es una lista ordenada: los lectores de pantalla leen los pasos en orden; las
 * flechas son decorativas. Horizontal en desktop, vertical en mobile y tablet.
 */
import {
  ArrowRight,
  Bot,
  Building2,
  Database,
  Filter,
  ListFilter,
  ListOrdered,
  ScanText,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Webhook,
} from 'lucide-react';
import {
  architectureDecisionIcons,
  architectureStepIcons,
  hybridStepIcons,
  type ArchitectureIcon,
  type DecisionIcon,
  type HybridIcon,
} from '../../data/architecture';
import { getDict, type Lang } from '../../i18n/translations';
import { SectionHeading } from '../ui/SectionHeading';
import { WhatsAppIcon } from '../ui/Icons';
import styles from './Architecture.module.css';

const stepIcons: Record<ArchitectureIcon, React.ReactNode> = {
  whatsapp: <WhatsAppIcon size={24} />,
  webhook: <Webhook size={24} strokeWidth={1.7} aria-hidden="true" />,
  queue: <ListOrdered size={24} strokeWidth={1.7} aria-hidden="true" />,
  bot: <Bot size={24} strokeWidth={1.7} aria-hidden="true" />,
  shield: <ShieldCheck size={24} strokeWidth={1.7} aria-hidden="true" />,
  crm: <Database size={24} strokeWidth={1.7} aria-hidden="true" />,
};

const decisionIcons: Record<DecisionIcon, React.ReactNode> = {
  shield: <ShieldCheck size={26} strokeWidth={1.6} aria-hidden="true" />,
  search: <Search size={26} strokeWidth={1.6} aria-hidden="true" />,
  tenants: <Building2 size={26} strokeWidth={1.6} aria-hidden="true" />,
};

const hybridIcons: Record<HybridIcon, React.ReactNode> = {
  extract: <ScanText size={24} strokeWidth={1.6} aria-hidden="true" />,
  filter: <Filter size={24} strokeWidth={1.6} aria-hidden="true" />,
  relax: <SlidersHorizontal size={24} strokeWidth={1.6} aria-hidden="true" />,
  rank: <ListFilter size={24} strokeWidth={1.6} aria-hidden="true" />,
};

export function Architecture({ lang }: { lang: Lang }) {
  const t = getDict(lang).architecture;
  return (
    <section id="arquitectura" className="section" aria-labelledby="arquitectura-title">
      <div className="container">
        <SectionHeading id="arquitectura-title" title={t.title} subtitle={t.subtitle} />

        <div className={`card ${styles.diagram}`} data-reveal>
          <ol className={styles.flow} aria-label={t.flowAria}>
            {t.steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <div className={styles.node}>
                  <span className={styles.number} aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className={styles.icon}>{stepIcons[architectureStepIcons[i]]}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDetail}>{step.detail}</p>
                </div>
                {i < t.steps.length - 1 && (
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowRight size={20} strokeWidth={2} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <h3 className={styles.decisionsTitle} data-reveal>
          {t.decisionsTitle}
        </h3>
        <ul className={styles.decisions}>
          {t.decisions.map((d, i) => (
            <li
              key={d.title}
              className={`card ${styles.decision}`}
              data-reveal
              style={{ '--reveal-delay': `${i * 0.1}s` } as React.CSSProperties}
            >
              <span className={styles.decisionIcon}>{decisionIcons[architectureDecisionIcons[i]]}</span>
              <h4>{d.title}</h4>
              <p>{d.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.hybrid} data-testid="hybrid-search">
          <h3 className={styles.decisionsTitle} data-reveal>
            {t.hybrid.title}
          </h3>
          <p className={styles.hybridIntro} data-reveal>
            {t.hybrid.intro}
          </p>
          <ol className={styles.hybridSteps}>
            {t.hybrid.steps.map((s, i) => (
              <li
                key={s.title}
                className={`card ${styles.decision}`}
                data-reveal
                style={{ '--reveal-delay': `${i * 0.08}s` } as React.CSSProperties}
              >
                <span className={styles.decisionIcon}>{hybridIcons[hybridStepIcons[i]]}</span>
                <h4>
                  <span className={styles.hybridNumber} aria-hidden="true">
                    {i + 1}.
                  </span>{' '}
                  {s.title}
                </h4>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
