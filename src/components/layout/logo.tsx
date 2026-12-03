import logo from '@/assets/brand/logo.svg';
import logoLight from '@/assets/brand/logo-light.svg';
import { cn } from '@/lib/utils';

export function Logo({ variant = 'dark', className }: { variant?: 'dark' | 'light'; className?: string }) {
  return (
    <img
      src={variant === 'light' ? logoLight : logo}
      width={379}
      height={102}
      alt="FIGR — Fight Against Gravity"
      className={cn('h-10 w-auto', className)}
      decoding="async"
    />
  );
}
