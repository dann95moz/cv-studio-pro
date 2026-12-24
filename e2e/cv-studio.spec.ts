import { expect, test } from '@playwright/test';

test.describe('CV Studio Pro E2E', () => {
  test('renders in Standards Mode (DOCTYPE) with zero page/console errors and loads demo CV', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.addInitScript(() => {
      localStorage.setItem('i18nextLng', 'en');
    });

    await page.goto('/');

    const docCheck = await page.evaluate(() => ({
      compatMode: document.compatMode,
      hasDoctype: document.doctype !== null,
      lang: document.documentElement.lang,
    }));
    expect(docCheck.compatMode).toBe('CSS1Compat');
    expect(docCheck.hasDoctype).toBe(true);
    expect(docCheck.lang).toBe('en');

    // Click Try with Sample Data CTA to load demo CV directly into preview
    const demoBtn = page.getByRole('button', { name: /Try with Sample Data|Sample Data/i }).first();
    await expect(demoBtn).toBeVisible({ timeout: 10_000 });
    await demoBtn.click();

    await expect(page.locator('.preview-top-toolbar')).toBeVisible({ timeout: 10_000 });
    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('desktop 1280x800: Save and Download/Export buttons stay pinned within viewport', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.addInitScript(() => {
      localStorage.setItem('i18nextLng', 'en');
    });

    await page.goto('/');
    await page.getByRole('button', { name: /Try with Sample Data|Sample Data/i }).first().click();
    await expect(page.locator('.preview-top-toolbar')).toBeVisible({ timeout: 10_000 });

    const downloadBtn = page.getByRole('button', { name: /Download|Export/i }).first();
    await expect(downloadBtn).toBeVisible();
    const box = await downloadBtn.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.x + box.width).toBeLessThanOrEqual(1280);
    }
  });

  test('keyboard A11y: semantic nav rail, template/color buttons, and focus restored on closing Design panel', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.addInitScript(() => {
      localStorage.setItem('i18nextLng', 'en');
    });

    await page.goto('/');
    await page.getByRole('button', { name: /Try with Sample Data|Sample Data/i }).first().click();
    await expect(page.locator('.preview-side-rail')).toBeVisible({ timeout: 10_000 });

    // All 4 rail controls must be semantic native <button> elements
    const railButtons = page.locator('[data-rail-panel]');
    await expect(railButtons).toHaveCount(4);
    const railTags = await railButtons.evaluateAll((els) => els.map((el) => el.tagName));
    expect(railTags).toEqual(['BUTTON', 'BUTTON', 'BUTTON', 'BUTTON']);

    // Open Design panel via keyboard
    const designRailBtn = page.locator('[data-rail-panel="design"]');
    await designRailBtn.focus();
    await page.keyboard.press('Enter');

    const closeBtn = page.locator('.preview-side-panel').getByRole('button', { name: /Close|Cerrar|Fermer/i }).first();
    await expect(closeBtn).toBeVisible({ timeout: 10_000 });

    // Close Design panel via keyboard and assert focus restores to rail trigger (not BODY)
    await closeBtn.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.preview-side-panel')).toBeHidden();
    await expect(designRailBtn).toBeFocused();
  });

  test('i18n syncs <html lang> dynamically and persists demo workspace across reload', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      if (!localStorage.getItem('i18nextLng')) {
        localStorage.setItem('i18nextLng', 'en');
      }
    });

    await page.goto('/');
    await page.getByRole('button', { name: /Try with Sample Data|Sample Data/i }).first().click();
    await expect(page.locator('.preview-top-toolbar')).toBeVisible({ timeout: 10_000 });

    // Open global language selector and switch to French
    const langBtn = page.getByRole('button', { name: /Select language|Language/i }).first();
    await langBtn.click();
    await page.getByRole('menuitem', { name: /Français/i }).click();

    await expect.poll(() => page.evaluate(() => document.documentElement.lang)).toBe('fr');

    // Reload and verify language + workspace persist cleanly
    await page.reload();
    await expect.poll(() => page.evaluate(() => document.documentElement.lang)).toBe('fr');
    await expect(page.locator('.preview-top-toolbar')).toBeVisible({ timeout: 10_000 });
  });

  test('mobile portrait (390x844) & landscape (844x390): zero horizontal overflow and sticky mobile sheet close button', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      localStorage.setItem('i18nextLng', 'en');
    });

    for (const vp of [
      { width: 390, height: 844 },
      { width: 844, height: 390 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto('/');

      const overflowX = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflowX).toBe(false);
    }

    // In 844x390 landscape, load demo and open mobile tools sheet -> export view -> close button remains visible in viewport
    await page.getByRole('button', { name: /Try with Sample Data|Sample Data/i }).first().click();
    const fab = page.locator('.MuiFab-root').first();
    await expect(fab).toBeVisible({ timeout: 10_000 });
    await fab.click();

    const exportBtn = page.getByRole('button', { name: /Download|Export/i }).last();
    await exportBtn.scrollIntoViewIfNeeded();
    await exportBtn.click();

    const sheetCloseBtn = page.locator('.MuiDrawer-paper').getByRole('button', { name: /Close|Cerrar|Fermer/i }).first();
    await expect(sheetCloseBtn).toBeVisible();
    const closeBox = await sheetCloseBtn.boundingBox();
    expect(closeBox).not.toBeNull();
    if (closeBox) {
      expect(closeBox.y).toBeGreaterThanOrEqual(0);
      expect(closeBox.y + closeBox.height).toBeLessThanOrEqual(390);
    }
  });
});
