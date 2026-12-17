export type JobId = 'gptech' | 'e2e' | 'improntus' | 'lyracons' | 'tije';

/**
 * Trayectoria, de la más reciente a la más antigua. Solo fechas: rol, empresa,
 * textos y tecnologías de cada puesto están en src/i18n/translations.ts (experience.jobs).
 * No agregar logros ni métricas que no estén en el CV.
 */
export interface Job {
  id: JobId;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM o null si es el puesto actual (sin duración calculada). */
  end: string | null;
}

export const experience: Job[] = [
  { id: 'gptech', start: '2026-05', end: null },
  { id: 'e2e', start: '2023-11', end: '2026-11' },
  { id: 'improntus', start: '2022-08', end: '2023-11' },
  { id: 'lyracons', start: '2020-08', end: '2022-08' },
  { id: 'tije', start: '2015-02', end: '2020-08' },
];

/** "2023-11" → "11/2023" */
export function formatMonth(ym: string): string {
  const [year, month] = ym.split('-');
  return `${month}/${year}`;
}
