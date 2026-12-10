'use client';

import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from '@/components/controls/locale-switcher';
import { ThemeSwitcher } from '@/components/controls/theme-switcher';
import { getResumeUrl, siteConfig } from '@/config/site';
import { experienceItems } from '@/data/experience';
import { projectItems } from '@/data/projects';
import { skillItems } from '@/data/skills';
import { cn } from '@/lib/utils';

/** Extra hit area via padding + negative margin (layout gaps stay the same). */
const linkHitAreaClassName = '-mx-1 -my-1.5 px-1 py-1.5';

/** Purple accent + underline on hover/focus only. */
const linkAccentClassName = cn(
  'inline-block underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:text-accent focus-visible:underline',
  linkHitAreaClassName,
);
const linkAccentInGroupClassName =
  'underline-offset-4 transition-colors group-hover:text-accent group-hover:underline group-focus-visible:text-accent group-focus-visible:underline';

export function SiteCard() {
  const t = useTranslations();
  const resumeHref = getResumeUrl();
  const newTabHint = (
    <span className="sr-only">{` (${t('A11y.newTab')})`}</span>
  );

  return (
    <div className="flex min-h-dvh flex-col px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 lg:px-12">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 opacity-70 transition-opacity focus-within:opacity-100 hover:opacity-100">
          <LocaleSwitcher />
          <ThemeSwitcher />
        </div>
        {resumeHref ? (
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'text-sm font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70',
              linkHitAreaClassName,
            )}
          >
            {t('Card.resume')}
            {newTabHint}
          </a>
        ) : null}
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-start py-6 md:justify-center md:py-10">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl leading-none font-medium tracking-tight text-balance sm:text-5xl md:text-6xl">
            {t('Card.name')}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {t('Card.tagline')}
          </p>
        </div>

        <div className="mt-6 grid gap-8 border-t border-border-subtle pt-6 md:mt-8 md:grid-cols-3 md:gap-10 md:pt-8">
          <section aria-labelledby="experience-heading">
            <h2
              id="experience-heading"
              className="mb-4 text-xs font-medium text-muted-foreground"
            >
              {t('Card.experience')}
            </h2>
            <ul className="space-y-4">
              {experienceItems.map((item) => {
                return (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn('group block', linkHitAreaClassName)}
                    >
                      <div
                        className={cn(
                          linkAccentInGroupClassName,
                          'text-sm font-medium',
                        )}
                      >
                        {t(`Experience.items.${item.id}.title`)}
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {t(`Experience.items.${item.id}.role`)}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
                        {t(`Experience.items.${item.id}.period`)}
                      </div>
                      {newTabHint}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="stack-heading">
            <h2
              id="stack-heading"
              className="mb-4 text-xs font-medium text-muted-foreground"
            >
              {t('Card.stack')}
            </h2>
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {skillItems.map((skillId) => {
                return (
                  <li
                    key={skillId}
                    className="text-xs text-muted-foreground"
                  >
                    {t(`Skills.items.${skillId}`)}
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="projects-heading">
            <h2
              id="projects-heading"
              className="mb-4 text-xs font-medium text-muted-foreground"
            >
              {t('Card.projects')}
            </h2>
            <ul className="space-y-2.5">
              {projectItems.map((item) => {
                return (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(linkAccentClassName, 'text-sm font-medium')}
                    >
                      {t(`Projects.items.${item.id}.title`)}
                      {newTabHint}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <footer className="mt-8 border-t border-border-subtle pt-5 md:mt-12 md:pt-6">
          <h2 className="sr-only">{t('Card.contact')}</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li>
              <a
                href={siteConfig.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-block font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70',
                  linkHitAreaClassName,
                )}
              >
                {t('Contact.telegram')}
                {newTabHint}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className={linkAccentClassName}
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkAccentClassName}
              >
                {t('Contact.github')}
                {newTabHint}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkAccentClassName}
              >
                {t('Contact.linkedin')}
                {newTabHint}
              </a>
            </li>
          </ul>
        </footer>
      </main>
    </div>
  );
}
