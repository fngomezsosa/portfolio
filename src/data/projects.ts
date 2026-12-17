/**
 * Sistemas de GP Tech (sección "GP Tech"). Solo estructura: los textos (tagline,
 * descripción, funcionalidades, chat ilustrativo) están en src/i18n/translations.ts
 * (gptech.projects), con la misma clave que `id`.
 * Regla: solo funcionalidades implementadas.
 */
import type { ImageMetadata } from 'astro';
import tupropiaLogo from '../assets/logos/tupropia-logo.png';
import tuagenciaLogo from '../assets/logos/tuagencia-logo.png';

export type ProjectId = 'tupropia' | 'tuagencia' | 'vitrina';

export interface Project {
  id: ProjectId;
  /** Nombre visible: si hay logo, es su texto alternativo. */
  name: string;
  /** Logo oficial; sin logo, la tarjeta muestra el nombre como texto. */
  logo?: ImageMetadata;
  /** Muestra el teléfono con la conversación ilustrativa (decorativa). */
  chat: boolean;
}

export const projects: Project[] = [
  { id: 'tupropia', name: 'TuPropIA', logo: tupropiaLogo, chat: true },
  { id: 'tuagencia', name: 'TuAgencIA', logo: tuagenciaLogo, chat: true },
  { id: 'vitrina', name: 'Vitrina', chat: false },
];
