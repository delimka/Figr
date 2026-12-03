import type { SVGProps } from 'react';
import { ClipboardCheck, Flame, HardHat, type LucideIcon } from 'lucide-react';
import type { ServiceId } from '@/lib/routes';

export const serviceIcons: Record<ServiceId, LucideIcon> = {
  metalwork: Flame,
  installation: HardHat,
  inspection: ClipboardCheck,
};

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.97v2.23H7.9v3h2.5V21h3.1Z" />
    </svg>
  );
}
