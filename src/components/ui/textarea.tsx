import * as React from 'react';
import { cn } from '@/lib/utils';
import { fieldControl } from './input';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldControl, 'min-h-36 py-3 leading-relaxed', className)}
      {...props}
    />
  );
}

export { Textarea };
