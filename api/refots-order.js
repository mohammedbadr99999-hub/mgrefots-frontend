const RECIPIENTS = [
  'info@mgrefots.com',
  'mohammedbadr9999@gmail.com',
];

const clean = (value, max = 500) => String(value ?? '').trim().slice(0, max);
const escapeHtml = (value) => clean(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[char]));

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const orderId = clean(body.id, 40);
  const customerName = clean(body.customerName, 120);
  const customerPhone = clean(body.customerPhone, 30);
  const customerCity = clean(body.customerCity, 100);
  const customerArea = clean(body.customerArea, 120);
  const routeTitle = clean(body.routeTitle, 220);
  const pickupPoint = clean(body.pickupPoint, 120);
  const dropoffPoint = clean(body.dropoffPoint, 120);
  const category = clean(body.category, 100);
  const taskType = body.taskType === 'multiple' ? 'عدة مهام' : 'مهمة واحدة';
  const description = clean(body.description, 1500);
  const expectedPurchaseCost = clean(body.expectedPurchaseCost, 50) || 'غير محددة';
  const estimatedPriceRange = clean(body.estimatedPriceRange, 80);
  const distance = clean(body.distance, 50);
  const estimatedTaskTime = clean(body.totalRoadTime, 80);
  const createdAt = clean(body.createdAt, 60);
  const gps = body.customerGps && typeof body.customerGps === 'object'
    ? `https://maps.google.com/?q=${encodeURIComponent(`${body.customerGps.lat},${body.customerGps.lng}`)}`
    : '';

  if (!orderId || !customerName || !customerPhone || !routeTitle || !description) {
    return res.status(400).json({ message: 'Incomplete order data.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured for Refots order notifications.');
    return res.status(503).json({ code: 'ORDER_EMAIL_NOT_CONFIGURED' });
  }

  const sender = process.env.RESEND_FROM_EMAIL || 'MGREFOTS Orders <orders@notifications.mgrefots.com>';
  const fields = [
    ['رقم الطلب', `#${orderId}`],
    ['اسم العميل', customerName],
    ['رقم الهاتف', customerPhone],
    ['المدينة', customerCity],
    ['المنطقة', customerArea],
    ['نوع المشوار', `${category} — ${taskType}`],
    ['خط السير', routeTitle],
    ['نقطة الاستلام', pickupPoint],
    ['نقطة التسليم', dropoffPoint],
    ['التكلفة التقديرية', estimatedPriceRange],
    ['المسافة', distance],
    ['المدة المتوقعة لإتمام المهمة', estimatedTaskTime],
    ['تكلفة المشتريات التقريبية', expectedPurchaseCost],
    ['وقت إنشاء الطلب', createdAt],
  ];

  const text = [
    'طلب توصيل جديد من تطبيق Refots',
    '',
    ...fields.map(([label, value]) => `${label}: ${value}`),
    '',
    'تفاصيل الطلب:',
    description,
    ...(gps ? ['', `موقع العميل: ${gps}`] : []),
  ].join('\n');

  const html = `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.8">
    <h2>طلب توصيل جديد من تطبيق Refots</h2>
    <table style="border-collapse:collapse;width:100%">
      ${fields.map(([label, value]) => `<tr><th align="right" style="padding:7px;border-bottom:1px solid #eee">${escapeHtml(label)}</th><td style="padding:7px;border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`).join('')}
    </table>
    <h3>تفاصيل الطلب</h3>
    <p>${escapeHtml(description).replace(/\n/g, '<br>')}</p>
    ${gps ? `<p><a href="${escapeHtml(gps)}">فتح موقع العميل على الخريطة</a></p>` : ''}
  </div>`;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: RECIPIENTS,
        subject: `طلب Refots جديد #${orderId} — ${customerName}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      console.error('Resend rejected Refots order notification:', response.status, await response.text());
      return res.status(502).json({ message: 'Email notification failed.' });
    }

    return res.status(200).json({ ok: true, recipients: RECIPIENTS });
  } catch (error) {
    console.error('Refots order email delivery failed:', error);
    return res.status(502).json({ message: 'Email notification failed.' });
  }
}
