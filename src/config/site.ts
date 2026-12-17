/**
 * Datos personales, enlaces y contacto. Fuente única: si cambia un link, se cambia acá.
 * Los textos visibles (rol, descripción, SEO…) están en src/i18n/translations.ts.
 */
import type { Lang } from '../i18n/translations';

export const site = {
  name: 'Federico Gómez',
  fullName: 'Federico Nicolás Gómez',
  initials: 'FG',
  location: 'Buenos Aires, Argentina',
} as const;

export const links = {
  email: 'fngomezsosa@gmail.com',
  linkedin: 'https://www.linkedin.com/in/federico-nicolas-gomez-421b14192',
  // GitHub: no se muestra (los repos son privados). Para reactivarlo:
  //   1. agregar acá `github: 'https://github.com/<usuario>'`;
  //   2. sumar el ícono al footer (src/components/sections/Footer.tsx) con el componente
  //      BrandIcon + siGithub de simple-icons (ver src/components/ui/Icons.tsx);
  //   3. sumarlo a `sameAs` del JSON-LD en src/pages/[...lang].astro;
  //   4. actualizar los tests que verifican que no haya links a GitHub.
  // Número del CV en formato internacional (Argentina, celular: 54 9 11 …).
  whatsapp: 'https://wa.me/5491134363005?text=' + encodeURIComponent('Hola Federico, vi tu portfolio y quería contactarte.'),
  gptech: 'https://www.gp-tech.com.ar/',
} as const;

/**
 * CV descargable según el idioma de la página (archivos en public/).
 *
 * Ojo: public/Federico_Gomez_CV.pdf es una COPIA de CV_Federico_Gomez_IA_ES.pdf. El sitio no
 * la enlaza; existe por compatibilidad, para que siga funcionando el link anterior
 * (/Federico_Gomez_CV.pdf). Al actualizar el CV en español hay que actualizar también esa
 * copia (un test verifica que los dos archivos sean idénticos).
 */
export const cvFiles: Record<Lang, string> = {
  es: '/CV_Federico_Gomez_IA_ES.pdf',
  en: '/CV_Federico_Gomez_IA_EN.pdf',
};

export const mailto = `mailto:${links.email}`;
