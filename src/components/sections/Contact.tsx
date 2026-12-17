import { ArrowUpRight, Mail } from 'lucide-react';
import { links, mailto } from '../../config/site';
import { getDict, type Lang } from '../../i18n/translations';
import type { ResponsiveImage } from '../../lib/images';
import { Button } from '../ui/Button';
import { LinkedInIcon, WhatsAppIcon } from '../ui/Icons';
import styles from './Contact.module.css';

export function Contact({ gptechIcon, lang }: { gptechIcon: ResponsiveImage; lang: Lang }) {
  const dict = getDict(lang);
  const t = dict.contact;
  const newTab = dict.ui.newTab;
  return (
    <section id="contacto" className="section" aria-labelledby="contacto-title">
      <div className="container">
        <div className={`card ${styles.card}`} data-reveal>
          <div className={styles.main}>
            <h2 id="contacto-title" className={styles.title}>
              {t.title}
            </h2>
            <p className={styles.text}>{t.text}</p>
            <p className={styles.availability}>{t.availability}</p>
            <p className={styles.text}>{t.profile}</p>
            <ul className={styles.buttons}>
              <li>
                <Button href={links.linkedin} external newTabLabel={newTab} variant="outline" icon={<LinkedInIcon size={20} />}>
                  LinkedIn
                </Button>
              </li>
              <li>
                <Button href={mailto} variant="outline" icon={<Mail size={20} aria-hidden="true" />}>
                  {links.email}
                </Button>
              </li>
              <li>
                <Button
                  href={links.whatsapp}
                  external
                  newTabLabel={newTab}
                  variant="outline"
                  icon={<WhatsAppIcon size={20} className={styles.whatsapp} />}
                >
                  WhatsApp
                </Button>
              </li>
            </ul>
          </div>

          <aside className={styles.gptech} aria-labelledby="contacto-gptech">
            <div className={styles.gptechHead}>
              <img
                src={gptechIcon.src}
                srcSet={gptechIcon.srcSet}
                sizes="6rem"
                width={gptechIcon.width}
                height={gptechIcon.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3 id="contacto-gptech">GP Tech</h3>
                <p>{t.gptechTagline}</p>
              </div>
            </div>
            <p className={styles.gptechText}>{t.gptechText}</p>
            <Button
              href={links.gptech}
              external
              newTabLabel={newTab}
              variant="outline"
              size="sm"
              iconEnd={<ArrowUpRight size={16} aria-hidden="true" />}
            >
              {t.gptechCta}
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
}
