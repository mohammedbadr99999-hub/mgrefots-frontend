import { get, list, put } from '@vercel/blob';
import { createHandler } from './handler.js';

export default createHandler({ get, list, put }, {
  secret: process.env.BLOB_READ_WRITE_TOKEN,
  vercel: process.env.VERCEL === '1',
});
