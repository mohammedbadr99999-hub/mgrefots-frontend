import { createHmac } from 'node:crypto';

const variants = new Set(['creatine', 'creatine-150g']);
const reactions = new Set(['love', 'like', 'neutral', 'dislike']);
const windowMs = 10 * 60 * 1000;
const maxReviews = 20;
const bad = /[\u0000-\u001f\u007f]/u;
const urlOrContact = /https?:|www\.|[^\s@]+@[^\s@]+\.[^\s@]+|(?:\d[\s().+-]*){7,}/i;

export function createHandler(storage, { now = Date.now, log = console.error, secret, vercel = false } = {}) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const respond = (status, code) => res.status(status).json({ code });
    if (req.method !== 'GET' && req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST');
      return respond(405, 'METHOD');
    }
    const product = req.query?.product;
    if (!variants.has(product)) return respond(400, 'INVALID');
    if (!secret) return respond(503, 'UNAVAILABLE');
    const prefix = `mgrefots/creatine-reviews/v1/${product}/`;
    try {
      if (req.method === 'GET') {
        const { blobs, hasMore } = await storage.list({ prefix, limit: maxReviews });
        const reviews = (await Promise.all(blobs.map(async ({ pathname }) => {
          const entry = await storage.get(pathname, { access: 'private', useCache: false });
          if (!entry || entry.statusCode !== 200 || !entry.stream) return null;
          const { id, stars, reaction, name, comment, createdAt } = await new Response(entry.stream).json();
          return { id, stars, reaction, name, comment, createdAt };
        }))).filter(Boolean).sort((a,b) => b.createdAt.localeCompare(a.createdAt));
        return res.status(200).json({ reviews, hasMore: Boolean(hasMore) });
      }
      const origin = req.headers?.origin;
      if (typeof origin !== 'string' || !['https://','http://'].some(scheme => origin === scheme + req.headers?.host) ||
          !/^application\/json(?:;|$)/i.test(req.headers?.['content-type'] || '')) {
        return respond(403, 'ORIGIN');
      }
      const { name = '', comment = '', stars, reaction = '', website = '' } = req.body || {};
      if (website || !Number.isInteger(stars) || stars < 1 || stars > 5 ||
          (reaction !== '' && !reactions.has(reaction)) || typeof name !== 'string' ||
          typeof comment !== 'string' || name.length > 40 || comment.length > 500 ||
          (comment.trim() && comment.trim().length < 4) || bad.test(name) ||
          bad.test(comment.replace(/[\n\r\t]/g, '')) || urlOrContact.test(name+' '+comment)) {
        return respond(400, 'INVALID');
      }
      const time = now(), slot = Math.floor(time / windowMs);
      const ip = String((vercel && req.headers?.['x-vercel-forwarded-for']) || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
      const id = createHmac('sha256', secret).update(`${product}\n${slot}\n${ip}`).digest('hex').slice(0,32);
      const reverse = String(9999999999 - slot).padStart(10,'0');
      const review = { id, stars, reaction, name: name.trim(), comment: comment.trim(), createdAt: new Date(time).toISOString() };
      try {
        await storage.put(`${prefix}${reverse}-${id}.json`, JSON.stringify(review), {
          access: 'private', addRandomSuffix: false, allowOverwrite: false,
          contentType: 'application/json',
        });
      } catch (error) {
        if (/already exists|already exist|precondition/i.test(String(error?.message))) return respond(429, 'WAIT');
        throw error;
      }
      return res.status(201).json({ review });
    } catch (error) {
      log('Creatine reviews storage/request error:', error?.name || 'Error');
      return respond(503, 'UNAVAILABLE');
    }
  };
}
