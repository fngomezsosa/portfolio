/**
 * Caso de arquitectura: cómo funciona TuPropIA. Solo íconos, en el orden de los
 * textos de src/i18n/translations.ts (architecture.steps, decisions, hybrid.steps).
 */
export type ArchitectureIcon = 'whatsapp' | 'webhook' | 'queue' | 'bot' | 'shield' | 'crm';
export type DecisionIcon = 'shield' | 'search' | 'tenants';
export type HybridIcon = 'extract' | 'filter' | 'relax' | 'rank';

export const architectureStepIcons: ArchitectureIcon[] = ['whatsapp', 'webhook', 'queue', 'bot', 'shield', 'crm'];
export const architectureDecisionIcons: DecisionIcon[] = ['shield', 'search', 'tenants'];
export const hybridStepIcons: HybridIcon[] = ['extract', 'filter', 'relax', 'rank'];
