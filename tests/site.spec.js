import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { trails } from '../src/trails.js';

const key = 'algebralab';
const option = (page, index, choice) => page.locator(`#q-${index} button`).nth(choice);
const trailButton = (page, index) => page.locator('nav button').nth(index);

async function visit(page) {
  await page.goto('./');
  await expect(page.locator('nav button')).toHaveCount(8);
  await page.evaluate(() => document.fonts.ready);
}

async function audit(page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(v => [v.id, v.nodes[0].target, v.nodes[0].failureSummary])).toEqual([]);
}

test('theory and math render on every trail without third-party requests', async ({ page }) => {
  const errors = [];
  const origins = new Set();
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => origins.add(new URL(request.url()).origin));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  await visit(page);
  let count = 0;
  for (const [index, trail] of trails.entries()) {
    await trailButton(page, index).click();
    await expect(page.locator('h1')).toHaveText(trail.title);
    await expect(page.locator('#math-notice')).toBeEmpty();
    await expect(page.locator('.katex-error')).toHaveCount(0);
    const expressions = trail.teoria.match(/\\[[(]/g).length;
    await expect(page.locator('.katex math')).toHaveCount(expressions);
    count += expressions;
  }
  console.log(`Rendered ${count} formulas`);
  expect(errors).toEqual([]);
  expect([...origins]).toEqual([new URL(page.url()).origin]);
});

test('a mistake, explanation and incomplete score survive reload', async ({ page }) => {
  await visit(page);
  await trailButton(page, 1).click();
  await page.locator('#pratica').click();
  await option(page, 0, 0).click();
  await page.reload();
  await expect(page.locator('h1')).toHaveText(trails[1].title);
  await expect(page.locator('#pratica')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.wrong.selected')).toHaveText(/x = 2/);
  await expect(page.locator('.feedback').first()).toContainText(trails[1].quiz[0].exp);
  await expect(option(page, 0, 1)).toBeDisabled();
  for (let i = 1; i < 4; i++) await option(page, i, trails[1].quiz[i].ans).click();
  await expect(page.locator('#result')).toContainText('3/4');
  await expect(page.locator('#percentage')).toHaveText('0%');
  await page.locator('#retry').click();
  await expect(option(page, 0, 0)).toBeFocused();
  await page.reload();
  await expect(page.locator('#answered')).toHaveText('0 de 4 respondidas');
});

test('complete all eight trails, reload, retry one and keep the other seven', async ({ page }) => {
  await visit(page);
  for (const [index, trail] of trails.entries()) {
    await trailButton(page, index).click();
    await page.getByRole('button', { name: /Ir para a prática/ }).click();
    for (const [i, q] of trail.quiz.entries()) await option(page, i, q.ans).click();
    await expect(page.locator('#result')).toContainText('4/4');
    await expect(page.locator('progress')).toHaveAttribute('value', String(index + 1));
  }
  await page.reload();
  await expect(page.locator('#percentage')).toHaveText('100%');
  await page.locator('#retry').click();
  await page.reload();
  await expect(page.locator('progress')).toHaveAttribute('value', '7');
});

test('corrupted storage recovers and the next save is valid', async ({ page }) => {
  await visit(page);
  await page.evaluate(k => localStorage.setItem(k, '{'), key);
  await page.reload();
  await expect(page.locator('#notice')).toContainText('inválidos');
  await page.locator('#pratica').click();
  await option(page, 0, 0).click();
  await page.reload();
  await expect(page.locator('#notice')).toBeEmpty();
  await expect(page.locator('.wrong.selected')).toHaveCount(1);
});

test('legacy data, invalid indices and future schemas are handled safely', async ({ page }) => {
  await visit(page);
  await page.evaluate(k => localStorage.setItem(k, JSON.stringify({
    answers: { 1: { 0: true, 1: false, 95: true } }, completed: { 1: true },
  })), key);
  await page.reload();
  await page.locator('#pratica').click();
  await expect(page.locator('.selected')).toHaveText(/−3/);
  await expect(option(page, 1, 0)).toBeEnabled();
  await expect(page.locator('#percentage')).toHaveText('0%');
  await page.evaluate(k => localStorage.setItem(k, '{"version":99}'), key);
  await page.reload();
  await page.locator('#pratica').click();
  await option(page, 0, 1).click();
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe('{"version":99}');
});

for (const method of ['getItem', 'setItem']) {
  test(`${method} failure keeps the session usable`, async ({ page }) => {
    await page.addInitScript(name => {
      Storage.prototype[name] = () => { throw new DOMException('Storage unavailable'); };
    }, method);
    await visit(page);
    await page.locator('#pratica').click();
    await option(page, 0, 0).click();
    await expect(page.locator('#notice')).toContainText('não será salvo');
    await expect(page.locator('.wrong.selected')).toHaveCount(1);
  });
}

test('keyboard navigation, focus and accessible feedback', async ({ page }) => {
  await visit(page);
  const press = key => page.keyboard.press(key);
  await press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await press('Tab');
  await expect(trailButton(page, 0)).toBeFocused();
  await press('Tab');
  await press('Enter');
  await expect(page.locator('h1')).toBeFocused();
  await press('Tab');
  await press('Tab');
  await press('Space');
  await press('Tab');
  await press('Enter');
  await expect(page.locator('.feedback').first()).toBeFocused();
  await press('Tab');
  await expect(option(page, 1, 0)).toBeFocused();
  await press('Shift+Tab');
  await expect(page.locator('#pratica')).toBeFocused();
  await audit(page);
});

test('mobile menu supports Escape, returns focus and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await visit(page);
  await expect(page.locator('aside')).toBeHidden();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#close')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(trailButton(page, 7)).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu')).toBeFocused();
  await page.locator('#menu').click();
  await audit(page);
  await trailButton(page, 5).click();
  await expect(page.locator('h1')).toHaveText(trails[5].title);
  await expect(page.locator('aside')).toBeHidden();
});

test('lessons fit narrow and wide screens, including 200% CSS zoom', async ({ page }) => {
  test.setTimeout(120000);
  await visit(page);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 820 });
    for (const i of trails.keys()) {
      if (width <= 800) await page.locator('#menu').click();
      await trailButton(page, i).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.locator('#pratica').click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
  await page.evaluate(() => { document.body.style.zoom = 2; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('automated accessibility scan of theory and completed practice', async ({ page }) => {
  await visit(page);
  await audit(page);
  await page.locator('#pratica').click();
  for (const [i, q] of trails[0].quiz.entries()) await option(page, i, q.ans).click();
  await audit(page);
});

test('math library failure leaves readable content and practice available', async ({ page }) => {
  await page.route('**/vendor/katex.min.js', route => route.abort());
  await visit(page);
  await expect(page.locator('#math-notice')).toContainText('texto simples');
  await expect(page.locator('.fbox').first()).toContainText('ax + b');
  await page.locator('#pratica').click();
  await expect(page.locator('.choices')).toHaveCount(4);
});
