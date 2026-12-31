import { test, expect, type Page } from '@playwright/test'
import { CASOS, CASOS_PORTADA } from '../src/content/casos'
import { AGENTE_DESDE, AGENTE_MES_DESDE, AUTOMATIZACION_DESDE, FAQS, PLANES, SERVICIOS, SISTEMAS, SISTEMA_DESDE } from '../src/content/home'

// Home de conversión: lo que se ve en el HTML prerenderizado, el brief con mini preview y sus eventos.

async function openHome(page: Page) {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort())
  await page.goto('/')
  await page.waitForLoadState('networkidle')
}

async function events(page: Page, name: string) {
  return page.evaluate(
    (n) =>
      (window.dataLayer ?? [])
        .filter((e: ArrayLike<unknown>) => e?.[0] === 'event' && e[1] === n)
        .map((e: ArrayLike<unknown>) => e[2] as Record<string, unknown>),
    name,
  )
}

/** Sustituye window.open para no abrir WhatsApp y guarda las URLs. */
async function stubOpen(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { opened: string[] }
    w.opened = []
    window.open = (url) => { w.opened.push(String(url)); return null }
  })
}

test('HTML: un H1 claro, los 4 servicios con precio, planes, 4 clientes y FAQ con respuesta', async ({ request }) => {
  const html = await (await request.get('/')).text()
  const body = html.slice(html.indexOf('<div id="root">'))
  expect(body.match(/<h1/g)).toHaveLength(1)
  expect(body).toMatch(/<h1[^>]*>Páginas web, sistemas/)
  expect(body).toContain('agentes de IA')
  expect(body).toContain('$6,500 MXN')
  expect(body).not.toContain('opacity:0')
  const order = ['inicio', 'servicios', 'precios', 'portafolio', 'agente-ia', 'faq', 'mini-preview', 'contacto'].map((id) => body.indexOf(`id="${id}"`))
  expect(order.every((n) => n > 0)).toBe(true)
  expect(order).toEqual([...order].sort((a, b) => a - b))
  expect([...body.matchAll(/href="\/portafolio\/([a-z0-9-]+)"/g)].map((m) => m[1])).toEqual(CASOS_PORTADA)
  for (const s of SERVICIOS) expect(body).toContain(`href="${s.href}"`)
  for (const f of FAQS) expect(body).toContain(f.a)
  const precios = await (await request.get('/precios')).text()
  for (const p of PLANES) expect(precios).toContain(p.excludes)
})

test('HTML: sin clientes, testimonios ni métricas sin confirmar', async ({ request }) => {
  for (const path of ['/', '/precios', '/sistemas', '/proceso']) {
    const html = await (await request.get(path)).text()
    for (const fake of ['Spartan', 'Devilish', 'Nexus Dental', 'CasaFlex', 'La Que Cura', 'Cielito', 'Vitae', 'Alejandro Suárez', 'Regina Romero', '+340%', '95+', '5.0 en Google', '8 restaurantes', 'AMQ Group', '15,000', 'Coolify']) {
      expect(html, `${path}: ${fake}`).not.toContain(fake)
    }
  }
})

test('JSON-LD: FAQPage igual al FAQ visible, Service con precio e ItemList del portafolio', async ({ request }) => {
  const html = await (await request.get('/')).text()
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])['@graph'])
  const byType = (t: string) => graph.filter((g) => g['@type'] === t)
  for (const t of ['Organization', 'LocalBusiness', 'WebSite', 'FAQPage', 'ItemList']) expect(byType(t), t).toHaveLength(1)
  expect(byType('FAQPage')[0].mainEntity.map((q: { name: string }) => q.name)).toEqual(FAQS.map((f) => f.q))
  expect(byType('Service').map((s) => s.offers.priceSpecification.minPrice)).toEqual(SERVICIOS.map((s) => s.price))
  expect(byType('ItemList')[0].itemListElement).toHaveLength(CASOS.length)
})

test('un solo precio de entrada para sistemas y agente en todas las páginas', async ({ request }) => {
  expect(SISTEMA_DESDE).toBe(Math.min(...SISTEMAS.map((s) => s.price)))
  const mx = (n: number) => `$${n.toLocaleString('es-MX')}`
  for (const path of ['/', '/precios', '/sistemas', '/sistemas-pos']) {
    const html = await (await request.get(path)).text()
    expect(html, path).toContain(mx(SISTEMA_DESDE))
  }
  for (const path of ['/', '/precios', '/sistemas', '/agente-ia-whatsapp', '/blog/cuanto-cuesta-agente-ia-whatsapp']) {
    expect(await (await request.get(path)).text(), path).toContain(mx(AGENTE_DESDE))
  }
})

test('aviso de privacidad: responsable, ARCO y enlace junto a cada formulario', async ({ request }) => {
  const html = await (await request.get('/aviso-de-privacidad')).text()
  for (const t of ['Revolution505 Tech Solutions', 'derechos ARCO', '20 días hábiles', 'Google Analytics', 'pixel de Meta']) expect(html).toContain(t)
  for (const path of ['/', '/contacto']) {
    const main = (await (await request.get(path)).text()).split('<footer')[0]
    expect(main, path).toContain('href="/aviso-de-privacidad"')
  }
})

test('teclado: el primer Tab ofrece saltar al contenido', async ({ page }) => {
  await openHome(page)
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Saltar al contenido' })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main#contenido')).toBeFocused()
})

test('?equipo=1 marca el tráfico como interno y ?equipo=0 lo quita', async ({ page }) => {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort())
  const interno = () => page.evaluate(() => (window.dataLayer ?? []).some((e: ArrayLike<unknown>) => e?.[0] === 'config' && (e[2] as Record<string, unknown>)?.traffic_type === 'internal'))
  for (const [url, esperado] of [['/', false], ['/?equipo=1', true], ['/precios', true], ['/?equipo=0', false], ['/', false]] as const) {
    await page.goto(url)
    expect(await interno(), url).toBe(esperado)
  }
})

test('/sistemas: el catálogo se ve al llegar con el scroll', async ({ page }) => {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort())
  await page.goto('/sistemas')
  await page.waitForLoadState('networkidle')
  await page.locator('.sist-content').scrollIntoViewIfNeeded()
  await expect.poll(() => page.locator('.sist-content').evaluate((e) => getComputedStyle(e).opacity)).toBe('1')
})

test('llms.txt publicado, con los mismos precios que el sitio', async ({ request }) => {
  const res = await request.get('/llms.txt')
  expect(res.status()).toBe(200)
  expect(res.headers()['content-type']).toContain('text/plain')
  const text = await res.text()
  for (const p of PLANES) expect(text).toContain(`$${p.price.toLocaleString('es-MX')} MXN`)
  for (const n of [AGENTE_DESDE, AGENTE_MES_DESDE, AUTOMATIZACION_DESDE]) expect(text).toContain(`$${n.toLocaleString('es-MX')} MXN`)
  for (const c of CASOS) expect(text).toContain(`/portafolio/${c.slug}`)
})

test('primera pantalla: H1, precio, WhatsApp y proyectos visibles; sin scroll horizontal', async ({ page }) => {
  await openHome(page)
  for (const l of [
    page.locator('h1'),
    page.locator('#inicio').getByText('$6,500 MXN'),
    page.locator('#inicio a[href*="wa.me"]'),
    page.locator('#inicio a[href="/demos/asistente"]'),
  ]) await expect(l).toBeInViewport({ ratio: 0.3 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
})

test('al menos 6 CTAs de WhatsApp con cta_location, y un solo evento por clic', async ({ page }) => {
  await openHome(page)
  const ctas = page.locator('a[href*="wa.me"][data-cta]:visible')
  const names = new Set(await ctas.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.cta)))
  expect(names.size).toBeGreaterThanOrEqual(6)
  await page.evaluate(() => document.addEventListener('click', (e) => { if ((e.target as Element).closest('a[href*="wa.me"]')) e.preventDefault() }))
  await page.locator('#inicio a[href*="wa.me"]').click()
  const flotante = page.getByRole('link', { name: 'Contactar por WhatsApp' })
  await flotante.dispatchEvent('click', {}, { timeout: 6000 })
  expect((await events(page, 'whatsapp_click')).map((e) => e.cta_location)).toEqual(['hero', 'flotante'])
})

test('ancla de otra página: el FAQ queda debajo de la barra, no tapado', async ({ page }) => {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort())
  await page.goto('/precios')
  await page.waitForLoadState('networkidle')
  await page.locator('footer a[href="/#faq"]').click()
  await expect(page).toHaveURL(/\/#faq$/)
  await expect.poll(() => page.locator('#faq').evaluate((e) => Math.round(e.getBoundingClientRect().top)), { timeout: 5000 }).toBe(64)
})

test('mini preview: cambia con los datos y valida el contacto', async ({ page }) => {
  await openHome(page)
  const preview = page.getByTestId('mini-preview')
  await page.fill('#brief-negocio', 'Café Lucero')
  const form = page.locator('#mini-preview form')
  await form.getByRole('button', { name: 'Consultorio' }).click()
  await form.getByRole('button', { name: 'Tienda en línea' }).click()
  await form.getByRole('button', { name: 'Verde natural' }).click()
  await expect(preview).toHaveAttribute('aria-label', 'Vista previa conceptual de tienda en línea para Café Lucero, giro consultorio, estilo verde natural')
  await expect(preview).toContainText('Café Lucero')
  await expect(preview).toContainText('Producto 1')
  await expect(preview).toContainText('cafelucero.com.mx')

  await expect.poll(async () => (await events(page, 'preview_generated')).length).toBe(1)
  await form.getByRole('button', { name: 'Despacho' }).click()
  await page.waitForTimeout(1200)
  expect(await events(page, 'preview_generated')).toHaveLength(1)

  await page.fill('#brief-contacto', '12345')
  await page.getByRole('button', { name: 'Quiero esta propuesta' }).click()
  await expect(page.getByText('Escribe un WhatsApp de 10 dígitos o un correo válido.')).toBeVisible()
  await expect(page.locator('#brief-contacto')).toBeFocused()
})

test('brief: generate_lead solo al éxito, manda el resumen y abre WhatsApp', async ({ page }) => {
  await stubOpen(page)
  await openHome(page)
  let status = 502
  let payload: Record<string, string> = {}
  await page.route('**/api/lead.php', (r) => {
    payload = r.request().postDataJSON()
    return r.fulfill({ status, contentType: 'application/json', body: JSON.stringify(status === 200 ? { ok: true } : { ok: false, error: 'Falló el correo.' }) })
  })
  await page.fill('#brief-negocio', 'Café Lucero')
  await page.locator('#mini-preview').getByRole('button', { name: 'Restaurante' }).click()
  await page.fill('#brief-contacto', '442 000 0000')
  const submit = page.getByRole('button', { name: 'Quiero esta propuesta' })
  await submit.click()
  await expect(page.getByRole('alert')).toContainText('Falló el correo.')
  expect(await events(page, 'generate_lead')).toHaveLength(0)

  status = 200
  await submit.click()
  await expect(page.getByText('Recibimos tu idea')).toBeVisible()
  expect(payload).toMatchObject({ name: 'Café Lucero', phone: '442 000 0000', email: '' })
  expect(payload.need).toContain('Giro: Restaurante')
  expect(payload.need.length).toBeLessThanOrEqual(200)
  expect(await events(page, 'generate_lead')).toEqual([expect.objectContaining({ source: 'brief_home' })])
  const opened = await page.evaluate(() => (window as unknown as { opened: string[] }).opened)
  expect(decodeURIComponent(opened[0])).toContain('Negocio: Café Lucero')
})

test('brief: sin contacto abre WhatsApp directo y no manda lead', async ({ page }) => {
  await stubOpen(page)
  await openHome(page)
  let posts = 0
  await page.route('**/api/lead.php', (r) => { posts++; return r.abort() })
  await page.fill('#brief-negocio', 'Café Lucero')
  await page.getByRole('button', { name: 'Quiero esta propuesta' }).click()
  await expect.poll(() => page.evaluate(() => (window as unknown as { opened: string[] }).opened.length)).toBe(1)
  expect(posts).toBe(0)
  expect(await events(page, 'generate_lead')).toHaveLength(0)
  expect(await events(page, 'whatsapp_click')).toEqual([expect.objectContaining({ cta_location: 'mini_preview_directo' })])
})

test('lead.php: acepta teléfono o correo, pero no ninguno', async ({ request }) => {
  // El honeypot responde ok sin enviar correo; lo demás se prueba solo con datos inválidos.
  const post = (data: object) => request.post('/api/lead.php', { data })
  const none = await post({ name: 'Prueba', need: 'Página web' })
  expect(none.status()).toBe(422)
  expect((await none.json()).error).toContain('email o teléfono')
  const phoneOnly = await post({ phone: '4420000000', need: 'Página web' })
  expect((await phoneOnly.json()).error).toBe('Campos inválidos: nombre')
  const badEmail = await post({ name: 'Prueba', email: 'no-es-correo', phone: '4420000000', need: 'Página web' })
  expect((await badEmail.json()).error).toBe('Campos inválidos: email')
})
