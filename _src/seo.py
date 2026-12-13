#!/usr/bin/env python3
"""SEO pass for ghgroup.tr: canonical, hreflang, Open Graph, JSON-LD, sitemap.xml, robots.txt.
Idempotent: everything it adds sits between <!--seo--> markers and is replaced on each run."""
import os, re, json, html, datetime
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
BASE = 'https://www.ghgroup.tr/'
TODAY = datetime.date.today().isoformat()
GROUPS = [
    {'ar': 'index.html', 'en': 'en.html', 'tr': 'tr.html', 'ckb': 'ku.html'},
    {'ar': 'about.html', 'en': 'about-en.html'},
    {'ar': 'programs.html', 'en': 'programs-en.html'},
    {'ar': 'sector.html', 'en': 'sector-en.html'},
    {'ar': 'topic.html', 'en': 'topic-en.html'},
]
ALT = {f: g for g in GROUPS for f in g.values()}
TITLES = {
    'index.html': 'جي إتش جروب GH Group | التدريب والتطوير والاستشارات في ليبيا وتركيا',
    'en.html': 'GH Group | Training, Development, Planning & Consulting in Libya and Türkiye',
}
ORG = {"@context": "https://schema.org", "@type": "EducationalOrganization", "name": "GH Group",
       "alternateName": ["جي إتش جروب", "GH Group for Training, Development, Planning & Consulting"],
       "url": BASE, "logo": BASE + "logo480.png", "foundingDate": "2014",
       "foundingLocation": "Ankara, Türkiye", "telephone": "+218944527000",
       "sameAs": ["https://www.facebook.com/ghgrup"],
       "address": [{"@type": "PostalAddress", "addressLocality": "Istanbul", "addressCountry": "TR"},
                   {"@type": "PostalAddress", "addressLocality": "Tripoli", "addressCountry": "LY"}],
       "areaServed": ["Libya", "Türkiye", "Iraq"],
       "knowsAbout": ["Oil and gas training", "Industrial security", "HSE", "Quality and accreditation",
                      "Oracle EBS", "Postgraduate studies in Türkiye", "Capacity building"]}

from urllib.parse import quote
WA = '218944527000'
FABMSG = {'ar': ('السلام عليكم، أرغب في الاستفسار عن برامج GH Group.', 'واتساب', 'اتصال'),
          'en': ('Hello, I would like to ask about GH Group programs.', 'WhatsApp', 'Call'),
          'tr': ('Merhaba, GH Group programları hakkında bilgi almak istiyorum.', 'WhatsApp', 'Ara')}
FABCSS = ('.fab{position:fixed;inset-inline-end:16px;bottom:16px;z-index:90;display:flex;flex-direction:column;gap:10px}'
          '.fab a{display:flex;align-items:center;gap:8px;text-decoration:none;font:600 14px/1 system-ui,sans-serif;color:#fff;'
          'padding:12px 16px;border-radius:30px;box-shadow:0 6px 18px #0004}.fab .w{background:#25d366}.fab .c{background:#282446;border:1px solid #e4bd51}'
          '.fab svg{width:20px;height:20px;fill:currentColor;flex:none}@media(max-width:600px){.fab a span{display:none}.fab a{padding:13px}}'
          '@media print{.fab{display:none}}')
def fab_block(f):
    lang = 'tr' if f == 'tr.html' else ('en' if f in ('en.html', 'ku.html') or f.endswith('-en.html') else 'ar')
    msg, lw, lc = FABMSG[lang]
    wa = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>'
    ph = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>'
    return ('<!--fab--><style>%s</style><div class="fab"><a class="w" href="https://wa.me/%s?text=%s" target="_blank" rel="noopener" aria-label="%s">%s<span>%s</span></a>'
            '<a class="c" href="tel:+%s" aria-label="%s">%s<span>%s</span></a></div><!--/fab-->') % (FABCSS, WA, quote(msg), lw, wa, lw, WA, lc, ph, lc)
def u(f): return BASE + ('' if f == 'index.html' else f)
def meta(s, n):
    m = re.search(r'<meta\s+name="%s"\s+content="([^"]*)"' % n, s); return html.unescape(m.group(1)) if m else ''
def process(f):
    p = os.path.join(ROOT, f); s = open(p, encoding='utf-8').read()
    s = re.sub(r'\s*<!--seo-->.*?<!--/seo-->\s*', '\n', s, flags=re.S)
    s = re.sub(r'<!--fab-->.*?<!--/fab-->', '', s, flags=re.S)
    if f != 'contact.html': s = s.replace('</body>', fab_block(f) + '</body>', 1)
    if f in TITLES: s = re.sub(r'<title>[^<]*</title>', '<title>%s</title>' % html.escape(TITLES[f], quote=False), s, count=1)
    t = ['<link rel="canonical" href="%s">' % u(f)]
    if f in ALT:
        g = ALT[f]
        t += ['<link rel="alternate" hreflang="%s" href="%s">' % (l, u(x)) for l, x in g.items()]
        t.append('<link rel="alternate" hreflang="x-default" href="%s">' % u(g['ar']))
    if 'property="og:image"' not in s:
        m = re.search(r'<img[^>]+src="([^"]+\.(?:webp|jpg|png))"', s); img = m.group(1) if m else 'logo480.png'
        ti = re.search(r'<title>([^<]*)</title>', s); ti = html.unescape(ti.group(1)) if ti else 'GH Group'
        t += ['<meta property="og:type" content="website">', '<meta property="og:site_name" content="GH Group">',
              '<meta property="og:title" content="%s">' % html.escape(ti),
              '<meta property="og:description" content="%s">' % html.escape(meta(s, 'description')),
              '<meta property="og:url" content="%s">' % u(f),
              '<meta property="og:image" content="%s">' % (BASE + img.lstrip('/')),
              '<meta name="twitter:card" content="summary_large_image">']
    if f in ('index.html', 'en.html', 'about.html', 'about-en.html'):
        t.append('<script type="application/ld+json">%s</script>' % json.dumps(ORG, ensure_ascii=False))
    if f.startswith('mag-') and f != 'mag-news.html':
        ti = re.search(r'<title>([^<|]*)', s)
        a = {"@context": "https://schema.org", "@type": "Article",
             "headline": html.unescape(ti.group(1)).strip() if ti else '', "description": meta(s, 'description'),
             "inLanguage": "ar", "url": u(f), "datePublished": "2026-12-12",
             "isPartOf": {"@type": "Periodical", "name": "آفاق ليبيا | Libyan Horizons", "url": BASE + "magazine.html"},
             "publisher": {"@type": "Organization", "name": "GH Group", "logo": {"@type": "ImageObject", "url": BASE + "logo480.png"}}}
        t.append('<script type="application/ld+json">%s</script>' % json.dumps(a, ensure_ascii=False))
    s = s.replace('</head>', '\n<!--seo-->\n' + '\n'.join(t) + '\n<!--/seo-->\n</head>', 1)
    open(p, 'w', encoding='utf-8').write(s)
def main():
    pages = sorted(f for f in os.listdir(ROOT) if f.endswith('.html') and f not in ('office.html', '404.html'))
    for f in pages: process(f)
    rows = ['  <url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>' %
            (u(f), TODAY, '1.0' if f in ('index.html', 'en.html') else ('0.6' if f.startswith('mag-') else '0.8')) for f in pages]
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(rows) + '\n</urlset>\n')
    open(os.path.join(ROOT, 'robots.txt'), 'w', encoding='utf-8').write('User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: %ssitemap.xml\n' % BASE)
    print('seo: %d pages' % len(pages))
if __name__ == '__main__': main()
