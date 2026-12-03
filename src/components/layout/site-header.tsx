import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { ArrowRight, ChevronDown, Clock, Mail, MapPin, Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { productMedia } from '@/lib/catalog';
import { company } from '@/lib/company';
import { getPhoto } from '@/lib/photos';
import { paths, productIds, serviceIds, splitLocalePath } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { serviceIcons } from './icons';
import { LanguageDropdown, LanguageSegments } from './language-switcher';
import { Logo } from './logo';

function TopBar() {
  const { m } = useSite();
  return (
    <div className="hidden bg-steel-950 text-[0.8125rem] text-white/70 lg:block">
      <div className="container-site flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <span className="inline-flex items-center gap-2">
            <Clock className="size-3.5 text-brand" aria-hidden="true" />
            {m.common.hours}
          </span>
          <a
            href={company.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <MapPin className="size-3.5 text-brand" aria-hidden="true" />
            {company.address.street}, {company.address.locality}
          </a>
        </div>
        <div className="flex items-center gap-5">
          <a href={company.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-white">
            <Phone className="size-3.5 text-brand" aria-hidden="true" />
            {company.phone}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail className="size-3.5 text-brand" aria-hidden="true" />
            {company.email}
          </a>
          <span className="h-4 w-px bg-white/15" aria-hidden="true" />
          <LanguageDropdown className="-mr-2 text-white/80" />
        </div>
      </div>
    </div>
  );
}

function DesktopNav() {
  const { m, href } = useSite();
  const location = useLocation();
  const { path } = splitLocalePath(location.pathname);
  const section = path.split('/')[0];
  const plain = [
    { key: 'gallery', label: m.nav.gallery, to: href(paths.gallery) },
    { key: 'about', label: m.nav.about, to: href(paths.about) },
    { key: 'contact', label: m.nav.contact, to: href(paths.contact) },
  ];

  return (
    <NavigationMenu className="hidden lg:flex" aria-label={m.nav.mainNavigation}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger data-active={section === 'products' || undefined}>
            {m.nav.products}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[40rem] grid-cols-[1fr_1fr] gap-1 p-3">
              {productIds.map((id) => {
                const photo = getPhoto(productMedia[id].cover);
                const item = m.products.items[id];
                return (
                  <NavigationMenuLink key={id} asChild>
                    <Link to={href(paths.product(id))} className="group/item flex gap-3.5 p-2.5 hover:bg-accent">
                      <img
                        src={photo.src}
                        srcSet={photo.srcSet}
                        sizes="72px"
                        alt=""
                        width={72}
                        height={72}
                        loading="lazy"
                        className="size-[4.5rem] shrink-0 rounded-sm object-cover"
                      />
                      <span className="flex flex-col justify-center gap-1">
                        <span className="text-sm font-semibold group-hover/item:text-brand-ink">{item.name}</span>
                        <span className="line-clamp-2 text-[0.8125rem] leading-snug text-muted-foreground">
                          {item.short}
                        </span>
                      </span>
                    </Link>
                  </NavigationMenuLink>
                );
              })}
              <NavigationMenuLink asChild>
                <Link
                  to={href(paths.products)}
                  className="col-span-2 mt-1 flex items-center justify-between rounded-md bg-muted px-4 py-3 text-sm font-semibold hover:bg-accent"
                >
                  {m.nav.allProducts}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger data-active={section === 'services' || undefined}>
            {m.nav.services}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[26rem] gap-1 p-3">
              {serviceIds.map((id) => {
                const Icon = serviceIcons[id];
                const item = m.services.items[id];
                return (
                  <NavigationMenuLink key={id} asChild>
                    <Link
                      to={href(paths.service(id))}
                      className="group/item flex items-start gap-3.5 p-3 hover:bg-accent"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-steel-900 text-brand">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="text-sm font-semibold group-hover/item:text-brand-ink">{item.name}</span>
                        <span className="text-[0.8125rem] leading-snug text-muted-foreground">{item.short}</span>
                      </span>
                    </Link>
                  </NavigationMenuLink>
                );
              })}
              <NavigationMenuLink asChild>
                <Link
                  to={href(paths.services)}
                  className="mt-1 flex items-center justify-between rounded-md bg-muted px-4 py-3 text-sm font-semibold hover:bg-accent"
                >
                  {m.nav.allServices}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {plain.map((item) => {
          const isActive = section === item.key;
          return (
            <NavigationMenuItem key={item.key}>
              <NavigationMenuLink asChild active={isActive}>
                <Link
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(navigationMenuTriggerStyle(), 'relative')}
                >
                  {item.label}
                  {isActive && <span className="absolute inset-x-3.5 bottom-0.5 h-0.5 bg-brand" aria-hidden="true" />}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileNav() {
  const { m, href } = useSite();
  const location = useLocation();
  const section = splitLocalePath(location.pathname).path.split('/')[0];
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const linkClass =
    'flex min-h-11 items-center rounded-md px-3 text-base font-semibold transition-colors hover:bg-accent aria-[current=page]:text-brand-ink';
  const subLinkClass =
    'flex min-h-10 items-center rounded-md px-3 text-[0.9375rem] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-brand-ink';
  const current = (to: string) => (location.pathname === to ? 'page' : undefined);
  const groups = [
    {
      key: 'products',
      label: m.nav.products,
      links: [
        { to: href(paths.products), label: m.nav.allProducts },
        ...productIds.map((id) => ({ to: href(paths.product(id)), label: m.products.items[id].name })),
      ],
    },
    {
      key: 'services',
      label: m.nav.services,
      links: [
        { to: href(paths.services), label: m.nav.allServices },
        ...serviceIds.map((id) => ({ to: href(paths.service(id)), label: m.services.items[id].name })),
      ],
    },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="-mr-2 lg:hidden" aria-label={m.nav.menu}>
          <Menu className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" closeLabel={m.nav.close} className="overflow-y-auto">
        <SheetHeader className="border-b pr-16">
          <SheetTitle className="sr-only">{m.nav.menuTitle}</SheetTitle>
          <SheetDescription className="sr-only">{m.nav.mainNavigation}</SheetDescription>
          <Link to={href()} onClick={close} className="w-fit">
            <Logo className="h-9" />
          </Link>
        </SheetHeader>
        <nav aria-label={m.nav.mainNavigation} className="grid gap-1 px-3 py-4">
          <Link to={href()} onClick={close} aria-current={current(href())} className={linkClass}>
            {m.nav.home}
          </Link>
          {/* Products and services fold out on tap, so the whole menu fits on one screen. */}
          <AccordionPrimitive.Root type="single" collapsible className="grid gap-1">
            {groups.map((group) => (
              <AccordionPrimitive.Item key={group.key} value={group.key}>
                <AccordionPrimitive.Header asChild>
                  <div>
                    <AccordionPrimitive.Trigger
                      className={cn(
                        linkClass,
                        'group w-full cursor-pointer justify-between gap-3 text-left',
                        section === group.key && 'text-brand-ink',
                      )}
                    >
                      {group.label}
                      <ChevronDown
                        className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
                        aria-hidden="true"
                      />
                    </AccordionPrimitive.Trigger>
                  </div>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="mb-2 ml-3 grid border-l pt-1 pl-2">
                    {group.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={close}
                        aria-current={current(link.to)}
                        className={subLinkClass}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>
          <Link
            to={href(paths.gallery)}
            onClick={close}
            aria-current={current(href(paths.gallery))}
            className={linkClass}
          >
            {m.nav.gallery}
          </Link>
          <Link to={href(paths.about)} onClick={close} aria-current={current(href(paths.about))} className={linkClass}>
            {m.nav.about}
          </Link>
          <Link
            to={href(paths.contact)}
            onClick={close}
            aria-current={current(href(paths.contact))}
            className={linkClass}
          >
            {m.nav.contact}
          </Link>
        </nav>
        <div className="mt-auto grid gap-4 border-t bg-muted/40 p-5">
          <LanguageSegments onSelect={close} />
          <Button asChild size="lg">
            <Link to={href(paths.contact)} onClick={close}>
              {m.nav.quote}
            </Link>
          </Button>
          <div className="grid gap-2 text-sm">
            <a href={company.phoneHref} className="inline-flex items-center gap-2.5 font-semibold">
              <Phone className="size-4 text-brand-ink" aria-hidden="true" />
              {company.phone}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="inline-flex items-center gap-2.5 break-all text-muted-foreground"
            >
              <Mail className="size-4 shrink-0 text-brand-ink" aria-hidden="true" />
              {company.email}
            </a>
            <span className="inline-flex items-center gap-2.5 text-muted-foreground">
              <Clock className="size-4 text-brand-ink" aria-hidden="true" />
              {m.common.hours}
            </span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SiteHeader() {
  const { m, href } = useSite();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <TopBar />
      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md transition-shadow supports-[backdrop-filter]:bg-background/85',
          scrolled ? 'shadow-[0_8px_24px_-18px_rgb(14_17_20/0.45)]' : 'shadow-none',
        )}
      >
        <div className="container-site flex h-[var(--header-height)] items-center justify-between gap-6">
          <Link to={href()} className="shrink-0 rounded-sm" aria-label={`FIGR OÜ — ${m.nav.home}`}>
            <Logo className="h-9 sm:h-10" />
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link to={href(paths.contact)}>
                {m.nav.quote}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
