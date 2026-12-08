export default async function handler(req, res) {
  // Keep the reviews API within the existing Vercel function count.
  if (req.query?.feature === 'creatine-reviews') {
    const { default: reviews } = await import('../integration/creatine-reviews/vercel.js');
    return reviews(req, res);
  }
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Vary', 'x-vercel-ip-country');
  return res.status(200).json({ country: String(req.headers['x-vercel-ip-country'] || '').toUpperCase() === 'EG' ? 'EG' : 'OTHER' });
}
