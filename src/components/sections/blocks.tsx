import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Phone } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import markUrl from '@/assets/brand/mark.svg';
import { company } from '@/lib/company';
import { paths } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { Section, SectionHeading } from './primitives';
import { hyphenate } from '@/lib/hyphenate';

export function ProcessSteps({ tone = 'default' }: { tone?: 'default' | 'muted' }) {
  const { m } = useSite();
  const { process } = m.home;
  return (
    <Section tone={tone}>
      <SectionHeading eyebrow={process.eyebrow} title={process.title} />
      <ol className="grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {process.steps.map((step, index) => (
          <li key={step.title} className="relative flex flex-col bg-background p-6 lg:p-7">
            <span className="font-display text-sm font-semibold text-brand-ink tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="mt-4 h-0.5 w-8 bg-brand" aria-hidden="true" />
            <h3 className="mt-5 text-lg font-semibold">{hyphenate(step.title)}</h3>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function FaqSection({ tone = 'default' }: { tone?: 'default' | 'muted' }) {
  const { m } = useSite();
  return (
    <Section tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading eyebrow={m.faq.eyebrow} title={m.faq.title} className="mb-0 md:mb-0" />
        <Accordion type="single" collapsible defaultValue="faq-0" className="border-t">
          {m.faq.items.map((item, index) => (
            <AccordionItem key={item.q} value={`faq-${index}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

export function Qualifications({ tone = 'default' }: { tone?: 'default' | 'muted' }) {
  const { m } = useSite();
  const q = m.home.qualifications;
  return (
    <Section tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading eyebrow={q.eyebrow} title={q.title} lead={q.lead} className="mb-0 md:mb-0" />
        <ul className="grid content-start gap-3 sm:grid-cols-2">
          {q.items.map((item) => (
            <li key={item} className="flex items-start gap-3.5 rounded-md border bg-card p-5">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-brand-ink" aria-hidden="true" />
              <span className="text-[0.9375rem] leading-snug font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Closing call to action used at the end of most pages. */
export function CtaBand({ topic }: { topic?: string }) {
  const { m, href } = useSite();
  const contact = `${href(paths.contact)}${topic ? `?topic=${topic}` : ''}`;
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <img
        src={markUrl}
        alt=""
        aria-hidden="true"
        width={112}
        height={112}
        className="pointer-events-none absolute top-1/2 -right-24 -z-10 size-[30rem] -translate-y-1/2 opacity-[0.12] mix-blend-multiply grayscale sm:-right-10"
      />
      <div className="container-site flex flex-col gap-10 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-80">{m.cta.eyebrow}</p>
          <h2 className="mt-4 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-[2.75rem]">{hyphenate(m.cta.title)}</h2>
          <p className="mt-5 text-lg leading-relaxed opacity-85">{m.cta.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Button asChild variant="dark" size="lg">
            <Link to={contact}>
              {m.common.requestQuote}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/25 bg-transparent text-primary-foreground hover:border-primary-foreground/50 hover:bg-primary-foreground/10"
          >
            <a href={company.phoneHref}>
              <Phone aria-hidden="true" />
              {company.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function CheckList({ items, className, dark = false }: { items: string[]; className?: string; dark?: boolean }) {
  return (
    <ul className={cn('grid gap-3', className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn('flex gap-3 text-[0.9375rem] leading-snug', dark ? 'text-white/80' : 'text-foreground/85')}
        >
          <span
            className={cn(
              'mt-[0.2rem] flex size-4 shrink-0 items-center justify-center rounded-sm',
              dark ? 'bg-brand/15 text-brand' : 'bg-primary/15 text-brand-ink',
            )}
            aria-hidden="true"
          >
            <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M2.5 6.2 5 8.5l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
