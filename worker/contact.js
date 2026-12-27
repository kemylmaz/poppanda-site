/** The contact form: checks what came in and mails it. "Reply" in the inbox answers the sender. */
const TO = 'kem@kemplete.com';
const FROM = { email: 'form@kemplete.com', name: 'Kemplete' };
const LIMIT = { name: 100, email: 200, phone: 40, message: 5000 };

const line = (v) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

export async function contact(request, env) {
  const url = new URL(request.url);
  const json = (request.headers.get('accept') || '').includes('application/json');
  let lang = 'en';
  // the script on the page reads JSON; a browser without scripts goes back to the page
  const answer = (status) => {
    const ok = status === 200;
    if (json) return Response.json({ ok }, { status, headers: { 'cache-control': 'no-store' } });
    return new Response(null, { status: 303, headers: { location: `${lang === 'tr' ? '/tr/' : '/'}#${ok ? 'sent' : 'failed'}` } });
  };

  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { allow: 'POST' } });
  if (request.headers.get('origin') !== url.origin) return answer(403);
  if (Number(request.headers.get('content-length') || 0) > 60000) return answer(413);

  let data;
  try { data = await request.formData(); } catch { return answer(400); }
  if (data.get('lang') === 'tr') lang = 'tr';
  if (data.get('website')) return answer(200); // only robots fill the hidden field

  const name = line(data.get('name'));
  const email = line(data.get('email'));
  const phone = line(data.get('phone'));
  const message = String(data.get('message') ?? '').replace(/\r\n?/g, '\n').trim();
  const long = Object.entries({ name, email, phone, message }).some(([k, v]) => v.length > LIMIT[k]);
  if (!name || !message || long || !/^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\.]{2,}$/.test(email)) return answer(400);

  const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'local' });
  if (!success) return answer(429);

  try {
    await env.EMAIL.send({
      to: TO,
      from: FROM,
      replyTo: { email, name },
      subject: `Kemplete formu: ${name}`,
      text: `Ad soyad: ${name}\nE-posta: ${email}\nTelefon: ${phone || 'yazılmadı'}\n\n${message}\n`,
    });
    return answer(200);
  } catch (e) {
    console.error('contact form:', e?.code, e?.message);
    return answer(502);
  }
}
