import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import { loadMessages } from './locales';
import { languageMeta, languages, localePath, sitePaths } from './lib/routes';
import { getPageMeta, renderHeadTags } from './lib/seo';

/** The prerenderer renders synchronously, so every language must be loaded first. */
export async function ready() {
  await Promise.all(languages.map((language) => loadMessages(language)));
}

export function render(url: string) {
  const meta = getPageMeta(url);
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: renderHeadTags(meta), htmlLang: languageMeta[meta.language].htmlLang, noindex: meta.noindex };
}

/** Every localised URL that should be written to disk. */
export function prerenderUrls() {
  return languages.flatMap((language) => sitePaths.map((path) => localePath(language, path)));
}

export { getPageMeta };
