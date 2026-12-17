import { TrendingUp } from 'lucide-react';
import { experience, formatMonth, type Job } from '../../data/experience';
import { getDict, type Dict, type Lang } from '../../i18n/translations';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './Experience.module.css';

/**
 * Duración legible de un puesto terminado ("3 años y 1 mes"). El puesto actual no
 * muestra duración: sería un cálculo fijo a la fecha del build.
 */
function duration(job: Job & { end: string }, d: Dict['experience']['duration']): string {
  const [sy, sm] = job.start.split('-').map(Number);
  const [ey, em] = job.end.split('-').map(Number);
  const total = (ey - sy) * 12 + (em - sm);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? d.year : d.years}`);
  if (months) parts.push(`${months} ${months === 1 ? d.month : d.months}`);
  return parts.join(` ${d.and} `) || d.lessThanMonth;
}

export function Experience({ lang }: { lang: Lang }) {
  const t = getDict(lang).experience;
  return (
    <section id="experiencia" className="section" aria-labelledby="experiencia-title">
      <div className={`container ${styles.layout}`}>
        <aside className={styles.aside}>
          <SectionHeading id="experiencia-title" title={t.title} subtitle={t.subtitle} />
          <div className={`card ${styles.summary}`} data-reveal>
            <TrendingUp size={40} strokeWidth={1.8} aria-hidden="true" />
            <p className={styles.summaryValue}>
              {t.summary.value} <span>{t.summary.label}</span>
            </p>
            <p className={styles.summaryText}>{t.summary.text}</p>
          </div>
        </aside>

        <ol className={styles.timeline}>
          {experience.map((job) => {
            const j = t.jobs[job.id];
            return (
            <li key={job.id} className={styles.job} data-reveal>
              <span className={`${styles.dot} ${job.end === null ? styles.current : ''}`} aria-hidden="true" />
              <div className={`card ${styles.jobCard}`}>
                <header className={styles.jobHeader}>
                  <h3>
                    {j.role} <span className={styles.company}>· {j.company}</span>
                  </h3>
                  <p className={styles.dates}>
                    <time dateTime={job.start}>{formatMonth(job.start)}</time> –{' '}
                    {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : t.present}
                    {job.end && <span className={styles.duration}> · {duration({ ...job, end: job.end }, t.duration)}</span>}
                  </p>
                </header>
                <p className={styles.jobSummary}>{j.summary}</p>
                {j.highlights.length > 0 && (
                  <ul className={styles.highlights}>
                    {j.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <ul className={styles.tech} aria-label={t.techAria}>
                  {j.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
