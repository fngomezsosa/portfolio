import { test, expect, type Page } from '@playwright/test';
import { SITE } from '../site.config.mjs';

/** Texto visible de la página (sin scripts ni estilos). */
const visibleText = (page: Page) => page.locator('body').innerText();

test.describe('Idioma: español en / e inglés en /en/', () => {
  test('/ en español: lang, título, descripción y CV en español', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page).toHaveTitle('Federico Gómez · Desarrollador Backend Python | IA y agentes');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Desarrollador backend con más de 11 años de experiencia. Python, IA aplicada, LangChain y LangGraph, y arquitecturas SaaS. Disponibilidad inmediata.',
    );
    await expect(page.locator('#inicio').getByRole('link', { name: 'Descargar CV' })).toHaveAttribute(
      'href',
      '/CV_Federico_Gomez_IA_ES.pdf',
    );
  });

  test('/en/ en inglés: lang, título, descripción, textos y CV en inglés', async ({ page, request }) => {
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle('Federico Gómez · Backend Developer (Python) | AI & Agents');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Backend developer with 11+ years of experience. Python, applied AI, LangChain and LangGraph, and SaaS architectures. Available immediately.',
    );
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    await expect(page.getByRole('heading', { level: 2, name: 'About me' })).toBeAttached();
    await expect(page.getByRole('heading', { level: 2, name: 'How TuPropIA works' })).toBeAttached();
    await expect(page.locator('#contacto')).toContainText('English: technical reading and writing');
    await expect(page.locator('#inicio')).toContainText('Available immediately · Open to full-time employment');
    await expect(page.locator('#contacto')).toContainText('Available immediately · Open to full-time employment');
    await expect(page.locator('#gp-tech article').nth(2)).toContainText('Designed for shops such as a bakery and a pet store');
    await expect(page.locator('#gp-tech article').nth(2)).toContainText('A GP Tech product');
    await expect(page.locator('#gp-tech article').nth(2)).toContainText('Launching soon');
    const cv = page.locator('#inicio').getByRole('link', { name: 'Download CV' });
    await expect(cv).toHaveAttribute('href', '/CV_Federico_Gomez_IA_EN.pdf');
    await expect(cv).toHaveAttribute('download', '');
    expect((await request.get('/CV_Federico_Gomez_IA_EN.pdf')).status()).toBe(200);
  });

  test('el link anterior del CV sigue funcionando y es idéntico al CV en español', async ({ request }) => {
    const [previous, current] = await Promise.all([
      request.get('/Federico_Gomez_CV.pdf'),
      request.get('/CV_Federico_Gomez_IA_ES.pdf'),
    ]);
    expect(previous.status()).toBe(200);
    expect(previous.headers()['content-type']).toContain('application/pdf');
    expect((await previous.body()).equals(await current.body())).toBe(true);
  });

  test('Vitrina: cifras, evaluaciones y alcance de CI en los dos idiomas', async ({ page }) => {
    const expected = {
      '/': {
        job: ['14 módulos', '224 operaciones de API', 'más de 500 tests en el backend', 'Desarrollamos con mi socio'],
        evals: ['30 de 35 al inicio y 103 de 105 en tres corridas', 'US$ 0,007', 'Son pruebas propias'],
        ci: 'Integración continua en el backend de TuPropIA.',
      },
      '/en/': {
        job: ['14 modules', '224 API operations', 'more than 500 backend tests', 'Built with my partner'],
        evals: ['30 of 35 at first and 103 of 105 across three runs', 'US$ 0.007', 'These are my own tests'],
        ci: 'Continuous integration for the TuPropIA backend.',
      },
    };
    for (const [path, t] of Object.entries(expected)) {
      await page.goto(path);
      for (const text of t.job) await expect(page.locator('#experiencia ol > li').first()).toContainText(text);
      for (const text of t.evals) await expect(page.locator('#ia-vitrina')).toContainText(text);
      await expect(page.locator('#calidad')).toContainText(t.ci);
      const all = (await visibleText(page)).toLowerCase();
      for (const old of ['patitas', 'cinnadreams', '206 ', '459', 'desde 2020', 'since 2020', 'from 2020', 'usado por', 'used by', 'clientes']) {
        expect(all, `${path}: "${old}"`).not.toContain(old);
      }
    }
  });

  test('ningún texto en inglés declara fluidez', async ({ page }) => {
    await page.goto('/en/');
    expect((await visibleText(page)).toLowerCase()).not.toMatch(/fluent|fluency|bilingual|native english/);
  });

  test('hreflang entre las dos versiones', async ({ page }) => {
    for (const path of ['/', '/en/']) {
      await page.goto(path);
      await expect(page.locator('link[hreflang="es"]')).toHaveAttribute('href', `${SITE}/`);
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', `${SITE}/en/`);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', `${SITE}/`);
    }
  });

  test('sin palabras excluidas en ningún idioma', async ({ page }) => {
    for (const path of ['/', '/en/']) {
      await page.goto(path);
      const text = (await visibleText(page)).toLowerCase();
      for (const banned of ['co-fundador', 'cofundador', 'co-founder', 'en producción', 'in production', 'langsmith', 'langfuse', 'litellm', 'mcp', 'gp-tech']) {
        expect(text, `${path}: "${banned}"`).not.toContain(banned);
      }
      // TuPropIA / TuAgencIA: sin "agentes" ni "tool calling", y sin Mercado Libre en TuAgencIA.
      for (const i of [0, 1]) {
        const card = (await page.locator('#gp-tech article').nth(i).innerText()).toLowerCase();
        for (const banned of ['agente', 'agent', 'tool calling']) expect(card, `${path} tarjeta ${i}`).not.toContain(banned);
      }
      expect((await page.locator('#gp-tech article').nth(1).innerText()).toLowerCase()).not.toContain('mercado libre');
    }
  });

  test('sin GitHub ni placeholders (TODO, video demo) en ningún idioma', async ({ page }) => {
    for (const path of ['/', '/en/']) {
      await page.goto(path);
      await expect(page.locator('a[href*="github"], [data-placeholder]')).toHaveCount(0);
      const html = await page.content();
      expect(html).not.toContain('TODO');
      expect(html.toLowerCase()).not.toMatch(/video demo|demo video/);
      // JSON-LD sin GitHub.
      const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
      expect(JSON.stringify(data.sameAs)).not.toContain('github');
    }
  });
});

test.describe('Selector de idioma', () => {
  test('ES | EN visible en la barra, con el idioma actual marcado', async ({ page }) => {
    await page.goto('/');
    const switcher = page.getByRole('navigation', { name: 'Idioma' });
    await expect(switcher).toBeVisible();
    await expect(switcher.getByRole('link', { name: /ES/ })).toHaveAttribute('aria-current', 'true');
    await expect(switcher.getByRole('link', { name: /EN/ })).toHaveAttribute('href', '/en/');
  });

  test('cambiar a EN y volver a ES guarda la preferencia', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Idioma' }).getByRole('link', { name: /EN/ }).click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('en');

    // Con la preferencia guardada, entrar por / lleva a /en/.
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);

    await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: /ES/ }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('es');
  });

  test('al cambiar de idioma se conserva la sección (#ancla)', async ({ page }) => {
    await page.goto('/#experiencia');
    await page.getByRole('navigation', { name: 'Idioma' }).getByRole('link', { name: /EN/ }).click();
    await expect(page).toHaveURL(/\/en\/#experiencia$/);
  });

  test('funciona aunque localStorage tire error', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new Error('bloqueado');
        },
      });
    });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Idioma' }).getByRole('link', { name: /EN/ }).click();
    await expect(page).toHaveURL(/\/en\/$/);
    expect(errors).toEqual([]);
  });
});

test.describe('Primera visita: idioma del navegador', () => {
  test.describe('navegador en inglés', () => {
    test.use({ locale: 'en-US' });

    test('entrar por / lleva a /en/ y guarda la preferencia', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/en\/$/);
      expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('en');
    });

    test('solo en la primera visita: si eligió español, se respeta', async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem('lang', 'es'));
      await page.goto('/');
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    });
  });

  test.describe('navegador en español', () => {
    test.use({ locale: 'es-AR' });

    test('entrar por / se queda en español', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/$/);
      expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('es');
    });

    test('un link directo a /en/ se respeta (no redirige)', async ({ page }) => {
      await page.goto('/en/');
      await expect(page).toHaveURL(/\/en\/$/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    });
  });

  test.describe('buscadores', () => {
    test.use({ locale: 'en-US', userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' });

    test('no se redirigen: indexan / en español', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    });
  });
});
