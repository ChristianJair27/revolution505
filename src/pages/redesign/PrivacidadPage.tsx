import { usePageMeta } from '../../hooks/usePageMeta'
import { CONTACT_EMAIL, CONTACT_MAILTO, WA_PHONE_DISPLAY } from '../../constants/whatsapp'

// Contenido mínimo según el art. 15 de la LFPDPPP (DOF 20-mar-2025). Solo describe lo que el sitio hace hoy:
// si cambia un formulario, una etiqueta de medición o un proveedor, hay que actualizarlo aquí.
// PENDIENTE-CHRISTIAN: nombre legal y domicilio completo del responsable (fracción I), y revisión de un abogado.
const ACTUALIZADO = '30 de diciembre de 2026'

const SECCIONES: { h2: string; p?: string[]; li?: string[] }[] = [
  {
    h2: 'Quién es responsable de tus datos',
    p: [`Revolution505 Tech Solutions, con base en Querétaro, Querétaro, México. Para cualquier tema de privacidad escribe a ${CONTACT_EMAIL} o al ${WA_PHONE_DISPLAY}.`],
  },
  {
    h2: 'Qué datos recibimos',
    li: [
      'Los que escribes en nuestros formularios: nombre, WhatsApp o teléfono, correo, nombre de tu negocio y qué necesitas.',
      'Los que nos compartes cuando nos escribes por WhatsApp, correo o teléfono.',
      'Datos técnicos de tu visita: dirección IP, tipo de dispositivo y navegador, páginas que ves y botones que usas.',
    ],
  },
  {
    h2: 'Datos sensibles',
    p: ['No pedimos datos sensibles, como información de salud, ni datos bancarios en este sitio. Por favor no los incluyas en tus mensajes.'],
  },
  {
    h2: 'Para qué los usamos',
    p: ['Finalidades necesarias para atenderte:'],
    li: ['Responder tu mensaje y preparar tu propuesta o auditoría.', 'Dar seguimiento a tu proyecto si decides contratarnos.', 'Proteger el sitio contra spam y abuso.'],
  },
  {
    h2: 'Finalidades adicionales',
    p: ['No son necesarias para atenderte y puedes oponerte a ellas:'],
    li: ['Medir cómo se usa el sitio para mejorarlo.', 'Medir y mostrar anuncios de Revolution505 en Google, Facebook e Instagram.'],
  },
  {
    h2: 'Cookies y herramientas de terceros',
    p: [
      'El sitio usa Google Analytics, Google Ads y el pixel de Meta. Estas herramientas guardan cookies y reciben los datos técnicos de tu visita. El texto que escribes en los formularios no se lo enviamos a ellas.',
      'Puedes bloquear o borrar las cookies desde la configuración de tu navegador; el sitio y los formularios siguen funcionando. Al abrir WhatsApp aplican además las políticas de privacidad de Meta.',
    ],
  },
  {
    h2: 'Con quién se comparten',
    p: ['No vendemos tus datos. Los procesan los proveedores que hacen funcionar el sitio y la comunicación contigo: hospedaje y correo (Hostinger), medición y anuncios (Google y Meta) y mensajería (WhatsApp). Fuera de eso, solo los compartiríamos si una autoridad competente lo exige conforme a la ley.'],
  },
  {
    h2: 'Cómo limitar el uso o ejercer tus derechos',
    p: [
      `Puedes pedir acceso, corrección o eliminación de tus datos, oponerte a su uso (derechos ARCO) o retirar tu consentimiento. Escribe a ${CONTACT_EMAIL} con el asunto "Datos personales" e incluye tu nombre, un medio para contestarte, qué solicitas y los datos a los que te refieres. Podemos pedirte algo que confirme tu identidad.`,
      'Te respondemos en un máximo de 20 días hábiles y, si procede, lo hacemos efectivo dentro de los 15 días hábiles siguientes. Si no quedas conforme, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno.',
    ],
  },
  {
    h2: 'Cambios a este aviso',
    p: ['Si cambia, publicaremos la nueva versión en esta misma página con su fecha de actualización.'],
  },
]

export default function PrivacidadPage() {
  usePageMeta('/aviso-de-privacidad')
  return (
    <article className="mx-auto max-w-3xl px-4 pt-28 pb-16 md:pt-36 md:pb-24">
      <h1 className="font-display text-[2.1rem] leading-[1.08] text-text-primary md:text-5xl">Aviso de privacidad</h1>
      <p className="mt-3 text-sm text-muted">Última actualización: {ACTUALIZADO}</p>
      {SECCIONES.map((s) => (
        <section key={s.h2} className="mt-8">
          <h2 className="font-display text-xl text-text-primary md:text-2xl">{s.h2}</h2>
          {s.p?.map((t) => <p key={t} className="mt-3 text-base leading-relaxed text-slate-700">{t}</p>)}
          {s.li && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 marker:text-accent">
              {s.li.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
        </section>
      ))}
      <a href={CONTACT_MAILTO} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-blue-700">Escribir sobre mis datos</a>
    </article>
  )
}
