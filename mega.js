import { Storage } from 'megajs';

/**
 * Upload a file to MEGA and return a share link.
 * IMPORTANT: Set these in Render Environment Variables:
 *   MEGA_EMAIL
 *   MEGA_PASSWORD
 * Optional:
 *   MEGA_USERAGENT
 */
const email = process.env.MEGA_EMAIL;
const password = process.env.MEGA_PASSWORD;

const userAgent =
  process.env.MEGA_USERAGENT ||
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

export const upload = async (data, name) => {
  if (!email || !password) {
    throw new Error(
      'MEGA credentials missing. Please set MEGA_EMAIL and MEGA_PASSWORD in your host environment variables.'
    );
  }

  if (typeof data === 'string') data = Buffer.from(data);

  const storage = await new Storage({ email, password, userAgent }).ready;

  try {
    const file = await storage
      .upload({ name, allowUploadBuffering: true }, data)
      .complete;

    const url = await file.link();
    return url;
  } finally {
    try { await storage.close(); } catch {}
  }
};
