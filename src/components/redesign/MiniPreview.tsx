import type { CSSProperties } from 'react'
import {
  Briefcase, CalendarCheck, CalendarDays, FileText, Heart, LayoutGrid, MapPin, Package, Phone,
  Ruler, ShoppingCart, Sparkles, Stethoscope, Truck, Users, UtensilsCrossed, Wrench, Factory, BadgeCheck, type LucideIcon,
} from 'lucide-react'
import { GIRO_PREVIEW, type Giro, type Necesidad, type Paleta } from '../../content/brief'
import { WhatsAppIcon } from './WhatsAppCta'

const ICONS: Record<Giro, [LucideIcon, LucideIcon, LucideIcon]> = {
  Restaurante: [UtensilsCrossed, CalendarCheck, Sparkles],
  Consultorio: [Stethoscope, Heart, MapPin],
  Despacho: [Briefcase, FileText, Users],
  Tienda: [Sparkles, Package, Truck],
  Industria: [Factory, Ruler, BadgeCheck],
  Servicios: [Wrench, MapPin, CalendarDays],
  Otro: [LayoutGrid, Briefcase, Phone],
}

interface Props {
  negocio: string
  giro: Giro
  necesidad: Necesidad
  paleta: Paleta
}

/** Zona central del mockup según lo que pide: productos, panel de sistema o bloques de servicios. */
function Bloques({ giro, necesidad, paleta, compact }: Omit<Props, 'negocio'> & { compact?: boolean }) {
  const icons = ICONS[giro]
  const { items } = GIRO_PREVIEW[giro]

  if (necesidad === 'Sistema') {
    return (
      <div className={`grid gap-1.5 ${compact ? '' : 'grid-cols-[1fr_1.6fr]'}`}>
        <div className="rounded-md p-2" style={{ background: paleta.soft }}>
          {['Hoy', 'Semana', 'Mes'].map((t, i) => (
            <div key={t} className="flex items-center justify-between gap-2 py-[3px] text-[9px]">
              {t}
              <span className="h-1.5 rounded-full" style={{ width: `${26 + i * 12}%`, background: paleta.main }} />
            </div>
          ))}
        </div>
        {!compact && (
          <div className="flex items-end gap-1.5 rounded-md px-3 pt-3" style={{ background: paleta.soft }}>
            {[38, 56, 44, 70, 62, 88, 76].map((h, i) => (
              <span key={i} className="flex-1 rounded-t-sm" style={{ height: `${h * 0.42}px`, background: paleta.main, opacity: 0.45 + i * 0.08 }} />
            ))}
          </div>
        )}
      </div>
    )
  }

  const tienda = necesidad === 'Tienda en línea'
  return (
    <div className={`grid gap-1.5 md:gap-2 ${compact ? 'grid-cols-1' : 'grid-cols-3'}`}>
      {items.slice(0, compact ? 2 : 3).map((item, i) => {
        const Icon = icons[i]
        return tienda ? (
          <div key={item} className="overflow-hidden rounded-md" style={{ background: paleta.soft }}>
            <div className={`flex items-center justify-center ${compact ? 'h-6' : 'h-10'}`} style={{ background: `linear-gradient(135deg, ${paleta.soft}, ${paleta.main}55)` }}>
              <Package className="h-4 w-4" style={{ color: paleta.main }} />
            </div>
            <div className="flex items-center justify-between px-2 py-1.5 text-[9px] font-semibold">
              Producto {i + 1}
              <ShoppingCart className="h-3 w-3" style={{ color: paleta.main }} />
            </div>
          </div>
        ) : (
          <div key={item} className={`rounded-md p-2 ${compact ? 'flex items-center gap-2' : ''}`} style={{ background: paleta.soft }}>
            <Icon className={`h-4 w-4 flex-shrink-0 ${compact ? 'hidden md:block' : ''}`} style={{ color: paleta.main }} />
            <div className="min-w-0 flex-1">
              <p className={`truncate text-[9px] font-semibold md:text-[10px] ${compact ? '' : 'mt-1.5'}`}>{item}</p>
              {!compact && (
                <>
                  <span className="mt-1.5 block h-1 rounded-full opacity-20" style={{ background: paleta.ink }} />
                  <span className="mt-1 block h-1 w-2/3 rounded-full opacity-20" style={{ background: paleta.ink }} />
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Vista previa conceptual del sitio del prospecto, dibujada con HTML/CSS (navegador + celular). */
export default function MiniPreview({ negocio, giro, necesidad, paleta }: Props) {
  const nombre = negocio.trim() || 'Tu negocio'
  const p = GIRO_PREVIEW[giro]
  const colors: CSSProperties = { background: paleta.bg, color: paleta.ink }
  const heading = paleta.serif ? 'font-display' : 'font-semibold tracking-tight'
  const slug = nombre.normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase().slice(0, 22) || 'tunegocio'

  return (
    <div
      role="img"
      aria-label={`Vista previa conceptual de ${necesidad.toLowerCase()} para ${nombre}, giro ${giro.toLowerCase()}, estilo ${paleta.name.toLowerCase()}`}
      className="relative pr-6 pb-7 select-none md:pr-12 md:pb-10"
      data-testid="mini-preview"
    >
      <div aria-hidden>
        {/* Navegador */}
        <div className="overflow-hidden rounded-xl border border-slate-200 shadow-xl shadow-slate-900/10">
          <div className="flex h-7 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="ml-2 truncate text-[10px] text-slate-500">{slug}.com.mx</span>
          </div>
          <div className="transition-colors duration-300" style={colors}>
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 md:px-6">
              <span className={`max-w-[55%] truncate text-sm md:text-base ${heading}`}>{nombre}</span>
              <span className="flex items-center gap-3 text-[9px] md:text-[10px]">
                <span className="hidden sm:inline">Inicio</span>
                <span>{p.items[0]}</span>
                <span>Contacto</span>
              </span>
            </div>
            <div className="flex h-[150px] flex-col justify-center px-4 md:h-[218px] md:px-6" style={{ background: `radial-gradient(120% 140% at 100% 0%, ${paleta.main}40, transparent 60%)` }}>
              <p className={`line-clamp-2 max-w-[72%] text-[22px] leading-[1.05] text-balance md:max-w-[78%] md:text-[34px] ${heading}`}>{p.title}</p>
              <p className="mt-2 max-w-[70%] text-[10px] leading-snug opacity-80 md:text-xs">{p.text}</p>
              <div className="mt-3 flex gap-2 text-[9px] font-semibold md:text-[11px]">
                <span className="flex items-center gap-1 rounded-full px-3 py-1.5" style={{ background: paleta.main, color: paleta.onMain }}>
                  <WhatsAppIcon className="h-3 w-3" /> WhatsApp
                </span>
                <span className="rounded-full border px-3 py-1.5" style={{ borderColor: paleta.main }}>{p.action}</span>
              </div>
            </div>
            <div className="h-[84px] overflow-hidden px-4 md:h-[96px] md:px-6">
              <Bloques giro={giro} necesidad={necesidad} paleta={paleta} />
            </div>
          </div>
        </div>

        {/* Celular */}
        <div className="absolute right-0 bottom-0 w-[104px] overflow-hidden rounded-[18px] border-[4px] border-slate-900 shadow-2xl shadow-slate-900/25 md:w-[136px] md:rounded-[22px] md:border-[5px]">
          <div className="h-[188px] px-2.5 pt-2.5 transition-colors duration-300 md:h-[244px] md:px-3 md:pt-3" style={colors}>
            <p className={`truncate text-[10px] md:text-xs ${heading}`}>{nombre}</p>
            <p className={`mt-2.5 line-clamp-3 text-[13px] leading-[1.08] md:mt-4 md:text-[17px] ${heading}`}>{p.title}</p>
            <span className="mt-1.5 mb-2.5 flex items-center justify-center gap-1 rounded-full py-1.5 text-[8px] font-semibold md:mb-3.5 md:text-[10px]" style={{ background: paleta.main, color: paleta.onMain }}>
              <WhatsAppIcon className="h-2.5 w-2.5" /> WhatsApp
            </span>
            <Bloques giro={giro} necesidad={necesidad} paleta={paleta} compact />
          </div>
        </div>
      </div>
    </div>
  )
}
