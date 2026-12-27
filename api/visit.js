
export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Read the visitor IP from Vercel's trusted request headers
  const ip =
    req.headers['x-real-ip'] ||
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    'Unknown';

  const visit = {
    ip,
    date: new Date().toISOString(),
    page: req.headers.referer || '/',
    country: req.headers['x-vercel-ip-country'] || 'Unknown',
    city: req.headers['x-vercel-ip-city'] || 'Unknown',
  };

  // Store the visit in Vercel Runtime Logs
  console.log('PORTFOLIO_VISIT:', JSON.stringify(visit));

  return res.status(200).json({ success: true });
}
