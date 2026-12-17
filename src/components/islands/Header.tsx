/**
 * Header sticky (island, client:load).
 * - Scroll spy: marca la sección visible en la navegación.
 * - Menú hamburguesa por debajo de 1200px: Esc cierra y devuelve el foco al botón;
 *   elegir una sección cierra el menú.
 * - Selector de idioma ES | EN: links a / y /en/; al elegir, se guarda la preferencia.
 * Sin JS (antes de hidratar), los enlaces funcionan igual: son anclas y links.
 * Los textos llegan por props (no se importa el diccionario: no viaja al navegador).
 */
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navigation, sectionAliases, type SectionId } from '../../config/navigation';
import type { Lang } from '../../i18n/translations';
import { Logo } from '../ui/Logo';
import styles from './Header.module.css';

export interface HeaderLabels {
  nav: Record<SectionId, string>;
  navAria: string;
  navMenuAria: string;
  openMenu: string;
  closeMenu: string;
  talk: string;
  goHome: string;
  langAria: string;
  langNames: Record<Lang, string>;
}

interface HeaderProps {
  lang: Lang;
  labels: HeaderLabels;
  /** Home de cada idioma, p. ej. { es: '/', en: '/en/' }. */
  langPaths: Record<Lang, string>;
  /** Clave de localStorage con la preferencia de idioma. */
  storageKey: string;
}

export default function Header({ lang, labels, langPaths, storageKey }: HeaderProps) {
  const [active, setActive] = useState<SectionId>('inicio');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Scroll spy: la sección que cruza la franja central de la pantalla es la activa.
  useEffect(() => {
    const ids = [...navigation.map((item) => item.id), ...Object.keys(sectionAliases)];
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          setActive(sectionAliases[id] ?? (id as SectionId));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menú abierto: Esc cierra, pasar a escritorio cierra, foco al primer enlace.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1200px)'); // mismo corte que Header.module.css
    const onChange = () => desktop.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onChange);
    };
  }, [open]);

  const navLinks = (variant: 'desktop' | 'mobile') =>
    navigation.map((item) => (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          className={`${styles.link} ${active === item.id ? styles.active : ''}`}
          aria-current={active === item.id ? 'location' : undefined}
          onClick={variant === 'mobile' ? () => setOpen(false) : undefined}
        >
          {labels.nav[item.id]}
        </a>
      </li>
    ));

  /** Guarda la preferencia y conserva la sección actual (#ancla) al cambiar de idioma. */
  const chooseLang = (target: Lang) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      localStorage.setItem(storageKey, target);
    } catch {
      // Sin storage: el cambio vale para esta navegación.
    }
    event.currentTarget.href = langPaths[target] + window.location.hash;
  };

  const langLinks = (Object.keys(langPaths) as Lang[]).map((l, i) => (
    <span key={l} className={styles.langItem}>
      {i > 0 && (
        <span className={styles.langSep} aria-hidden="true">
          |
        </span>
      )}
      <a
        href={langPaths[l]}
        hrefLang={l}
        lang={l}
        className={`${styles.langLink} ${l === lang ? styles.langActive : ''}`}
        aria-current={l === lang ? 'true' : undefined}
        onClick={chooseLang(l)}
      >
        {l.toUpperCase()}
        <span className="visually-hidden"> {labels.langNames[l]}</span>
      </a>
    </span>
  ));

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.solid : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Logo homeLabel={labels.goHome} />

        <nav aria-label={labels.navAria} className={styles.desktopNav}>
          <ul>{navLinks('desktop')}</ul>
        </nav>

        <nav aria-label={labels.langAria} className={styles.lang}>
          {langLinks}
        </nav>

        <a href="#contacto" className={styles.cta}>
          {labels.talk} <ArrowRight size={16} aria-hidden="true" />
        </a>

        <button
          ref={buttonRef}
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="visually-hidden">{open ? labels.closeMenu : labels.openMenu}</span>
        </button>
      </div>

      <div id="menu-mobile" ref={panelRef} className={styles.panel} hidden={!open}>
        <nav aria-label={labels.navMenuAria} className="container">
          <ul>{navLinks('mobile')}</ul>
          <a href="#contacto" className={styles.panelCta} onClick={() => setOpen(false)}>
            {labels.talk} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
