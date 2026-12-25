import { EGYPT_PRODUCT_PRICES } from '../src/market.js';
import { isPublicProduct } from '../src/data/productVisibility.js';
const PRODUCTS = {
  creatine: { name: 'Creatine Monohydrate (300 g)', price: 50000 },
  'creatine-150g': { name: 'Creatine Monohydrate (150 g)', price: 400 },
  citrulline: { name: 'L-Citrulline', price: 40000 },
  czinc: { name: 'C-Zinc', price: 27000 },
  carnitine: { name: 'L-Carnitine', price: 22000 },
  'b-complex': { name: 'B-Complex', price: 50000 },
  ashwagandha: { name: 'Nutriville Ashwagandha KSM-66 600 mg', price: 300 },
  'nad-plus': { name: 'Nutriville NAD+ 300 mg', price: 300 },
  'men-multivitamin': { name: 'Nutriville Men Multivitamin', price: 270 },
  'women-multivitamin': { name: 'Nutriville Women Multivitamin', price: 270 },
  coq10: { name: 'Nutriville CoQ10 100 mg', price: 450 },
  'magnesium-glycinate': { name: 'Nutriville Magnesium Glycinate 150 mg', price: 230 },
  'vitamin-b': { name: 'Nutriville Vitamin B Complex', price: 270 },
  'omega-3': { name: 'Nutriville DHA/EPA Omega 3', price: 300 },
};

const clean = (value, max) => String(value ?? '').trim().slice(0, max);
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 24);
  const city = clean(body.city, 80);
  const area = clean(body.area, 100);
  const street = clean(body.street, 160);
  const items = body.items;
  // Only recognize approved partner codes. Do not trust an arbitrary referral label from a visitor.
  const referralCode = clean(body.referralCode, 40).toUpperCase() === 'COACH01' ? 'COACH01' : '';
  const market = String(req.headers['x-vercel-ip-country'] || '').toUpperCase() === 'EG' || body.lang === 'ar' ? 'EG' : 'RW';
  const currency = market === 'EG' ? 'EGP' : 'RWF';
  if (!name || !phone || !city || !area || !street || !Array.isArray(items) ||
      items.length < 1 || items.length > Object.keys(PRODUCTS).length ||
      !/^\+?[0-9\s().-]{7,24}$/.test(phone) ||
      new Set(items.map((item) => clean(item?.product, 30))).size !== items.length) {
    return res.status(400).json({ message: 'Check your contact, delivery and product details, then try again.' });
  }

  const normalizedItems = items.map((item) => {
    const id = clean(item?.product, 30) === 'milga' ? 'b-complex' : clean(item?.product, 30);
    const product = !isPublicProduct(id) || (id==='creatine-150g' && market!=='EG') ? null : PRODUCTS[id];
    return { product: product && { ...product, price: market === 'EG' ? EGYPT_PRODUCT_PRICES[id] : product.price }, quantity: Number(item?.quantity) };
  });
  if (normalizedItems.some((item) => !item.product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99)) {
    return res.status(400).json({ message: 'Check your contact, delivery and product details, then try again.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL || 'MGREFOTS Orders <orders@notifications.mgrefots.com>';
  const recipient = process.env.ORDER_NOTIFICATION_EMAIL || 'info@mgrefots.com';
  if (!apiKey) return res.status(503).json({ code: 'ORDER_EMAIL_NOT_CONFIGURED' });

  const total = normalizedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const orderId = `MG-${Date.now().toString(36).toUpperCase()}`;
  const productLines = normalizedItems.map((item) =>
    `${item.product.name} — ${item.quantity} bottle(s) × ${item.product.price.toLocaleString('en-US')} ${currency} = ${(item.quantity * item.product.price).toLocaleString('en-US')} ${currency}`
  );
  const fields = [
    ['Order ID', orderId], ['Order total', `${total.toLocaleString('en-US')} ${currency}`], ['Customer name', name],
    ['Phone', phone], ['City', city], ['Area / district', area], ['Street / building', street],
    ...(referralCode ? [['Referral partner code', referralCode], ['Marketing source (tagged link)', 'Instagram / gym coach']] : []),
  ];
  const text = [...fields.map(([label, value]) => `${label}: ${value}`), '', 'Products:', ...productLines].join('\n');
  const html = `<h2>New MGREFOTS order request</h2><table>${fields.map(([label, value]) =>
    `<tr><th align="left" style="padding:6px 12px 6px 0">${escapeHtml(label)}</th><td style="padding:6px">${escapeHtml(value)}</td></tr>`
  ).join('')}</table><h3>Products</h3><ul>${normalizedItems.map((item) =>
    `<li>${escapeHtml(item.product.name)} — ${item.quantity} bottle(s) × ${item.product.price.toLocaleString('en-US')} ${currency} = ${(item.quantity * item.product.price).toLocaleString('en-US')} ${currency}</li>`
  ).join('')}</ul><p>Contact the customer to confirm availability, delivery and payment.</p>`;

  try {
    const companyResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        subject: `New MGREFOTS order${referralCode ? ' [COACH01 / Instagram]' : ''} — ${orderId}`,
        text,
        html,
      }),
    });
    if (!companyResponse.ok) {
      console.error('Order email provider rejected company notification:', companyResponse.status, await companyResponse.text());
      return res.status(502).json({ message: 'We could not deliver your order notification. Please try again or contact us on WhatsApp.' });
    }

    if (referralCode === 'COACH01') {
      const creatineItems = normalizedItems.filter((item) => item.product.name === PRODUCTS.creatine.name);
      if (creatineItems.length) {
        const coachRecipient = '17.yan.noah@gmail.com';
        const coachFields = fields.filter(([label]) => label !== 'Order total');
        const coachProductLines = creatineItems.map((item) =>
          `${item.product.name} — ${item.quantity} bottle(s) × ${item.product.price.toLocaleString('en-US')} ${currency} = ${(item.quantity * item.product.price).toLocaleString('en-US')} ${currency}`
        );
        const coachText = [
          ...coachFields.map(([label, value]) => `${label}: ${value}`),
          '',
          'Creatine ordered through your MGREFOTS link:',
          ...coachProductLines,
        ].join('\n');
        const coachHtml = `<h2>New creatine order through your MGREFOTS link</h2><table>${coachFields.map(([label, value]) =>
          `<tr><th align="left" style="padding:6px 12px 6px 0">${escapeHtml(label)}</th><td style="padding:6px">${escapeHtml(value)}</td></tr>`
        ).join('')}</table><h3>Creatine</h3><ul>${creatineItems.map((item) =>
          `<li>${escapeHtml(item.product.name)} — ${item.quantity} bottle(s) × ${item.product.price.toLocaleString('en-US')} ${currency} = ${(item.quantity * item.product.price).toLocaleString('en-US')} ${currency}</li>`
        ).join('')}</ul>`;
        const coachResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: sender,
            to: [coachRecipient],
            subject: `New creatine order via your MGREFOTS link — ${orderId}`,
            text: coachText,
            html: coachHtml,
          }),
        });
        if (!coachResponse.ok) {
          console.error('Coach creatine notification failed:', coachResponse.status, await coachResponse.text());
        }
      }
    }
    return res.status(200).json({ ok: true, orderId, total });
  } catch (error) {
    console.error('Order email delivery failed:', error);
    return res.status(502).json({ message: 'We could not deliver your order notification. Please try again or contact us on WhatsApp.' });
  }
}
