import type { ReactNode } from 'react'

export default function SectionHeading({ title, children, className = '' }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`mb-6 md:mb-8 ${className}`}>
      <h2 className="font-display text-[1.75rem] leading-[1.15] text-text-primary text-balance md:text-[2.4rem]">{title}</h2>
      {children && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{children}</p>}
    </div>
  )
}
