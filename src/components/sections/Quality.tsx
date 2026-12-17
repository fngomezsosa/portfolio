/** "Calidad y testing": tests de backend, CI y e2e de los sistemas de GP Tech. */
import { FlaskConical, MonitorCheck, Workflow } from 'lucide-react';
import { getDict, type Lang } from '../../i18n/translations';
import { InfoCards } from './InfoCards';

const icons = [
  <FlaskConical key="tests" size={26} strokeWidth={1.6} aria-hidden="true" />,
  <Workflow key="ci" size={26} strokeWidth={1.6} aria-hidden="true" />,
  <MonitorCheck key="e2e" size={26} strokeWidth={1.6} aria-hidden="true" />,
];

export function Quality({ lang }: { lang: Lang }) {
  const t = getDict(lang).quality;
  return (
    <InfoCards id="calidad" title={t.title} subtitle={t.subtitle} items={t.items.map((item, i) => ({ ...item, icon: icons[i] }))} />
  );
}
