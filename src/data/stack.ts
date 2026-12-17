/**
 * Stack tecnológico agrupado por área. Los nombres de categoría (y los pocos nombres de
 * tecnología que cambian por idioma) están en src/i18n/translations.ts (stack).
 * Íconos: oficiales de Simple Icons (CC0) cuando existen. AWS, OpenAI, Playwright, Whisper
 * y los conceptos sin marca (LLMs, RAG…) usan íconos genéricos de Lucide.
 * Los imports son con nombre: el carrusel solo empaqueta los íconos que se usan.
 */
import {
  siPython,
  siDjango,
  siFastapi,
  siPhp,
  siSymfony,
  siReact,
  siJavascript,
  siTypescript,
  siClaude,
  siPostgresql,
  siMysql,
  siMongodb,
  siRedis,
  siDocker,
  siServerless,
  siGraphql,
  siGit,
  siLangchain,
  siLanggraph,
  siSqlalchemy,
  siAstro,
  siCloudflareworkers,
  siGithubactions,
  type SimpleIcon,
} from 'simple-icons';
import {
  Braces,
  Brain,
  Cloud,
  Database,
  FileCode,
  Layers,
  ListOrdered,
  Network,
  Search,
  Sparkles,
  Webhook,
  Zap,
  Bot,
  Boxes,
  ReceiptText,
  FileJson,
  UserCheck,
  AudioLines,
  FlaskConical,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react';

export type TechIconRef = { kind: 'brand'; icon: SimpleIcon } | { kind: 'generic'; icon: LucideIcon };

export interface Tech {
  name: string;
  icon: TechIconRef;
  /** false: se muestra en su bloque, pero no en el carrusel de arriba. */
  carousel?: boolean;
}

export type CategoryId = 'backend' | 'frontend' | 'ia' | 'datos' | 'cloud' | 'otras';

export interface TechCategory {
  id: CategoryId;
  items: Tech[];
}

const brand = (icon: SimpleIcon): TechIconRef => ({ kind: 'brand', icon });
const generic = (icon: LucideIcon): TechIconRef => ({ kind: 'generic', icon });

/**
 * Orden de prioridad, para el carrusel y dentro de cada categoría.
 * Lo que no figura en ninguna lista mantiene su orden de definición, entre PRIORITY y LAST.
 */
const PRIORITY = [
  'Python',
  'Django',
  'Django REST Framework',
  'FastAPI',
  'PostgreSQL',
  'pgvector',
  'OpenAI API',
  'RAG',
  'LangChain',
  'LangGraph',
  'AWS',
  'Docker',
  'Redis',
];
/** Siempre al final (sin borrarlas). Magento va después de Symfony en Backend; no está en el carrusel. */
const LAST = ['PHP', 'Symfony', 'Magento', 'SOAP', 'GraphQL'];

function rank(name: string, definitionIndex: number): number {
  const p = PRIORITY.indexOf(name);
  if (p !== -1) return p;
  const l = LAST.indexOf(name);
  if (l !== -1) return 10_000 + l;
  return 1_000 + definitionIndex;
}

function byPriority<T extends { name: string }>(items: T[]): T[] {
  return items
    .map((item, i) => ({ item, r: rank(item.name, i) }))
    .sort((a, b) => a.r - b.r)
    .map(({ item }) => item);
}

const categories: TechCategory[] = [
  {
    id: 'backend',
    items: [
      { name: 'Python', icon: brand(siPython) },
      { name: 'Django', icon: brand(siDjango) },
      { name: 'Django REST Framework', icon: brand(siDjango) },
      { name: 'FastAPI', icon: brand(siFastapi) },
      { name: 'SQLAlchemy', icon: brand(siSqlalchemy) },
      { name: 'PHP', icon: brand(siPhp) },
      { name: 'Symfony', icon: brand(siSymfony) },
      // Sin ícono en Simple Icons: genérico de Lucide (e-commerce).
      { name: 'Magento', icon: generic(ShoppingCart), carousel: false },
    ],
  },
  {
    id: 'frontend',
    items: [
      { name: 'React', icon: brand(siReact) },
      { name: 'JavaScript', icon: brand(siJavascript) },
      { name: 'TypeScript', icon: brand(siTypescript) },
      { name: 'Astro', icon: brand(siAstro) },
    ],
  },
  {
    id: 'ia',
    items: [
      { name: 'OpenAI API', icon: generic(Sparkles) },
      { name: 'LLMs', icon: generic(Brain) },
      { name: 'AI Agents', icon: generic(Bot) },
      { name: 'RAG', icon: generic(Search) },
      { name: 'Embeddings', icon: generic(Layers) },
      { name: 'pgvector', icon: brand(siPostgresql) },
      { name: 'Claude Code', icon: brand(siClaude) },
      { name: 'LangChain', icon: brand(siLangchain) },
      { name: 'LangGraph', icon: brand(siLanggraph) },
      { name: 'Structured Outputs', icon: generic(FileJson) },
      { name: 'Human-in-the-loop', icon: generic(UserCheck) },
      // Sin ícono en Simple Icons: genérico de Lucide.
      { name: 'Whisper', icon: generic(AudioLines) },
    ],
  },
  {
    id: 'datos',
    items: [
      { name: 'PostgreSQL', icon: brand(siPostgresql) },
      { name: 'MySQL', icon: brand(siMysql) },
      { name: 'MongoDB', icon: brand(siMongodb) },
      { name: 'DynamoDB', icon: generic(Database) },
      { name: 'Redis', icon: brand(siRedis) },
    ],
  },
  {
    id: 'cloud',
    items: [
      { name: 'AWS', icon: generic(Cloud) },
      { name: 'Lambda', icon: generic(Zap) },
      { name: 'API Gateway', icon: generic(Network) },
      { name: 'SQS', icon: generic(ListOrdered) },
      { name: 'Docker', icon: brand(siDocker) },
      { name: 'Serverless', icon: brand(siServerless) },
      { name: 'Cloudflare Workers', icon: brand(siCloudflareworkers) },
    ],
  },
  {
    id: 'otras',
    items: [
      { name: 'REST APIs', icon: generic(Braces) },
      { name: 'GraphQL', icon: brand(siGraphql) },
      { name: 'SOAP', icon: generic(FileCode) },
      { name: 'Webhooks', icon: generic(Webhook) },
      { name: 'Git', icon: brand(siGit) },
      { name: 'GitHub Actions', icon: brand(siGithubactions) },
      // Sin ícono en Simple Icons: genérico de Lucide.
      { name: 'Playwright', icon: generic(FlaskConical) },
      // Sin ícono de marca: genéricos de Lucide.
      { name: 'ERP (Odoo, Sperta)', icon: generic(Boxes), carousel: false },
      { name: 'Facturación electrónica AFIP/ARCA', icon: generic(ReceiptText), carousel: false },
    ],
  },
];

/** Categorías con sus tecnologías ordenadas por prioridad (grilla de la sección Stack). */
export const stack: TechCategory[] = categories.map((c) => ({ ...c, items: byPriority(c.items) }));

/** Tecnologías del carrusel, ordenadas por prioridad. Excluye las marcadas con carousel: false. */
export const allTech: (Tech & { category: CategoryId })[] = byPriority(
  categories.flatMap((c) => c.items.filter((t) => t.carousel !== false).map((t) => ({ ...t, category: c.id }))),
);
