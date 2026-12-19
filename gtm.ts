import { existsSync, readFileSync } from 'node:fs';
import type { HtmlTagDescriptor, Plugin } from 'vite';

/** config.js の `const GTM_ID = 'GTM-XXXX'` を読む。なければ、または ID の形でなければ null */
export function parseGtmId(source: string): string | null {
  return source.match(/^\s*(?:export\s+)?(?:const|let|var)\s+GTM_ID\s*=\s*(['"`])(GTM-[A-Z0-9]+)\1/m)?.[2] ?? null;
}

/** 環境変数の GTM_ID を先に見て、使えなければ config.js の中身から読む */
export function findGtmId(env: string | undefined, source: string): string | null {
  const id = env?.trim() ?? '';
  return /^GTM-[A-Z0-9]+$/.test(id) ? id : parseGtmId(source);
}

/** Google が配っている標準のタグ。head と body の両方に入れる */
export function gtmTags(id: string): HtmlTagDescriptor[] {
  return [
    {
      tag: 'script',
      injectTo: 'head-prepend',
      children:
        `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});` +
        `var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;` +
        `j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);` +
        `})(window,document,'script','dataLayer','${id}');`,
    },
    {
      tag: 'noscript',
      injectTo: 'body-prepend',
      children: `<iframe src="https://www.googletagmanager.com/ns.html?id=${id}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
    },
  ];
}

/** 環境変数か config.js から GTM_ID を読み取れたときだけ、Google Tag Manager のタグを HTML に入れる */
export function gtm(configPath: string): Plugin {
  return {
    name: 'baable-gtm',
    transformIndexHtml() {
      const source = existsSync(configPath) ? readFileSync(configPath, 'utf8') : '';
      const id = findGtmId(process.env.GTM_ID, source);
      return id ? gtmTags(id) : undefined;
    },
  };
}
