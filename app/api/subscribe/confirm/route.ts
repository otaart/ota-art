// Newsletter sign-up, step 2: the visitor clicked the link in the confirmation email.
// 11 Dec, Sophia (Nini 8): confirmation stays (consent proof, no one signed up by others); kept light: the thank-you page returns to ota.art by itself after 6 s.
import { resend, readToken, esc } from '@/lib/server/mail';

const PAGE = (lang: string, title: string, text: string, back: string, href: string, home: boolean) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">${home ? `<meta http-equiv="refresh" content="6;url=${href}">` : ''}<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>ota.art</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#161616;color:#ededed;font:300 20px/1.6 Georgia,serif;text-align:center;padding:24px;box-sizing:border-box}
h1{font-weight:300;font-size:64px;margin:0 0 24px}a{color:#C9A96E;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;font:400 15px Arial,sans-serif}</style></head>
<body><div><h1>ota</h1><p>${title}</p>${text ? `<p style="color:#b3b3b3">${text}</p>` : ''}<p style="margin-top:32px"><a href="${href}">${back}</a></p></div></body></html>`;

export async function GET(req: Request) {
  const t = new URL(req.url).searchParams.get('t') || '';
  const p = readToken<{ e: string; l: string; x: number }>(t);
  const l: 'en' | 'cs' | 'de' | 'it' = p?.l === 'cs' || p?.l === 'de' || p?.l === 'it' ? p.l : 'en';
  const T = {
    // 10 Dec, Nini (13): after confirming, only the thank-you line (T[1] no longer shown)
    en: ['Thank you. Your subscription is confirmed.', 'You will hear from the studio.', 'This link is no longer valid.', 'Please sign up again on the Contact page.', 'Back to ota.art'],
    cs: ['Děkujeme. Odběr je potvrzen.', 'Ateliér se vám ozve.', 'Odkaz už neplatí.', 'Přihlaste se prosím znovu na stránce Kontakt.', 'Zpět na ota.art'],
    it: ['Grazie. La vostra iscrizione è confermata.', 'Riceverete notizie dall’atelier.', 'Questo link non è più valido.', 'Iscrivetevi di nuovo nella pagina Contatti.', 'Torna a ota.art'],
    de: ['Vielen Dank. Ihr Abonnement ist bestätigt.', 'Sie hören vom Atelier.', 'Dieser Link ist nicht mehr gültig.', 'Bitte melden Sie sich auf der Kontaktseite erneut an.', 'Zurück zu ota.art'],
  }[l];
  const html = (ok: boolean) => new Response(PAGE(l, ok ? T[0] : T[2], ok ? '' : T[3], T[4], ok ? `/${l}` : `/${l}/contact`, ok),
    { status: ok ? 200 : 400, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

  if (!p || !p.e || Date.now() > p.x || !resend) return html(false);
  // main list plus the list for the language the visitor subscribed in (Nini 26 Nov: newsletters go out per language)
  // German and Italian (Sophia, 11 Dec): go into the English list for now (free plan: 3 lists); RESEND_SEGMENT_ID_DE takes over if it is ever set
  const seg = { en: process.env.RESEND_SEGMENT_ID_EN, cs: process.env.RESEND_SEGMENT_ID_CS, de: process.env.RESEND_SEGMENT_ID_DE || process.env.RESEND_SEGMENT_ID_EN, it: process.env.RESEND_SEGMENT_ID_IT || process.env.RESEND_SEGMENT_ID_EN }[l];
  const ids = [process.env.RESEND_SEGMENT_ID, seg].filter(Boolean) as string[];
  const { error } = await resend.contacts.create({ email: p.e, unsubscribed: false, ...(ids.length ? { segments: ids.map((id) => ({ id })) } : {}) });
  // a contact that already exists is fine: they confirmed twice
  if (error && !/exist/i.test(error.message || '')) { console.error('subscribe confirm', esc(error.message || '')); return html(false); }
  return html(true);
}
