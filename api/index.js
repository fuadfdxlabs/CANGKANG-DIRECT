export default function handler(req, res) {
  // Mengambil link iklan dari Environment Variables Vercel
  const targetUrl = process.env.AD_LINK;

  // Cek apakah link iklan sudah di-setting atau belum
  if (!targetUrl) {
    // Kalau belum diset, arahkan ke Google biar web nggak kelihatan error
    return res.redirect(302, 'https://www.google.com');
  }

  // Jika ada, langsung tembak pengunjung ke link iklan (HTTP 302 Temporary Redirect)
  res.redirect(302, targetUrl);
}