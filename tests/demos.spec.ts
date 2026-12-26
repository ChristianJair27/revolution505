import { test, expect } from '@playwright/test'
import { SISTEMAS_DEMO } from '../src/content/demos'

// Demos interactivas estáticas (public/demos): cargan sin errores ni red externa y el flujo principal funciona.

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => { throw e })
  page.on('request', (r) => expect(r.url()).toMatch(/^(http:\/\/127\.0\.0\.1|data:)/))
})

for (const d of SISTEMAS_DEMO) {
  test(`demo ${d.slug}: noindex, un H1, enlace a WhatsApp y sin scroll horizontal`, async ({ page }) => {
    expect((await page.goto(d.url))?.status()).toBe(200)
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('.r5 a[href*="wa.me/524423723972"]')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
  })
}

test('tienda: el pedido suma y el texto del cliente no se interpreta como HTML', async ({ page }) => {
  await page.goto('/demos/tienda')
  await page.getByLabel('Agregar Taza Alba').click()
  await page.getByLabel('Agregar uno: Taza Alba').click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByLabel('Tu nombre').fill('<b>Eva</b>')
  await page.getByLabel('Colonia o código postal').fill('Centro')
  await page.getByRole('button', { name: 'Confirmar pedido' }).click()
  await expect(page.locator('.msg')).toContainText('<b>Eva</b>')
  await expect(page.locator('.msg')).toContainText('Total: $630 MXN')
})

test('punto de venta: de la mesa al corte', async ({ page }) => {
  await page.goto('/demos/punto-de-venta')
  await page.locator('.mesa').first().click()
  await page.getByRole('button', { name: /^Taco al pastor/ }).click()
  await expect(page.getByRole('button', { name: 'Cobrar' })).toBeDisabled()
  await page.getByRole('button', { name: 'Enviar a cocina' }).click()
  await page.getByRole('button', { name: 'Cobrar' }).click()
  await page.getByRole('button', { name: 'Cerrar cuenta' }).click()
  await expect(page.locator('.corte')).toContainText('$3,208')
})

test('agenda: la reserva aparece en la agenda del negocio', async ({ page }) => {
  await page.goto('/demos/agenda')
  await page.locator('.hrs button:enabled').first().click()
  await page.getByLabel('Tu nombre').fill('Eva')
  await page.getByRole('button', { name: 'Reservar' }).click()
  await expect(page.locator('.ev.new')).toContainText('Eva')
})

test('crm: llega un prospecto y avanza de etapa', async ({ page }) => {
  await page.goto('/demos/crm')
  await page.getByRole('button', { name: 'Simular prospecto' }).click()
  await page.getByRole('button', { name: 'Mover a Mónica Ibarra a Contactado' }).click()
  await expect(page.getByRole('region', { name: 'Contactado' })).toContainText('Mónica Ibarra')
})

test('asistente: toma los datos y avisa al equipo', async ({ page }) => {
  await page.goto('/demos/asistente')
  for (const t of ['Quiero reservar', 'Eva', '4', 'sábado a las 14:00']) {
    await page.getByLabel('Escribe un mensaje').fill(t)
    await page.getByRole('button', { name: 'Enviar' }).click()
  }
  await expect(page.locator('#al')).toContainText('Eva quiere reservar mesa')
})

test('medición: en el sitio publicado, la demo registra el clic a WhatsApp y no lo que se escribe', async ({ page, baseURL }) => {
  await page.unrouteAll()
  page.removeAllListeners('request')
  await page.route(/^https:\/\//, async (r) => {
    const url = new URL(r.request().url())
    if (url.hostname !== 'revolution505.com') return r.fulfill({ status: 200, contentType: 'text/javascript', body: '' })
    return r.fulfill({ response: await page.request.get(baseURL + url.pathname) })
  })
  await page.goto('https://revolution505.com/demos/asistente')
  await page.getByLabel('Escribe un mensaje').fill('dato privado')
  await page.getByRole('button', { name: 'Enviar' }).click()
  await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()))
  await page.locator('.r5 a[href*="wa.me"]').click()
  const layer = JSON.stringify(await page.evaluate(() => (window.dataLayer ?? []).map((a: ArrayLike<unknown>) => Array.from(a))))
  expect(layer).toContain('"cta_location":"demo_asistente"')
  expect(layer).not.toContain('dato privado')
})
