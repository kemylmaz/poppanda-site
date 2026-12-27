import { contact } from './contact.js';

/** Runs before the static files. poppanda.net is retired: every address there is an empty page. */
const RETIRED = new Set(['poppanda.net', 'www.poppanda.net']);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (RETIRED.has(url.hostname)) {
      return new Response('<!doctype html><meta charset="utf-8"><title></title>', {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
      });
    }
    const www = url.hostname === 'www.kemplete.com';
    if (www || (url.hostname === 'kemplete.com' && url.protocol === 'http:')) {
      url.hostname = 'kemplete.com';
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    if (url.pathname === '/api/contact') return contact(request, env);
    return env.ASSETS.fetch(request);
  },
};
