import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold',
  {
    variants: {
      variant: {
        default: 'border-brand-100 bg-brand-50 text-brand-700',
        outline: 'border-line bg-white text-body',
        muted: 'border-transparent bg-slate-100 text-slate-600',
        solid: 'border-transparent bg-brand-600 text-white',
        success: 'border-emerald-100 bg-emerald-50 text-emerald-700',
        gold: 'border-amber-100 bg-amber-50 text-amber-700',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
