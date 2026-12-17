import { Mail } from 'lucide-react';
import { links, mailto, site } from '../../config/site';
import { navigation } from '../../config/navigation';
import { getDict, type Lang } from '../../i18n/translations';
import type { ResponsiveImage } from '../../lib/images';
import { LinkedInIcon } from '../ui/Icons';
import { Logo } from '../ui/Logo';
import styles from './Footer.module.css';

export function Footer({ gptechIcon, year, lang }: { gptechIcon: ResponsiveImage; year: number; lang: Lang }) {
  const dict = getDict(lang);
  const { ui } = dict;
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.identity}>
          <Logo homeLabel={ui.goHome} />
          <p className={styles.role}>{dict.hero.role}</p>
        </div>

        <nav aria-label={ui.footerNavAria}>
          <ul className={styles.nav}>
            {navigation
              .filter((n) => n.id !== 'inicio')
              .map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{ui.nav[n.id]}</a>
                </li>
              ))}
          </ul>
        </nav>

        <ul className={styles.social}>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon size={22} />
              <span className="visually-hidden">LinkedIn {ui.newTab}</span>
            </a>
          </li>
          <li>
            <a href={mailto}>
              <Mail size={22} aria-hidden="true" />
              <span className="visually-hidden">Email</span>
            </a>
          </li>
        </ul>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {site.fullName}. {dict.footer.rights}
        </p>
        <a href={links.gptech} target="_blank" rel="noopener noreferrer" className={styles.gptech}>
          <img src={gptechIcon.src} width={gptechIcon.width} height={gptechIcon.height} alt="" loading="lazy" decoding="async" />
          {dict.footer.gptech}
          <span className="visually-hidden"> {ui.newTab}</span>
        </a>
      </div>
    </footer>
  );
}
