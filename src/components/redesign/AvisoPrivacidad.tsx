import { Link } from 'react-router-dom'

/** Enlace que va junto a cada formulario que pide datos personales. Se abre aparte para no perder lo escrito. */
export default function AvisoPrivacidad({ children }: { children: string }) {
  return (
    <>
      {children}{' '}
      <Link to="/aviso-de-privacidad" target="_blank" className="font-medium text-blue-700 underline underline-offset-4">Aviso de privacidad</Link>.
    </>
  )
}
