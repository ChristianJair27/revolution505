// Utilidades compartidas por las demos interactivas. Nada se envía ni se guarda: todo vive en la página.
const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

/** Crea un elemento. Los textos siempre entran como texto, nunca como HTML. */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v)
    else if (k === 'class') node.className = v
    else if (k === 'style') node.style.cssText = v
    else if (k === 'svg') node.innerHTML = v // solo SVG propio, nunca texto del usuario
    else node.setAttribute(k, v === true ? '' : v)
  }
  node.append(...children.flat().filter((c) => c != null && c !== false))
  return node
}

const mxn = (n) => '$' + Math.round(n).toLocaleString('es-MX')

/** Vuelve a pintar un contenedor sin perder el foco del teclado (usa data-k como identidad). */
function render(root, ...children) {
  const key = root.contains(document.activeElement) ? document.activeElement.dataset.k : null
  root.replaceChildren(...children.flat().filter(Boolean))
  if (key) root.querySelector(`[data-k="${CSS.escape(key)}"]`)?.focus({ preventScroll: true })
}

/** Aviso para lectores de pantalla. */
function announce(text) {
  let live = $('#live')
  if (!live) document.body.append((live = el('div', { id: 'live', class: 'sr', 'aria-live': 'polite' })))
  live.textContent = text
}
