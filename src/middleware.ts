import { defineMiddleware } from 'astro:middleware';

// Typographie française : espaces insécables autour de « » et avant ? ! : ; %, sans y penser en écrivant.
const typo = (t: string) => t.replace(/« /g, '«\u00a0').replace(/ ([?!:;»%€])/g, '\u00a0$1').replace(/(\d) (\d{3})\b/g, '$1\u202f$2').replace(/(\d) (TWh|Mt|Md|milliards?|GW|ans)\b/g, '$1\u00a0$2');

export const onRequest = defineMiddleware(async (_, next) => {
  const r = await next();
  if (!r.headers.get('content-type')?.includes('text/html')) return r;
  const html = (await r.text())
    .split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/)
    .map((m) => (m.startsWith('<') ? m : typo(m))).join('');
  return new Response(html, { status: r.status, headers: r.headers });
});
