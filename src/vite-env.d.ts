/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public origin used for canonical and hreflang links, e.g. https://figr.ee */
  readonly VITE_SITE_URL?: string;
  /** Optional HTTPS endpoint that accepts enquiry JSON and returns { ok: true }. */
  readonly VITE_INQUIRY_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
