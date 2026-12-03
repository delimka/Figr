import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import { company } from '@/lib/company';
import { paths, productIds, serviceIds } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { hyphenate } from '@/lib/hyphenate';

type Values = {
  name: string;
  company: string;
  email: string;
  phone: string;
  /** null until the visitor picks a topic; until then the topic from the page link applies. */
  topic: string | null;
  message: string;
  consent: boolean;
};
type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>;
type Status = 'idle' | 'sending' | 'mailto' | 'sent' | 'error';

const empty: Values = { name: '', company: '', email: '', phone: '', topic: null, message: '', consent: false };
const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT?.trim();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const subscribeNever = () => () => {};

export function InquiryForm() {
  const { m, href, language } = useSite();
  const c = m.contact;
  const [searchParams] = useSearchParams();
  // False while React hydrates the prerendered page, which is the same HTML for every query string.
  const hydrated = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [mailto, setMailto] = useState('');
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const topics = [
    ...productIds.map((id) => ({ value: id, label: m.products.items[id].name })),
    ...serviceIds.map((id) => ({ value: id, label: m.services.items[id].name })),
    { value: 'other', label: c.topicOther },
  ];

  // A link from a product or service page (?topic=jib) pre-selects that topic until the visitor picks one.
  const requested = hydrated ? searchParams.get('topic') : null;
  const linkedTopic = requested && [...productIds, ...serviceIds].includes(requested as never) ? requested : '';
  const topic = values.topic ?? linkedTopic;

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    if (key in errors) setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = c.errors.name;
    if (!emailPattern.test(values.email.trim())) next.email = c.errors.email;
    if (values.message.trim().length < 10) next.message = c.errors.message;
    if (!values.consent) next.consent = c.errors.consent;
    return next;
  };

  const topicLabel = topics.find((item) => item.value === topic)?.label ?? '';
  const subject = `${c.subject}${topicLabel ? ` — ${topicLabel}` : ''}`;
  const details: [string, string][] = [
    [c.emailFields.name, values.name.trim()],
    [c.emailFields.company, values.company.trim()],
    [c.emailFields.email, values.email.trim()],
    [c.emailFields.phone, values.phone.trim()],
    [c.emailFields.topic, topicLabel],
  ];
  const body = [
    ...details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    '',
    `${c.emailFields.message}:`,
    values.message.trim(),
  ].join('\n');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const firstInvalid = (['name', 'email', 'message', 'consent'] as const).find((key) => found[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (endpoint) {
      if (honeypot) {
        setStatus('sent');
        return;
      }
      setStatus('sending');
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...values, topic: topicLabel, language, page: window.location.href }),
          signal: controller.signal,
        });
        const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;
        setStatus(response.ok && result?.ok ? 'sent' : 'error');
      } catch {
        setStatus('error');
      } finally {
        window.clearTimeout(timer);
      }
      return;
    }

    const link = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailto(link);
    setStatus('mailto');
    window.location.href = link;
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setStatus('idle');
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (status === 'mailto' || status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-start">
        <span className="flex size-12 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold">{hyphenate(status === 'sent' ? c.sent.title : c.mailto.title)}</h3>
        {status === 'sent' ? (
          <p className="mt-3 leading-relaxed text-muted-foreground">{c.sent.text}</p>
        ) : (
          <>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {c.mailto.text}{' '}
              <a href={`mailto:${company.email}`} className="font-medium text-foreground underline underline-offset-4">
                {company.email}
              </a>
              .
            </p>
            <pre className="mt-6 max-h-56 w-full overflow-auto rounded-md border bg-muted p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap">
              {subject}
              {'\n\n'}
              {body}
            </pre>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button type="button" variant="outline" onClick={copy}>
                <Copy aria-hidden="true" />
                {copied ? c.mailto.copied : c.mailto.copy}
              </Button>
              <Button asChild variant="outline">
                <a href={mailto}>
                  <Mail aria-hidden="true" />
                  {c.mailto.again}
                </a>
              </Button>
            </div>
          </>
        )}
        <Button type="button" variant="link" className="mt-6" onClick={reset}>
          <RotateCcw aria-hidden="true" />
          {c.newEnquiry}
        </Button>
      </div>
    );
  }

  const id = (name: string) => `${formId}-${name}`;
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby={id('note')}>
      <FieldGroup className="sm:grid-cols-2">
        <Field invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor={id('name')}>
            {c.name}{' '}
            <span className="text-brand-ink" aria-hidden="true">
              *
            </span>
          </FieldLabel>
          <Input
            id={id('name')}
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => set('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? id('name-error') : undefined}
          />
          <FieldError id={id('name-error')}>{errors.name}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor={id('company')}>
            {c.company} <span className="font-normal text-muted-foreground">({c.optional})</span>
          </FieldLabel>
          <Input
            id={id('company')}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => set('company', event.target.value)}
          />
        </Field>

        <Field invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor={id('email')}>
            {c.emailLabel}{' '}
            <span className="text-brand-ink" aria-hidden="true">
              *
            </span>
          </FieldLabel>
          <Input
            id={id('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => set('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? id('email-error') : undefined}
          />
          <FieldError id={id('email-error')}>{errors.email}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor={id('phone')}>
            {c.phoneLabel} <span className="font-normal text-muted-foreground">({c.optional})</span>
          </FieldLabel>
          <Input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => set('phone', event.target.value)}
          />
        </Field>

        <Field className="sm:col-span-2">
          <FieldLabel htmlFor={id('topic')}>{c.topic}</FieldLabel>
          <NativeSelect
            id={id('topic')}
            name="topic"
            value={topic}
            onChange={(event) => set('topic', event.target.value)}
          >
            <option value="">{c.topicPlaceholder}</option>
            {topics.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </NativeSelect>
        </Field>

        <Field invalid={Boolean(errors.message)} className="sm:col-span-2">
          <FieldLabel htmlFor={id('message')}>
            {c.message}{' '}
            <span className="text-brand-ink" aria-hidden="true">
              *
            </span>
          </FieldLabel>
          <Textarea
            id={id('message')}
            name="message"
            required
            maxLength={1500}
            rows={6}
            placeholder={c.messagePlaceholder}
            value={values.message}
            onChange={(event) => set('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? id('message-error') : undefined}
          />
          <FieldError id={id('message-error')}>{errors.message}</FieldError>
        </Field>

        <div className="hidden" aria-hidden="true">
          <label htmlFor={id('website')}>Website</label>
          <input
            id={id('website')}
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <Field invalid={Boolean(errors.consent)} className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <Checkbox
              id={id('consent')}
              name="consent"
              checked={values.consent}
              onCheckedChange={(checked) => set('consent', checked === true)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? id('consent-error') : undefined}
              className="mt-0.5"
            />
            <div className="grid gap-1.5">
              <FieldLabel
                htmlFor={id('consent')}
                className="cursor-pointer font-normal leading-relaxed text-foreground/85"
              >
                {c.consent}
              </FieldLabel>
              <Link
                to={href(paths.privacy)}
                className="w-fit text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {c.privacyLink}
              </Link>
            </div>
          </div>
          <FieldError id={id('consent-error')}>{errors.consent}</FieldError>
        </Field>
      </FieldGroup>

      {status === 'error' && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          {c.failed}{' '}
          <a href={`mailto:${company.email}`} className="font-semibold underline underline-offset-4">
            {company.email}
          </a>
        </p>
      )}
      {hasErrors && (
        <p className="mt-6 text-sm font-medium text-destructive" role="alert">
          {c.errors.summary}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={id('note')} className="text-sm text-muted-foreground">
          {!endpoint && c.mailto.note}
        </p>
        <Button type="submit" size="lg" disabled={status === 'sending'} className="shrink-0">
          <Send aria-hidden="true" />
          {status === 'sending' ? c.sending : c.submit}
        </Button>
      </div>
    </form>
  );
}
