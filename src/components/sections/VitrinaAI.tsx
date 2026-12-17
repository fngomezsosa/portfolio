/** "IA en Vitrina": los módulos de IA de la plantilla. */
import { Bot, Layers, ReceiptText } from 'lucide-react';
import { getDict, type Lang } from '../../i18n/translations';
import { InfoCards } from './InfoCards';

const icons = [
  <Layers key="multi" size={26} strokeWidth={1.6} aria-hidden="true" />,
  <ReceiptText key="receipts" size={26} strokeWidth={1.6} aria-hidden="true" />,
  <Bot key="assistant" size={26} strokeWidth={1.6} aria-hidden="true" />,
];

export function VitrinaAI({ lang }: { lang: Lang }) {
  const t = getDict(lang).vitrinaAI;
  return (
    <InfoCards
      id="ia-vitrina"
      title={t.title}
      subtitle={t.subtitle}
      items={t.items.map((item, i) => ({ ...item, icon: icons[i] }))}
    />
  );
}
