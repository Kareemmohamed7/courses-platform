import * as React from 'react'
import { cn } from '@/lib/utils'

function Table({ className, ...props }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn('w-full caption-bottom border-collapse text-sm', className)} {...props} />
    </div>
  )
}

function TableHeader({ className, ...props }) {
  return <thead className={cn('bg-slate-50/80', className)} {...props} />
}

function TableBody({ className, ...props }) {
  return <tbody className={cn('divide-y divide-line', className)} {...props} />
}

function TableRow({ className, ...props }) {
  return <tr className={cn('transition-colors hover:bg-slate-50/70', className)} {...props} />
}

function TableHead({ className, ...props }) {
  return (
    <th
      className={cn(
        'h-11 whitespace-nowrap px-4 text-start text-xs font-bold tracking-wide text-muted',
        className,
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }) {
  return <td className={cn('px-4 py-3.5 align-middle text-body', className)} {...props} />
}

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell }
