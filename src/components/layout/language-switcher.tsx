import { Link, useLocation } from 'react-router-dom';
import { GlobeIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuCheckmark,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { languageMeta, languages, localePath, rememberLanguage, splitLocalePath, type Language } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';

function useAlternatePath() {
  const location = useLocation();
  const { path } = splitLocalePath(location.pathname);
  return (language: Language) => `${localePath(language, path)}${location.search}${location.hash}`;
}

/** Compact dropdown for the desktop top bar. */
export function LanguageDropdown({ className }: { className?: string }) {
  const { language, m } = useSite();
  const alternate = useAlternatePath();
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        className={cn(
          'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-2 text-[0.8125rem] font-medium transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-[3px] focus-visible:ring-ring/50',
          className,
        )}
        aria-label={`${m.nav.language}: ${languageMeta[language].label}`}
      >
        <GlobeIcon className="size-3.5" aria-hidden="true" />
        {languageMeta[language].short}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        {languages.map((value) => (
          <DropdownMenuItem key={value} asChild>
            <Link to={alternate(value)} lang={value} hrefLang={value} onClick={() => rememberLanguage(value)}>
              <span className="w-6 text-xs font-semibold text-muted-foreground">{languageMeta[value].short}</span>
              {languageMeta[value].label}
              <DropdownMenuCheckmark checked={value === language} />
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Segmented control for the mobile menu. */
export function LanguageSegments({ onSelect }: { onSelect?: () => void }) {
  const { language, m } = useSite();
  const alternate = useAlternatePath();
  return (
    <nav aria-label={m.nav.language} className="grid grid-cols-4 gap-1 rounded-md bg-muted p-1">
      {languages.map((value) => (
        <Link
          key={value}
          to={alternate(value)}
          lang={value}
          hrefLang={value}
          aria-current={value === language ? 'true' : undefined}
          onClick={() => {
            rememberLanguage(value);
            onSelect?.();
          }}
          className={cn(
            'flex h-10 items-center justify-center rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
            value === language && 'bg-background text-foreground shadow-xs',
          )}
        >
          {languageMeta[value].label}
        </Link>
      ))}
    </nav>
  );
}
