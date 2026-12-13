/**
 * Search engines (Google): a title and description for each exam's own page, robots.txt and sitemap.xml.
 * - Every exam has its own address (/medical, /bcs, ...), so Google can show the right page for
 *   "মেডিকেল ভর্তি প্রশ্ন" or "বিসিএস প্রশ্ন" searches. servePage() puts the head tags in index.html.
 * - The site address comes from the request (sonarhorin.dokoikeba.com, or a local address while testing).
 */
const PAGES = {
  '/': {
    title: 'সোনার হরিণ | বিসিএস, প্রাথমিক, ব্যাংক, মেডিকেল ও বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি (ফ্রি)',
    desc: 'বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ফ্রি মডেল টেস্ট, ভুল খাতা আর সাপ্তাহিক লাইভ পরীক্ষা। বিসিএস, প্রাথমিক শিক্ষক, শিক্ষক নিবন্ধন, ব্যাংক, নার্সিং, মেডিকেল ও বিশ্ববিদ্যালয় ভর্তি।'
  },
  '/medical': {
    title: 'মেডিকেল ভর্তি প্রশ্ন ও সমাধান | MBBS, BDS বিগত সালের প্রশ্ন ও ফ্রি মডেল টেস্ট | সোনার হরিণ',
    desc: 'মেডিকেল ও ডেন্টাল (MBBS, BDS, AFMC) ভর্তি পরীক্ষার বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ। ২৫ প্রশ্নের ছোট পরীক্ষা, পূর্ণ মডেল টেস্ট, নেগেটিভ মার্কিংসহ ফলাফল আর ভুল খাতা। সম্পূর্ণ ফ্রি।'
  },
  '/admission': {
    title: 'বিশ্ববিদ্যালয় ভর্তি প্রশ্ন ও সমাধান | ঢাবি, জাবি, রাবি, চবি, গুচ্ছ, বুয়েট | সোনার হরিণ',
    desc: 'ঢাবি, জাবি, রাবি, চবি, গুচ্ছ, বুয়েট ও প্রকৌশল ভর্তি পরীক্ষার বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ইউনিট অনুযায়ী ফ্রি মডেল টেস্ট।'
  },
  '/bcs': {
    title: 'বিসিএস প্রিলিমিনারি প্রশ্ন ও সমাধান | বিগত সালের প্রশ্ন ও ফ্রি মডেল টেস্ট | সোনার হরিণ',
    desc: 'বিসিএস প্রিলিমিনারির বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ২০০ নম্বরের ফ্রি মডেল টেস্ট, ০.৫০ নেগেটিভ মার্কিংসহ ফলাফল, ভুল খাতা আর সাপ্তাহিক লাইভ পরীক্ষা।'
  },
  '/primary': {
    title: 'প্রাথমিক শিক্ষক নিয়োগ প্রশ্ন ও সমাধান | বিগত সালের প্রশ্ন ও ফ্রি মডেল টেস্ট | সোনার হরিণ',
    desc: 'প্রাথমিক সহকারী শিক্ষক নিয়োগ পরীক্ষার বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ৮০ নম্বরের ফ্রি মডেল টেস্ট আর ভুল খাতা।'
  },
  '/ntrca': {
    title: 'শিক্ষক নিবন্ধন (NTRCA) প্রশ্ন ও সমাধান | ফ্রি মডেল টেস্ট | সোনার হরিণ',
    desc: 'NTRCA শিক্ষক নিবন্ধন প্রিলিমিনারির বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ফ্রি মডেল টেস্ট আর ভুল খাতা।'
  },
  '/bank': {
    title: 'ব্যাংক নিয়োগ প্রশ্ন ও সমাধান | বিগত সালের প্রশ্ন ও ফ্রি মডেল টেস্ট | সোনার হরিণ',
    desc: 'সরকারি ও বেসরকারি ব্যাংক নিয়োগ পরীক্ষার বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ফ্রি মডেল টেস্ট আর ভুল খাতা।'
  },
  '/ministry': {
    title: 'মন্ত্রণালয় ও অধিদপ্তর নিয়োগ প্রশ্ন ও সমাধান | ফ্রি মডেল টেস্ট | সোনার হরিণ',
    desc: 'খাদ্য অধিদপ্তর, অডিটর, অফিস সহায়কসহ মন্ত্রণালয় ও অধিদপ্তরের নিয়োগ পরীক্ষার বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ।'
  },
  '/non-cadre': {
    title: 'পিএসসি নন-ক্যাডার ও দুদক নিয়োগ প্রশ্ন ও সমাধান | সোনার হরিণ',
    desc: '৯ম–১০ম গ্রেডের নন-ক্যাডার ও দুদক নিয়োগ পরীক্ষার বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ফ্রি মডেল টেস্ট।'
  },
  '/nursing': {
    title: 'নার্সিং নিয়োগ প্রশ্ন ও সমাধান | সিনিয়র স্টাফ নার্স ফ্রি মডেল টেস্ট | সোনার হরিণ',
    desc: 'সিনিয়র স্টাফ নার্স নিয়োগ পরীক্ষার বিগত সালের প্রশ্ন উত্তর ও ব্যাখ্যাসহ, ফ্রি মডেল টেস্ট আর ভুল খাতা।'
  },
  '/live': {
    title: 'সাপ্তাহিক লাইভ পরীক্ষা ও মেধা তালিকা | সোনার হরিণ',
    desc: 'প্রতি শুক্রবার রাত ৯টায় ফ্রি লাইভ পরীক্ষা, পরীক্ষা শেষেই সারা দেশের মেধা তালিকা।'
  }
};
const LISTED = ['/', '/medical', '/admission', '/bcs', '/primary', '/ntrca', '/bank', '/ministry', '/non-cadre', '/nursing', '/live', '/about', '/contact', '/privacy'];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function origin(req) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost').split(',')[0].trim().replace(/[^a-z0-9.:-]/gi, '');
  const local = /^(localhost|127\.|10\.|192\.168\.)/.test(host);
  return `${local ? 'http' : 'https'}://${host}`;
}
const clean = pathname => (pathname.replace(/\/+$/, '') || '/').toLowerCase();

// <title> plus description, canonical and share-preview tags for this address
function headHtml(req, pathname) {
  const p = clean(pathname);
  const page = PAGES[p] || PAGES['/'];
  const url = `${origin(req)}${PAGES[p] ? (p === '/' ? '/' : p) : '/'}`;
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.desc)}">`,
    `<link rel="canonical" href="${esc(url)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="সোনার হরিণ">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.desc)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(origin(req))}/icon-512.png">`,
    `<meta property="og:locale" content="bn_BD">`
  ].join('\n  ');
}

// Puts the tags in place of the page's own <title>
function apply(html, req, pathname) {
  return html.replace(/<title>[^<]*<\/title>/, headHtml(req, pathname));
}

function robots(req) {
  return `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /exam-hall\n\nSitemap: ${origin(req)}/sitemap.xml\n`;
}

function sitemap(req) {
  const base = origin(req);
  const urls = LISTED.map(p => `  <url><loc>${esc(base + p)}</loc><changefreq>${p === '/live' ? 'weekly' : 'daily'}</changefreq><priority>${p === '/' || p === '/medical' ? '1.0' : '0.8'}</priority></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// robots.txt and sitemap.xml; true when answered
function handle(req, res, pathname) {
  if (pathname === '/robots.txt') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
    res.end(robots(req));
    return true;
  }
  if (pathname === '/sitemap.xml') {
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
    res.end(sitemap(req));
    return true;
  }
  return false;
}

module.exports = { apply, handle, headHtml, PAGES };
