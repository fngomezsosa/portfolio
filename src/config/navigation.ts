/**
 * Secciones de la one page con entrada en el menú, en el orden en que aparecen.
 * El `id` es el ancla de cada sección; las etiquetas están en src/i18n/translations.ts (ui.nav).
 */
export const navigation = [
  { id: 'inicio' },
  { id: 'sobre-mi' },
  { id: 'gp-tech' },
  { id: 'arquitectura' },
  { id: 'stack' },
  { id: 'experiencia' },
  { id: 'contacto' },
] as const;

export type SectionId = (typeof navigation)[number]['id'];

/**
 * Secciones sin entrada propia en el menú: mientras están en pantalla, se marca
 * la entrada indicada. "IA en Vitrina" y "Calidad y testing" son de GP Tech.
 */
export const sectionAliases: Record<string, SectionId> = {
  'ia-vitrina': 'gp-tech',
  calidad: 'gp-tech',
};
