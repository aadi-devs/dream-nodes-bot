const https = require('https');

const url = 'https://www.dreamnodes.cloud/?nocache=' + Date.now();
https.get(url, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('x-vercel-cache:', res.headers['x-vercel-cache']);
    console.log('Age:', res.headers['age']);
    const t = data.match(/<title>([\s\S]*?)<\/title>/i);
    const og = data.match(/<meta property="og:title" content="([\s\S]*?)"/i);
    const ogImg = data.match(/<meta property="og:image" content="([\s\S]*?)"/i);
    console.log('Title:', t ? t[1] : 'NONE');
    console.log('OG Title:', og ? og[1] : 'NONE');
    console.log('OG Image:', ogImg ? ogImg[1] : 'NONE');
  });
});
