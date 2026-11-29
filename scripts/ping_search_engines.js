const https = require('https');

const sitemapUrl = 'https://dreamnodes.cloud/sitemap.xml';

// Ping Google
https.get(`https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`, (res) => {
  console.log('Google Sitemap Ping Status:', res.statusCode);
}).on('error', (e) => console.log('Google ping note:', e.message));

// Ping Bing
https.get(`https://www.bing.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`, (res) => {
  console.log('Bing Sitemap Ping Status:', res.statusCode);
}).on('error', (e) => console.log('Bing ping note:', e.message));
