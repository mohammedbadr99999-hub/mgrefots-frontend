import { head, put } from '@vercel/blob';

const RECIPIENTS = ['info@mgrefots.com', 'mohammedbadr9999@gmail.com'];
const clean = (value, max = 500) => String(value ?? '').trim().slice(0, max);
const escapeHtml = (value) => clean(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

function normalizePhone(phone) {
  const digits = clean(phone, 30).replace(/\D/g, '');
  if (digits.startsWith('201') && digits.length === 12) return `0${digits.slice(2)}`;
  if (digits.startsWith('1') && digits.length === 10) return `0${digits}`;
  return digits;
}

function validPhone(phone) {
  return /^01[0125]\d{8}$/.test(normalizePhone(phone));
}

async function readCustomer(phone) {
  const normalized = normalizePhone(phone);
  try {
    const existing = await head(`refots/customers/${normalized}.json`);
    const response = await fetch(existing.url);
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    if (error?.statusCode === 404 || error?.code === 'blob_not_found') return null;
    throw error;
  }
}

async function saveCustomer(profile) {
  await put(`refots/customers/${profile.phone}.json`, JSON.stringify(profile), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });
  return profile;
}

async function sendRegistrationEmail(profile, isExisting) {
  if (isExisting) return;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not configured.');
  const fields = [
    ['الاسم بالكامل', profile.fullName],
    ['رقم الهاتف', profile.phone],
    ['المدينة', profile.city],
    ['المنطقة / القرية', profile.area],
    ['وقت التسجيل', profile.registeredAt],
  ];
  const text = ['تسجيل عميل جديد في Refots', '', ...fields.map(([label, value]) => `${label}: ${value}`)].join('\n');
  const html = `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.8">
    <h2>تسجيل عميل جديد في Refots</h2>
    <table style="border-collapse:collapse;width:100%">
      ${fields.map(([label, value]) => `<tr><th align="right" style="padding:7px;border-bottom:1px solid #eee">${escapeHtml(label)}</th><td style="padding:7px;border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`).join('')}
    </table>
  </div>`;
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || 'MGREFOTS Refots <orders@notifications.mgrefots.com>',
      to: RECIPIENTS,
      subject: `تسجيل عميل Refots جديد — ${profile.fullName}`,
      text,
      html,
    }),
  });
  if (!response.ok) throw new Error('تعذر إرسال إشعار التسجيل عبر البريد.');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed.' });
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const action = body.action === 'login' ? 'login' : 'register';
  const phone = normalizePhone(action === 'login' ? body.phone : body.profile?.phone);
  if (!validPhone(phone)) return res.status(400).json({ message: 'رقم الموبايل المصري غير صحيح.' });

  try {
    const existing = await readCustomer(phone);
    if (action === 'login') {
      if (!existing) return res.status(404).json({ message: 'هذا الرقم غير مسجل من قبل.' });
      return res.status(200).json({ user: existing });
    }

    const incoming = body.profile && typeof body.profile === 'object' ? body.profile : {};
    const fullName = clean(incoming.fullName, 120);
    const city = clean(incoming.city, 100);
    const area = clean(incoming.area, 120);
    if (!fullName || !city || !area) return res.status(400).json({ message: 'بيانات التسجيل غير مكتملة.' });

    const profile = {
      id: existing?.id || `cust-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      fullName,
      phone,
      city,
      area,
      registeredAt: existing?.registeredAt || new Date().toISOString(),
    };
    await saveCustomer(profile);
    await sendRegistrationEmail(profile, Boolean(existing));
    return res.status(200).json({ user: profile, isNew: !existing });
  } catch (error) {
    console.error('Refots customer API failed:', error);
    return res.status(500).json({ message: 'تعذر حفظ أو قراءة بيانات العميل حالياً.' });
  }
}
