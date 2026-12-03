import { PageHero, Section } from '@/components/sections/primitives';
import { useSite } from '@/lib/use-site';
import { hyphenate } from '@/lib/hyphenate';

export function PrivacyPage() {
  const { m } = useSite();
  const p = m.privacy;
  return (
    <>
      <PageHero crumbs={[{ label: p.title }]} eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <Section>
        <div className="max-w-3xl">
          <p className="text-sm text-muted-foreground">{p.updated}</p>
          <ol className="mt-10 grid gap-10">
            {p.sections.map((section, index) => (
              <li key={section.title} className="grid gap-3 border-t pt-8 sm:grid-cols-[3rem_1fr]">
                <span className="font-display text-sm font-semibold text-brand-ink tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 className="text-xl font-semibold">{hyphenate(section.title)}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{section.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
