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
    if (url.hostname === 'www.kemplete.com') {
      url.hostname = 'kemplete.com';
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
