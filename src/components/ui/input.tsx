import * as React from 'react';
import { cn } from '@/lib/utils';

const fieldControl =
  'w-full min-w-0 rounded-md border border-input bg-background px-3.5 text-[0.9375rem] text-foreground shadow-xs transition-[color,box-shadow,border-color] outline-none placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/15';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return <input type={type} data-slot="input" className={cn(fieldControl, 'h-11', className)} {...props} />;
}

export { Input, fieldControl };
