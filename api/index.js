export default function handler(req, res) {

  const targetUrl = process.env.AD_LINK;

  
  if (!targetUrl) {
   
    return res.redirect(302, 'https://www.google.com');
  }

  
  res.redirect(302, targetUrl);
}
