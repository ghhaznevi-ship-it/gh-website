import re, html, sys, os, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from articles import A
from news import NEWS, NEXT, AS_OF

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
MAG = "آفاق ليبيا"
TAG = "مجلة ليبية اقتصادية اجتماعية تنموية · تصدر عن GH Group"
ISSUE_NO = "العدد الأول"
ISSUE_DATE = "كانون الأول / ديسمبر 2026"

src = open(f'{REPO}/about.html', encoding='utf-8').read()
head_css = re.search(r'(<link rel="preconnect".*?</style>)', src, re.S).group(1)
header = re.search(r'(<style>\nheader\{.*?</header>)', src, re.S).group(1)
footer = re.search(r'(<style>\nfooter\{.*?</footer>)', src, re.S).group(1)
footer = footer.split('</footer>')[0] + '</footer>'
E = html.escape

def nav_old():
    h = header.replace(' aria-current="page"', '')
    h = h.replace('<a href="about.html">من نحن</a>',
                  '<a href="about.html">من نحن</a><a href="magazine.html" aria-current="page">المجلة</a>', 1)
    h = h.replace('href="about.html" aria-current="true"', 'href="magazine.html" aria-current="true"')
    h = h.replace('href="about-en.html"', 'href="en.html"')
    return h

CSS = """
<style>
:root{--g:#1f7a4d;--paper:light-dark(#fbfaf6,#16142c)}
body{background:var(--paper)}
.k{font:700 13px "IBM Plex Sans Arabic",sans-serif;letter-spacing:.3px;color:#b8922a}
.sec{position:sticky;top:64px;z-index:15;background:var(--paper);border-bottom:1px solid var(--line)}
.sec div{max-width:1240px;margin:0 auto;display:flex;gap:4px;overflow-x:auto;padding:0 max(5vw,16px);scrollbar-width:none}
.sec a{flex:none;text-decoration:none;font-weight:600;font-size:14px;padding:12px 10px;color:var(--mute);border-bottom:2px solid transparent}
.sec a:hover,.sec a.on{color:var(--ink);border-bottom-color:#e4bd51}
.sec b{flex:none;font:800 15px "Noto Kufi Arabic",sans-serif;padding:11px 0;margin-inline-end:10px;color:#b8922a}
.nw{display:grid;gap:0;margin-top:20px}
.nw article{display:grid;grid-template-columns:150px 1fr;gap:18px;padding:20px 0;border-bottom:1px solid var(--line)}
.nw time{font-weight:700;color:#b8922a;font-size:14px}.nw time small{display:block;color:var(--mute);font-weight:600}
.nw h3{font-size:20px;margin:0 0 6px}.nw p{margin:0 0 6px;color:var(--ink);font-size:16.5px;line-height:1.85}
.nw a.src{font-size:13px;color:var(--mute)}
@media(max-width:640px){.nw article{grid-template-columns:1fr;gap:6px}}
.nx2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:18px}
.nx2 div{border:1px dashed #b8922a;border-radius:6px;padding:16px;font-weight:600}
.nx2 div small{display:block;color:#b8922a;font-size:12px;margin-bottom:4px}
@media(max-width:820px){.nx2{grid-template-columns:1fr 1fr}}
.topb{background:#14122a;color:#cfcbe3;font-size:13px}.topb div{max-width:1240px;margin:0 auto;display:flex;justify-content:space-between;gap:10px;padding:7px max(5vw,16px)}.topb a{color:#e4bd51;text-decoration:none;font-weight:600}.topb div{align-items:center}.topb .gl{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.topb .home{background:#e4bd51;color:#14122a;padding:5px 12px;border-radius:20px;font-weight:700}
.mh{text-align:center;padding:16px max(5vw,16px) 10px;background:var(--paper);border-bottom:3px double var(--ink)}
.mh .mt{display:block;font:700 clamp(30px,5.4vw,58px)/1.05 "Playfair Display",Georgia,serif;letter-spacing:.04em;color:var(--ink);text-decoration:none}
.mh .mar{font:400 clamp(20px,2.6vw,30px)/1.3 "Aref Ruqaa",Amiri,serif;color:#9a7a2e;margin-top:2px}
.mh.big{padding:26px max(5vw,16px) 16px}.mh.big .mt{font-size:clamp(40px,8.5vw,104px)}.mh.big .mar{font-size:clamp(26px,4.4vw,52px)}
.mtag{color:var(--mute);font-size:clamp(13px,1.6vw,16px);margin-top:4px}
.sec{top:0}
h1,h2,h3,.pq,.it .n{font-family:Amiri,"Noto Kufi Arabic",serif!important}
.mf{background:#14122a;color:#bdb8d6;padding:26px max(5vw,16px);font-size:14px}.mf div{max-width:1240px;margin:0 auto;display:flex;flex-wrap:wrap;gap:8px 24px;align-items:center}.mf b{font:700 24px Amiri,serif;color:#fff}.mf a{color:#e4bd51}
/* front page */
.front{max-width:1240px;margin:0 auto;padding:26px max(5vw,16px);display:grid;grid-template-columns:2fr 1fr;gap:34px}
.lead a{text-decoration:none;color:inherit}
.lead img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}
.lead h2{font-size:clamp(34px,4.6vw,56px);line-height:1.2;margin:14px 0 10px}
.lead p{font-size:20px;line-height:1.85;color:var(--ink);margin:0 0 10px}
.lead .by2{color:var(--mute);font-size:14px}
.rail{border-inline-start:1px solid var(--line);padding-inline-start:26px}
.rail h3{font-size:24px;border-bottom:2px solid var(--ink);padding-bottom:6px;margin-bottom:6px}
.ri{display:grid;grid-template-columns:1fr 96px;gap:12px;padding:14px 0;border-bottom:1px solid var(--line);text-decoration:none;color:inherit}
.ri img{width:96px;height:72px;object-fit:cover}
.ri small{color:#b8922a;font-weight:700;font-size:12px}.ri b{display:block;font-size:16.5px;line-height:1.5;margin-top:2px}
@media(max-width:900px){.front{grid-template-columns:1fr}.rail{border:0;padding:0}}
.nw article{grid-template-columns:220px 1fr}.nw article img{width:100%;aspect-ratio:3/2;object-fit:cover;display:block;margin-top:8px}
/* cover */
.cover{position:relative;color:#fff;background:#1c1934;isolation:isolate;min-height:min(92vh,860px);display:flex;flex-direction:column}
.cover>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.cover::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to bottom,#1c1934e6 0%,#1c193455 34%,#1c193440 55%,#1c1934f2 100%)}
.cv{max-width:1240px;width:100%;margin:0 auto;padding:clamp(20px,4vw,40px) max(5vw,16px);display:flex;flex-direction:column;flex:1}
.mrow{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;border-bottom:2px solid #e4bd51;padding-bottom:12px;flex-wrap:wrap}
.mast{font-family:"Noto Kufi Arabic",sans-serif;font-weight:800;font-size:clamp(46px,9vw,112px);line-height:1;margin:0;letter-spacing:-1px}
.tagl{color:#e8e4f6;font-size:clamp(13px,1.6vw,16px);margin-top:8px}
.iss{text-align:left;color:#e4bd51;font-weight:600;font-size:15px;line-height:1.6}
.cl{margin-top:auto;display:grid;grid-template-columns:1.4fr 1fr;gap:28px;align-items:end;padding-top:40px}
.cl .main a{color:#fff;text-decoration:none}
.cl .main h2{font-size:clamp(30px,4.6vw,54px);line-height:1.2;margin:8px 0 10px;text-shadow:0 2px 18px #0008}
.cl .main p{color:#ece9f7;font-size:18px;max-width:52ch;margin:0}
.cl ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;border-inline-start:3px solid #e4bd51;padding-inline-start:16px}
.cl li a{color:#fff;text-decoration:none;display:block;font-weight:600;font-size:17px;line-height:1.4}
.cl li small{display:block;color:#e4bd51;font-weight:600;font-size:12.5px}
.cl li a:hover{color:#e4bd51}
@media(max-width:820px){.cl{grid-template-columns:1fr}.iss{text-align:right}}
/* toc */
.toc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 22px;margin-top:26px}
.it{text-decoration:none;color:inherit;display:grid;gap:8px;align-content:start}
.it img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px;display:block;transition:opacity .2s}
.it:hover img{opacity:.88}
.it .n{font:800 28px "Noto Kufi Arabic",sans-serif;color:#e4bd51;line-height:1}
.it h3{font-size:20px}
.it p{margin:0;color:var(--mute);font-size:15px}
.it.big{grid-column:span 2;grid-row:span 2}
.it.big img{aspect-ratio:16/10}
.it.big h3{font-size:clamp(24px,2.8vw,32px)}
@media(max-width:900px){.toc{grid-template-columns:1fr 1fr}.it.big{grid-column:1/-1;grid-row:auto}}
@media(max-width:560px){.toc{grid-template-columns:1fr}}
.about{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:22px}
.about div{border-top:3px solid #e4bd51;padding-top:12px}
.about b{display:block;font-family:"Noto Kufi Arabic",sans-serif;font-size:18px;margin-bottom:6px}
.about p{margin:0;color:var(--mute)}
@media(max-width:820px){.about{grid-template-columns:1fr}}
/* article */
.ahead{max-width:900px;margin:0 auto;padding:clamp(28px,5vw,56px) max(5vw,16px) 18px;text-align:center}
.crumb2{font-size:13.5px;color:var(--mute);margin-bottom:14px}.crumb2 a{color:var(--mute)}
.ahead h1{font-size:clamp(30px,5vw,54px);line-height:1.22;margin:10px 0 14px}
.ahead .dek{font-size:clamp(17px,2vw,21px);color:var(--mute);max-width:62ch;margin:0 auto;line-height:1.75}
.by{display:flex;justify-content:center;flex-wrap:wrap;gap:6px 18px;margin-top:18px;font-size:14px;color:var(--mute)}
.by b{color:var(--ink)}
.pt{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:22px}.pt img{width:120px;height:120px;border-radius:50%;object-fit:cover;border:3px solid #b8964a}.pt b{display:block;font-family:Amiri,serif;font-size:22px;color:var(--ink)}.pt span{font-size:14px;color:var(--mute)}
.sig{margin:40px 0 10px;padding-top:18px;border-top:1px solid #b8964a;text-align:left}.sig b{display:block;font-family:Amiri,serif;font-size:26px;color:var(--ink)}.sig span{color:var(--mute);font-size:14px}
.hfig{max-width:1240px;margin:22px auto 0;padding:0 max(5vw,16px)}
.hfig img{width:100%;max-height:620px;object-fit:cover;display:block;border-radius:4px}
figcaption{font-size:13.5px;color:var(--mute);margin-top:8px;padding-inline-start:10px;border-inline-start:2px solid #e4bd51}
.body{max-width:720px;margin:0 auto;padding:30px max(5vw,16px) 10px}
.body>p{font-size:19px;line-height:2;margin:0 0 20px}
.body>p.lead::first-letter{float:right;font:800 74px/0.9 "Noto Kufi Arabic",sans-serif;color:#b8922a;margin:8px 0 0 12px}
.body h2{font-size:clamp(22px,2.6vw,27px);margin:38px 0 14px}
.body figure{margin:34px -8vw;max-width:none}
@media(max-width:1000px){.body figure{margin:30px 0}}
.body figure img{width:100%;display:block;border-radius:4px;max-height:520px;object-fit:cover}
.pq{margin:36px 0;padding:6px 0;font:700 clamp(22px,3vw,30px)/1.6 "Noto Kufi Arabic",sans-serif;color:var(--ink);text-align:center;border-top:2px solid #e4bd51;border-bottom:2px solid #e4bd51;padding:22px 6px}
.pq::before{content:"«"}.pq::after{content:"»"}
.st{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:30px 0;background:#282446;color:#fff;border-radius:6px;padding:20px}
.st div{text-align:center}
.st b{display:block;font:800 clamp(24px,3vw,32px) "Noto Kufi Arabic",sans-serif;color:#e4bd51;line-height:1.3}
.st span{font-size:14px;color:#d9d5ea}
.bx{margin:30px 0;padding:20px 22px;background:var(--panel);border-radius:6px;border-inline-start:5px solid #e4bd51}
.bx b{display:block;font-family:"Noto Kufi Arabic",sans-serif;font-size:18px;margin-bottom:10px}
.bx ul{margin:0;padding-inline-start:20px;line-height:1.95;font-size:16.5px}
.bx li::marker{color:#b8922a}
.end{max-width:720px;margin:10px auto 0;padding:0 max(5vw,16px)}
.cta3{padding:22px;border-radius:6px;background:#282446;color:#e3e0f1;display:grid;gap:10px}
.cta3 b{color:#fff;font-size:18px}
.pn{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:34px auto 50px;max-width:900px;padding:0 max(5vw,16px)}
.pn a{text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:6px;padding:16px;display:grid;gap:4px}
.pn a:hover{border-color:#e4bd51}
.pn small{color:var(--mute)}.pn b{font-size:16.5px}
.pn .nx{text-align:left}
@media(max-width:600px){.pn{grid-template-columns:1fr}.pn .nx{text-align:right}}
</style>
"""

SCRIPT = """<script>{const y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();}</script>"""

def nav(cur):
    big = cur=='الغلاف'
    return f'''<div class="topb"><div><span>{ISSUE_NO} · {ISSUE_DATE}</span><span class="gl"><a class="home" href="index.html">⌂ الصفحة الرئيسية · GH Group</a><a href="about.html">من نحن</a><a href="contact.html">تواصل معنا</a></span></div></div>
<header class="mh{' big' if big else ''}"><a href="magazine.html" class="mt" lang="en" dir="ltr">LIBYAN HORIZONS</a><div class="mar">{MAG}</div><div class="mtag">{TAG}</div></header>'''

def page(title, desc, img, body, cur=''):
    STRIP=strip(cur)
    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="https://www.ghgroup.tr/{img}">
<meta property="og:type" content="article">
{head_css}
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Aref+Ruqaa:wght@400;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
{CSS}
<link rel="stylesheet" href="assets/magazine-search.css"><script src="assets/magazine-search.js" defer></script>
</head>
<body>
{nav(cur)}
{STRIP}
<div id="gh-live" data-lang="ar"></div><script src="live.js" defer></script>
{body}
<footer class="mf"><div><b>{MAG}</b><span>{TAG}</span><span>للتواصل والمساهمة بمقال: <a href="index.html#contact">GH Group</a> · <a href="https://www.facebook.com/ghgrup">فيسبوك</a></span></div></footer>
</body>
</html>
"""

NIMG={"النفط والطاقة":"mag/mag-desert-rig.webp","المال والاقتصاد":"mag/mag-city-refinery.webp","المصارف":"img-bank.webp","التحول الرقمي":"img-cyber.webp","سوق العمل":"mag/workshop-youth.webp","القطاع الخاص":"img-mgmt.webp","الزراعة والمناخ":"mag/agri-farm.webp"}
NI=["mag/mag-desert-rig.webp","img-oil.webp","mag/mag-city-refinery.webp","img-bank.webp","img-power.webp","img-cyber.webp","mag/workshop-youth.webp","img-mgmt.webp","mag/mag-pipeline-inspect.webp"]
SECS=[("الغلاف","magazine.html"),("الافتتاحية","mag-ihya.html"),("ملف العدد","mag-nahda.html"),("تحت المجهر","mag-disaster.html"),("الاقتصاد والطاقة","mag-agriculture.html"),("التنمية والمجتمع","mag-technical-education.html"),("رؤى وحلول","mag-competence.html"),("أخبار وتقارير","mag-news.html"),("العدد القادم","magazine.html#next")]
def strip(cur):
    return '<nav class="sec" aria-label="أبواب المجلة"><div><b>'+MAG+'</b>'+''.join(f'<a href="{h}"{" class=\"on\"" if n==cur else ""}>{n}</a>' for n,h in SECS)+'</div></nav>'

def render(blocks):
    out, first = [], True
    for b in blocks:
        t = b[0]
        if t == "p":
            out.append(f'<p{" class=\"lead\"" if first else ""}>{E(b[1])}</p>'); first = False
        elif t == "h":
            out.append(f'<h2>{E(b[1])}</h2>')
        elif t == "img":
            out.append(f'<figure><img src="{b[1]}" alt="{E(b[2])}" loading="lazy"><figcaption>{E(b[2])}</figcaption></figure>')
        elif t == "q":
            out.append(f'<blockquote class="pq">{E(b[1])}</blockquote>')
        elif t == "stats":
            out.append('<div class="st">' + ''.join(f'<div><b>{E(n)}</b><span>{E(l)}</span></div>' for n, l in b[1]) + '</div>')
        elif t == "box":
            out.append(f'<aside class="bx"><b>{E(b[1])}</b><ul>' + ''.join(f'<li>{E(x)}</li>' for x in b[2]) + '</ul></aside>')
        elif t == "sig":
            out.append(f'<div class="sig"><b>{E(b[1])}</b><span>{E(b[2])}</span></div>')
    return '\n'.join(out)

def portrait(a):
    p=a.get('portrait')
    if p and os.path.exists(f'{REPO}/{p}'):
        return f'<div class="pt"><img src="{p}" alt="{E(a["author"])}"><div><b>{E(a["author"])}</b><span>{E(a.get("role",""))}</span></div></div>'
    return ''

def words(a):
    return sum(len(x[1].split()) for x in a['body'] if x[0] == 'p')

# remove previous preview files
for f in glob.glob(f'{REPO}/mag-*.html'):
    os.remove(f)

# ---------- articles ----------
for i, a in enumerate(A):
    prev = A[i-1] if i > 0 else None
    nxt = A[i+1] if i < len(A)-1 else None
    pn = '<nav class="pn" aria-label="التنقل بين المقالات">'
    pn += (f'<a href="{prev["slug"]}.html"><small>→ المقال السابق</small><b>{E(prev["title"])}</b></a>' if prev else '<a href="magazine.html"><small>→ الغلاف</small><b>فهرس العدد</b></a>')
    pn += (f'<a class="nx" href="{nxt["slug"]}.html"><small>المقال التالي ←</small><b>{E(nxt["title"])}</b></a>' if nxt else '<a class="nx" href="magazine.html"><small>العودة ←</small><b>فهرس العدد</b></a>')
    pn += '</nav>'
    body = f"""
<div class="ahead">
<div class="crumb2"><a href="index.html">الرئيسية</a> › <a href="magazine.html">{MAG}</a> › {ISSUE_NO}</div>
<span class="k">{E(a['section'])}</span>
<h1>{E(a['title'])}</h1>
<p class="dek">{E(a['dek'])}</p>
{portrait(a)}<div class="by"><span>بقلم: <b>{E(a['author'])}</b></span><span>{ISSUE_NO} · {ISSUE_DATE}</span><span>قراءة {E(a['read'])}</span></div>
</div>
<figure class="hfig"><img src="{a['hero']}" alt=""></figure>
<article class="body">
{render(a['body'])}
</article>
<div class="end"><div class="cta3"><b>للجهات المعنية والشركاء</b><span>هذا المقال مبني على دراسة موسّعة أعدّتها GH Group. يسعدنا عرض الدراسة الكاملة ومناقشة سبل تطبيقها.</span><div><a class="btn p" href="index.html#contact">تواصل معنا</a></div></div></div>
{pn}
"""
    open(f'{REPO}/{a["slug"]}.html', 'w', encoding='utf-8').write(
        page(f'{a["title"]} | {MAG}', a['dek'], a['hero'], body, a['section']))
    print(a['slug'], words(a), 'words')

# ---------- cover + toc ----------
lead = A[0]
cover_lines = ''.join(f'<li><a href="{a["slug"]}.html"><small>{E(a["section"])}</small>{E(a["title"])}</a></li>' for a in A[1:6])
toc = ''.join(
    f'<a class="it{" big" if i == 1 else ""}" href="{a["slug"]}.html"><img src="{a["hero"]}" alt="" loading="lazy"><span class="n">{i+1:02d}</span><span class="k">{E(a["section"])}</span><h3>{E(a["title"])}</h3><p>{E(a["dek"])}</p></a>'
    for i, a in enumerate(A))
NEXTHTML=''.join(f'<div><small>العدد الثاني</small>{E(x)}</div>' for x in NEXT)
NI=["mag/mag-desert-rig.webp","img-oil.webp","mag/mag-city-refinery.webp","img-bank.webp","img-power.webp","img-cyber.webp","mag/workshop-youth.webp","img-mgmt.webp","mag/mag-pipeline-inspect.webp"]
NIMG2=[(n,NI[i]) for i,n in enumerate(NEWS[:6])]
rail=''.join(f'<a class="ri" href="mag-news.html"><span><small>{E(n[1])} · {E(n[0])}</small><b>{E(n[2])}</b></span><img src="{im}" alt="" loading="lazy"></a>' for n,im in NIMG2)
idx = f"""
<section class="front">
<div class="lead"><a href="{lead['slug']}.html"><img src="{lead['hero']}" alt=""><span class="k">{E(lead['section'])}</span><h2>{E(lead['title'])}</h2></a><p>{E(lead['dek'])}</p><span class="by2">بقلم {E(lead['author'])} · قراءة {E(lead['read'])}</span></div>
<aside class="rail"><h3>أخبار وتقارير</h3>{rail}<p style="margin-top:12px"><a href="mag-news.html" style="font-weight:700;color:#b8922a">كل الأخبار ←</a></p></aside>
</section>
<section class="band" style="background:#0f0d1c;color:#fff"><div class="wrap" style="display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:36px;align-items:center">
<a href="mag/libyan-horizons-issue1.pdf" target="_blank"><img src="mag/cover-issue1.jpg" alt="غلاف العدد الأول" style="width:100%;border-radius:4px;box-shadow:0 12px 40px rgba(0,0,0,.5)"></a>
<div><span class="k" style="color:#d8b45a">العدد الأول كاملًا · 96 صفحة</span><h2 style="color:#fff;margin-top:6px">آفاق ليبيا · Libyan Horizons</h2><p class="lede" style="color:#dcd8ef">تصدر المجلة شهريًا، إلكترونيًا على هذا الموقع، وبنسخة مطبوعة توزَّع على المؤسسات والجامعات والشركاء.</p><p style="margin-top:16px"><a class="btn g" style="color:#fff" href="mag/libyan-horizons-issue1.pdf" target="_blank" rel="noopener">اقرأ العدد كاملًا</a></p></div>
</div></section>
<section class="band"><div class="wrap">
<span class="k">في هذا العدد</span>
<h2 style="margin-top:6px">افتتاحية وستة عشر ملفًا لليبيا التي نريد</h2>
<div class="issue-search" data-issue-search hidden><label for="issue-query">ابحث في مقالات العدد</label><div class="issue-search-row"><input id="issue-query" type="search" placeholder="العنوان أو الموضوع"><button type="button" data-clear-issue>مسح البحث</button></div><p role="status" aria-live="polite" data-issue-count></p></div><div class="toc">{toc}</div>
<p style="margin-top:26px"><a class="btn g" href="mag-news.html">أخبار وتقارير اقتصادية من ليبيا ←</a></p>
</div></section>
<section class="band" id="next"><div class="wrap">
<span class="k">في العدد القادم</span>
<h2 style="margin-top:6px">موضوعات العدد الثاني</h2>
<div class="nx2">{NEXTHTML}</div>
</div></section>
<section class="band" style="background:var(--panel)"><div class="wrap">
<span class="k">من نحن</span>
<h2 style="margin-top:6px">بيتُ خبرة يؤمن أن المعرفة تُزرع ولا تُستورد</h2>
<p class="lede">«{MAG}» مجلة ليبية مستقلة تصدر عن GH Group، المجموعة الدولية للتدريب والاستشارات والتعليم، ومقرها إسطنبول ولها حضور في أنقرة وطرابلس ولندن. منذ أن كانت مكتبًا صغيرًا باسم «مكتب شام» عام 2014، رافقت أكثر من عشرة آلاف طالب من الدول العربية وإفريقيا إلى الجامعات التركية، ثم حملت رسالتها إلى ليبيا: أن تأتي الخبرة إلى أهلها، فتقيم في بلادهم وتثمر في أبنائهم.</p>
<div class="about">
<div><b>رسالتنا</b><p>توطين الخبرة: أن تبقى المعرفة والمهارة والمدرّب في ليبيا، وأن يتعلم الليبي في وطنه بمناهج معتمدة دوليًا، وتبقى العملة الصعبة في بلاده.</p></div>
<div><b>رؤيتنا</b><p>أن نكون لبنة صادقة في بناء ليبيا الحديثة، وجسرًا بين صانع القرار والخبرة العالمية والمجتمع.</p></div>
<div><b>نهجنا</b><p>نكتب بإنصاف، ونقدّر جهد كل من يعمل، ونقترح الحل قبل أن نصف المشكلة، ونبتعد عن السياسة وتجاذباتها.</p></div>
</div>
</div></section>
"""
open(f'{REPO}/magazine.html', 'w', encoding='utf-8').write(
    page(f'{MAG} | {TAG}', 'آفاق ليبيا: مجلة ليبية اقتصادية اجتماعية تنموية مستقلة تصدر عن GH Group. العدد الأول.', lead['hero'], idx, 'الغلاف'))
nb=''.join(f'<article><div><time>{E(d)}<small>{E(tag)}</small></time><img src="{NI[i]}" alt="" loading="lazy"></div><div><h3>{E(ti)}</h3><p>{E(tx)}</p><a class="src" href="{u}" target="_blank" rel="noopener">المصدر: {E(sn)}</a></div></article>' for i,(d,tag,ti,tx,sn,u) in enumerate(NEWS))
nbody=f'''<div class="ahead"><div class="crumb2"><a href="index.html">الرئيسية</a> › <a href="magazine.html">{MAG}</a> › {ISSUE_NO}</div><span class="k">أخبار وتقارير</span><h1>ليبيا الاقتصادية في سطور</h1><p class="dek">أبرز ما شهدته مؤسسات الاقتصاد والطاقة والعمل في ليبيا خلال 2026، بإيجاز ومع رابط المصدر.</p><div class="by"><span>{AS_OF}</span></div></div>
<section class="body" style="max-width:900px"><div class="nw">{nb}</div></section>
<div class="pn"><a href="mag-competence.html"><small>→ السابق</small><b>مركز الكفاءة المهنية</b></a><a class="nx" href="magazine.html#next"><small>التالي ←</small><b>في العدد القادم</b></a></div>'''
open(f'{REPO}/mag-news.html','w',encoding='utf-8').write(page(f'أخبار وتقارير | {MAG}','أبرز أخبار الاقتصاد والطاقة والعمل في ليبيا.','mag/mag-city-panorama.webp',nbody,'أخبار وتقارير'))
print('done')

# keep SEO tags (canonical, hreflang, Open Graph, JSON-LD, sitemap) after every rebuild
import subprocess as _sp
_sp.run(["python3", os.path.join(REPO, "_src", "seo.py")], check=False)
