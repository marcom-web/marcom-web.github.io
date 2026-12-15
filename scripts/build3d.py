"""Builds the live Marcom Growth website (the 3D street site) into dist/.

GitHub Pages runs this through `npm run build` (see package.json).
The previous React + Vite site is untouched in src/; build it with `npm run build:react`.

It downloads the 3D street site from github.com/marcom-web/marcom-3d at a fixed commit
(images, fonts and the original pages), applies the Marcom Growth changes below
(niche pages, theme, price finder, name-on-the-street, mobile fixes) and writes dist/.
"""
import os, sys, subprocess, shutil, tempfile, json, html

REPO = 'https://github.com/marcom-web/marcom-3d'
COMMIT = 'eba480a0491a085bc2f2a70a874b17d984cc80a6'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_tmp = tempfile.mkdtemp()
SRC = os.path.join(_tmp, 'marcom-3d')
subprocess.run(['git', 'init', '-q', SRC], check=True)
subprocess.run(['git', '-C', SRC, 'fetch', '-q', '--depth', '1', REPO, COMMIT], check=True)
subprocess.run(['git', '-C', SRC, 'checkout', '-q', 'FETCH_HEAD'], check=True)
OUT = os.path.join(ROOT, 'dist')
if os.path.exists(OUT):
    shutil.rmtree(OUT)
shutil.copytree(SRC, OUT, ignore=shutil.ignore_patterns('.git'))

WA = 'https://wa.me/12148964237?text='
from urllib.parse import quote

T = {
 'cleaning': dict(label='Cleaning', noun='cleaning business', h1w='cleaning', title='Cleaning websites',
   sub='People search “cleaners near me” every day. We build the site that turns those searches into booked cleans.',
   feats=[('Instant quote form', 'Customers pick rooms, size and how often, so you get the details before you call back.'),
          ('Online booking', 'Let customers book a one-off or regular clean without the back and forth.'),
          ('Service area pages', 'A page for each neighborhood you cover, so locals find you on Google.'),
          ('Before and after gallery', 'Show your best work. Photos sell cleans better than words.')],
   goal='web', size='grow'),
 'events': dict(label='Events and decor', noun='event business', h1w='event', title='Event websites',
   sub='Couples and party planners judge you by your photos. We build a site that shows them off and fills your calendar.',
   feats=[('Portfolio of past events', 'Big, fast-loading galleries sorted by event type.'),
          ('Package pages', 'Clear packages and starting prices so the right clients reach out.'),
          ('Inquiry form', 'Date, guest count, venue and budget in one message, ready to quote.'),
          ('Instagram on your site', 'Your reels and posts linked in, so your site and socials work together.')],
   goal='web', size='grow'),
 'home-repair': dict(label='Home repair', noun='repair business', h1w='repair', title='Home repair websites',
   sub='When something breaks, people call the first business they trust. We make that business yours.',
   feats=[('Call button on every screen', 'One tap from any page to your phone.'),
          ('A page for every job', 'Plumbing, drywall, fencing and the rest, each one findable on Google.'),
          ('Quote request form', 'Customers describe the job so you can price it fast.'),
          ('Missed-call replies', 'Our AI assistant texts back when you are on a job and can’t pick up.')],
   goal='web', size='grow'),
 'locksmith': dict(label='Locksmith', noun='locksmith business', h1w='locksmith', title='Locksmith websites',
   sub='Locked-out customers call the first number they see. We put yours at the top and keep the line answered.',
   feats=[('Big tap-to-call button', 'Always on screen, because nobody locked out wants to fill a form.'),
          ('Emergency message up top', 'Show your hours and response area the moment the page opens.'),
          ('Service area pages', 'Rank in every town and neighborhood you drive to.'),
          ('Missed-call replies', 'Our AI assistant texts back instantly when you can’t answer.')],
   goal='seo', size='small'),
 'online-store': dict(label='Online store', noun='online business', h1w='online', title='Online stores',
   sub='Sell day and night without a shop rent. We build the store, set up payments and help people find it.',
   feats=[('Secure checkout', 'Card payments and the gateways your customers already use.'),
          ('Easy product management', 'Add products, prices and stock yourself from a simple admin.'),
          ('Discount codes and offers', 'Run sales for holidays and new customers.'),
          ('Fast on phones', 'Most shoppers buy on their phone, so we design for it first.')],
   goal='ecom', size='small'),
 'painting': dict(label='Painting', noun='painting business', h1w='painting', title='Painting websites',
   sub='Homeowners hire painters they can picture in their own house. We build a site full of your best work.',
   feats=[('Project gallery', 'Interior, exterior and commercial jobs shown room by room.'),
          ('Free estimate form', 'Room count, surfaces and timing, sent straight to you.'),
          ('Service pages', 'A page for each service you offer, each one findable on Google.'),
          ('Service area pages', 'Show up when people nearby search for a painter.')],
   goal='web', size='grow'),
 'property': dict(label='Property', noun='property business', h1w='property', title='Property websites',
   sub='Buyers and tenants start their search online. We build the site that makes your listings the ones they enquire about.',
   feats=[('Listing pages', 'Photos, details and a map for every property.'),
          ('Enquiry on every listing', 'One form per property, so you know exactly what they want.'),
          ('Easy updates', 'Add and remove listings yourself from a simple admin.'),
          ('Area pages', 'Rank for the neighborhoods and cities you work in.')],
   goal='web', size='big'),
 'restaurant': dict(label='Restaurants and food', noun='food business', h1w='food', title='Restaurant websites',
   sub='Hungry people decide in seconds. We build a site with your menu, photos and order button front and center.',
   feats=[('Menu you can update', 'Change dishes and prices yourself, no waiting on anyone.'),
          ('Order and reservation buttons', 'Link your delivery apps or take bookings direct.'),
          ('Map, hours and call button', 'Everything someone needs to show up tonight.'),
          ('Food photo gallery', 'Make them hungry before they arrive.')],
   goal='web', size='small'),
}

CLIENTS = [("Beyond Vision Design", "beyondvisiondesign.com.au", "Design studio, Australia"),
           ("Festive Events by Natalya", "festiveeventsbynatalya.com", "Event decor"),
           ("NYC Ultimate Party Bus", "nycultimatepartybus.com", "Party bus rentals, New York"),
           ("Handy Home Heroes", "handyhomeheroes.services", "Home repair"),
           ("Al-Quraysh Supermarket", "alqurayshsupermarket.com", "Grocery"),
           ("Luxury Balloon Decor", "luxuryballoondecor.ca", "Balloon decor, Canada")]

base = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()

def rep(s, old, new, count=1):
    assert old in s, old[:80]
    return s.replace(old, new, count)

def wa_link(noun):
    return WA + quote(f'Hi Marcom Growth, I want a website for my {noun}.')

def industries(cur):
    cards = ''.join(
        f'<a class="ind{" on" if k == cur else ""}" href="{k}.html"><b>{html.escape(v["label"])}</b><span>{html.escape(v["title"])} &rarr;</span></a>'
        for k, v in T.items())
    h = 'We also build for' if cur else 'Built for businesses like yours'
    p = 'Every site is planned around how your customers actually buy.' if not cur else 'Same team, same street, different trades.'
    return f'<section class="sec inds"><div class="w"><div class="top"><h2>{h}</h2><p>{p}</p></div><div class="indg">{cards}</div></div></section>'

def trade_block(t):
    f = ''.join(f'<li><h3>{html.escape(a)}</h3><p>{html.escape(b)}</p></li>' for a, b in t['feats'])
    return (f'<section class="sec nich"><div class="w"><div class="top"><h2>What a {html.escape(t["noun"])} website needs</h2>'
            f'<p>{html.escape(t["sub"])}</p></div><ul class="nf">{f}</ul>'
            f'<div class="go l"><a class="btn" href="#finder">See my price</a><a class="btn gh" href="{wa_link(t["noun"])}">Ask on WhatsApp</a></div></div></section>')

work = ('<section class="sec work"><div class="w"><div class="top"><h2>Real businesses, live right now</h2>'
        '<p>Every shop on the street is a real client. Open any of them and look around.</p></div><div class="wg">'
        + ''.join(f'<a href="https://{d}" target="_blank" rel="noopener"><b>{html.escape(n)}</b><i>{d} &#8599;</i></a>' for n, d, k in CLIENTS)
        + '</div></div></section>')

finder = ('<div class="fd" id="finder"><div><h3>Not sure which plan?</h3><p>Two taps and we’ll show you the right one.</p></div>'
          '<div class="fq2"><p class="ql">What do you need most?</p><div class="ch" data-q="goal">'
          '<button type="button" data-v="web">More calls and bookings</button><button type="button" data-v="ecom">Sell products online</button><button type="button" data-v="seo">Show up on Google</button></div>'
          '<p class="ql">Where is your business today?</p><div class="ch" data-q="size">'
          '<button type="button" data-v="small">Just starting</button><button type="button" data-v="grow">Growing</button><button type="button" data-v="big">Established</button></div>'
          '<div id="fr" aria-live="polite"></div></div></div>')

FAQ_EXTRA = ('<details><summary>Do you work with businesses outside Texas?</summary><p>Yes. We work with clients across the US, Canada, the UK and Australia. Everything happens over WhatsApp, phone and email.</p></details>'
             '<details><summary>Do you just build the site, or help bring customers too?</summary><p>Both. Alongside the website we offer SEO to get you found on Google and an AI assistant that answers messages and missed calls so leads don’t slip away.</p></details>')

def build(key):
    t = T.get(key)
    s = base
    noun = t['noun'] if t else 'business'
    wl = wa_link(noun)
    if t:
        s = rep(s, '<title>Marcom Growth</title>', f'<title>{t["title"]} | Marcom Growth</title>')
        d = f'{t["title"]} from $250, plus SEO, AI automation and branding from Marcom Growth.'
        s = s.replace('content="Websites from $250, plus SEO, AI automation and branding from Marcom Growth."', f'content="{d}"')
        s = rep(s, '<meta property="og:title" content="Marcom Growth">', f'<meta property="og:title" content="{t["title"]} | Marcom Growth">')
        s = rep(s, 'data-trade=""', f'data-trade="{key}"')
        s = rep(s, 'Put your business on', f'Put your {t["h1w"]} business on')
    s = s.replace('content="#1b1547"', 'content="#000000"')
    s = rep(s, '<link rel="stylesheet" href="style.css">', f'<link rel="canonical" href="https://marcom-web.github.io/marcom-3d/{key + ".html" if t else ""}"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="extra.css">')
    # WhatsApp links say which trade the visitor came from
    s = s.replace(WA + 'Hi%20Marcom%20Growth%2C%20I%20want%20a%20website%20for%20my%20business.', wl)
    # hero: offer badge + trust chips
    s = rep(s, '<div id="hero"><h1>', '<div id="hero"><a class="deal" href="#pricing">Christmas prices: websites from <b>$250</b> <s>$599</s></a><h1>')
    if t:
        s = rep(s, '<p>The internet. We build your website, bring people to the door and keep you open 24/7.</p>', f'<p>{html.escape(t["sub"])}</p>')
    s = rep(s, 'Chat on WhatsApp</a></div></div>',
            'Chat on WhatsApp</a></div><ul class="trust"><li>See your design before we build</li><li>Unlimited design revisions</li><li>Built for phones first</li></ul></div>')
    # sections: trade block, work, industries
    after_services = (trade_block(t) if t else '') + work + industries(key if t else '')
    s = rep(s, '</div></div></section>\n<section class="sec soc">', '</div></div></section>\n' + after_services + '\n<section class="sec soc">')
    # finder above plans
    s = rep(s, '<div class="ph"><h2>Pick your spot</h2>', finder + '<div class="ph"><h2>Pick your spot</h2>')
    # faq
    s = rep(s, '<details><summary>What do AI and branding cost?</summary>', FAQ_EXTRA + '<details><summary>What do AI and branding cost?</summary>')
    # form: phone OR email, reassurance
    s = rep(s, '<label>Phone<input', '<label>Phone or WhatsApp<input')
    s = rep(s, '<label>Email<input', '<label>Email <small>(or just phone)</small><input')
    if t:
        s = rep(s, 'name="biz" autocomplete="organization">', f'name="biz" autocomplete="organization" placeholder="Your {html.escape(noun)}">')
    s = rep(s, '<button class="btn full" type="submit">Get my free quote</button>',
            '<button class="btn full" type="submit">Get my free quote</button><p class="full ok">Free and no obligation. We reply by WhatsApp, phone or email, whichever you prefer.</p>')
    # data for the finder
    s = rep(s, '<script src="config.js"></script>',
            f'<script>window.TRADE={json.dumps({"goal": t["goal"], "size": t["size"], "noun": noun} if t else {"noun": noun})}</script><script src="config.js"></script>')
    name = (key + '.html') if t else 'index.html'
    open(os.path.join(OUT, name), 'w', encoding='utf-8').write(s)

build('')
for k in T:
    build(k)

# ---------- CSS ----------
css = r"""
.deal{display:inline-flex;gap:8px;align-items:center;background:#fff;color:var(--ink);text-decoration:none;font-weight:600;font-size:16px;padding:8px 16px;border-radius:999px;margin-bottom:22px;box-shadow:0 10px 30px rgba(10,5,40,.35)}.deal b{color:#d93a0c}.deal s{color:var(--mu);font-weight:500}
.trust{list-style:none;padding:0;margin:22px auto 0;display:flex;gap:8px 22px;justify-content:center;flex-wrap:wrap;font-size:15px;font-weight:600}.trust li:before{content:"✓ ";color:var(--hot)}
.top{display:flex;justify-content:space-between;align-items:end;gap:30px;flex-wrap:wrap;margin-bottom:48px}.top p{max-width:28em;font-size:20px;color:#453c60}
.nich{background:var(--lil)}.nf{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.nf li{background:#fff;border-radius:30px;padding:30px}.nf h3{font-size:26px;margin-bottom:10px}.nf p{color:#453c60;font-size:17px}.go.l{justify-content:flex-start;margin-top:36px}
.wg{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.wg a{display:flex;flex-direction:column;gap:6px;text-decoration:none;border:2px solid #e4def3;border-radius:28px;padding:28px;transition:transform .25s,border-color .25s}.wg a:hover{transform:translateY(-6px);border-color:var(--hot)}.wg b{font:700 26px/1.1 var(--d);letter-spacing:-.03em}.wg span{color:var(--mu)}.wg i{font-style:normal;font-weight:700;color:#d93a0c;margin-top:14px}
.work{padding-top:0}.inds{background:var(--night);color:#fff}.inds .top p{color:#d9d3f0}.indg{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.ind{display:flex;flex-direction:column;gap:30px;justify-content:space-between;min-height:150px;padding:26px;border-radius:26px;background:#ffffff14;text-decoration:none;transition:background .25s,transform .25s}.ind:hover{background:#ffffff26;transform:translateY(-4px)}.ind b{font:700 26px/1.05 var(--d);letter-spacing:-.03em}.ind span{color:#d9d3f0;font-weight:600;font-size:16px}.ind.on{background:var(--hot);color:#1c0703}.ind.on span{color:#1c0703}
.fd{display:grid;grid-template-columns:.8fr 1.2fr;gap:30px;background:#fff;border-radius:34px;padding:clamp(24px,3vw,40px);margin-bottom:clamp(60px,7vw,100px)}.fd h3{font-size:clamp(30px,3vw,44px)}.fd>div>p{color:var(--mu);margin-top:10px}.ql{font-weight:700;margin:0 0 10px}.ch{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}.ch button{min-height:48px;padding:0 18px;border-radius:14px;border:2px solid #dcd5ee;background:#fff;font-weight:600;cursor:pointer}.ch button:hover{border-color:var(--night)}.ch [aria-pressed=true]{background:var(--night);border-color:var(--night);color:#fff}
#fr:empty{display:none}#fr{background:var(--lil);border-radius:24px;padding:24px}#fr h4{font:700 30px/1.1 var(--d);letter-spacing:-.03em;margin:0}#fr .am{font-size:48px;margin:12px 0}#fr ul{margin:0 0 18px;padding-left:20px;color:#453c60}#fr .go{justify-content:flex-start}
.sv{display:inline-block;background:#ffe3d8;color:#b3300b;font:700 14px Figtree;letter-spacing:0;padding:5px 10px;border-radius:999px;margin-left:8px;vertical-align:middle}
.ok{font-size:15px;color:var(--mu);text-align:center}label small{font-weight:500;color:var(--mu)}
@media(max-width:860px){.deal{font-size:14px;margin-bottom:14px}.trust{font-size:14px;gap:4px 14px;margin-top:14px}.nf,.wg{grid-template-columns:1fr}.indg{grid-template-columns:1fr 1fr}.ind{min-height:120px;padding:20px}.ind b{font-size:21px}.fd{grid-template-columns:1fr}.top p{font-size:18px}}
"""
css += '\n/* ===== theme: matches marcom-web.github.io (black, red-orange gradient, pill buttons) ===== */\n:root{--ink:#0D0D0D;--night:#000;--hot:#F2561F;--lil:#111;--mu:#a3a3a3;--coal:#111;--graphite:#1c1c1c;--line:rgba(255,255,255,.12);--grad:linear-gradient(95deg,#ED1C24 0%,#F25A22 38%,#F47B20 66%,#FFB547 100%)}\nhtml{background:#000}body{background:#000;color:#fff}\n.btn{border-radius:999px;background:var(--grad);color:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.18) inset,0 10px 30px -10px rgba(237,28,36,.9)}.btn:hover{background:var(--grad);transform:translateY(-3px);box-shadow:0 0 0 1px rgba(255,255,255,.25) inset,0 16px 40px -10px rgba(244,123,32,.95)}\n.btn.gh{background:#fff;color:var(--ink);box-shadow:0 0 0 4px rgba(255,255,255,.12)}.btn.gh:hover{background:#fff}\nheader.sc{background:rgba(8,8,8,.88);border-bottom:1px solid var(--line)}\n#stage{background-color:#000}#hero{background:radial-gradient(ellipse 70% 55% at 50% 30%,rgba(0,0,0,.6),transparent 75%),linear-gradient(rgba(0,0,0,.85),rgba(0,0,0,.6) 45%,rgba(0,0,0,.15) 72%,transparent 85%)}#hero h1{text-shadow:0 4px 30px rgba(0,0,0,.7)}#hero p{color:#fff;font-weight:500;text-shadow:0 2px 14px rgba(0,0,0,.9)}.trust{display:inline-flex;margin-left:auto;margin-right:auto;background:rgba(0,0,0,.6);border:1px solid var(--line);border-radius:999px;padding:10px 22px}#hero{display:flex;flex-direction:column;align-items:center}#hero .go{width:100%}#end{background:linear-gradient(transparent,rgba(0,0,0,.94) 62%)}#cap{border-radius:999px;color:var(--ink)}\n.row2 p,.top p{color:var(--mu)}.im img{box-shadow:0 40px 90px -30px rgba(237,28,36,.35)}\n.soc{background:var(--coal);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.lil{background:var(--coal)}.tabs{background:var(--graphite);border-radius:999px}.tabs button{color:#9a9a9a;border-radius:999px}.tabs [aria-selected=true]{background:var(--grad);color:#fff;box-shadow:0 8px 28px -8px rgba(237,28,36,.9)}\n.pc{background:var(--graphite);border:1px solid var(--line);color:#fff}.am s{color:#777}.ar button{background:var(--graphite);color:#fff;border-radius:50%}\n.st li:before{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}.st p{color:var(--mu)}\ndetails{border-color:rgba(255,255,255,.25)!important}summary:after{color:var(--hot)}details p{color:var(--mu)}\n.con{background-color:#000}.fm{color:var(--ink)}.fm .g{border-color:#e2e2e2}.fm .g:focus{border-color:var(--hot)}.ok{color:#6a6a6a}\nfooter{background:#000;border-top:1px solid var(--line)}\n.quick{background:var(--graphite);border:1px solid var(--line)}.quick a:last-child{background:var(--grad);color:#fff}\n.nich{background:var(--coal)}.nf li{background:var(--graphite);border:1px solid var(--line);transition:transform .4s,border-color .3s}.nf li:hover{transform:translateY(-8px);border-color:rgba(244,123,32,.6)}.nf p{color:var(--mu)}\n.work{background:#fff;color:var(--ink);border-radius:56px 56px 0 0;padding-top:clamp(90px,9vw,130px)}.work .top p{color:#5f5f5f}.wg a{background:#F4F3F1;border-color:transparent}.wg a:hover{border-color:var(--hot)}.wg i{color:#d93a0c}\n.inds{background:#000}.inds .top p{color:var(--mu)}.ind{background:var(--graphite);border:1px solid var(--line)}.ind:hover{background:#262626}.ind span{color:var(--mu)}.ind.on{background:var(--grad);color:#fff;border-color:transparent}.ind.on span{color:#fff}\n.fd{background:var(--graphite);border:1px solid var(--line)}.ch button{background:#111;border-color:#333;color:#fff;border-radius:999px}.ch button:hover{border-color:var(--hot)}.ch [aria-pressed=true]{background:#fff;border-color:#fff;color:var(--ink)}#fr{background:#111;border:1px solid var(--line)}#fr ul{color:var(--mu)}\n.sv{background:rgba(242,86,31,.16);color:#ff8a5c}.deal b{color:#ED1C24}\n@media(max-width:860px){header{background:linear-gradient(rgba(0,0,0,.9),transparent)}.bar nav,.op{background:#000}#hero{background:linear-gradient(rgba(0,0,0,.92),rgba(0,0,0,.75) 55%,rgba(0,0,0,.3) 75%,transparent 88%)}.trust{border-radius:20px;flex-direction:column;align-items:center;padding:10px 18px}.work{border-radius:36px 36px 0 0}}\n'
open(os.path.join(OUT, 'extra.css'), 'w', encoding='utf-8').write(css.strip()+'\n')

# ---------- JS ----------
js = open(os.path.join(OUT, 'site.js'), encoding='utf-8').read()
# savings badge on every plan
js = rep(js, '<p class="am">${$$(p[1])} <s>${$$(p[2])}</s></p>',
         '<p class="am">${$$(p[1])} <s>${$$(p[2])}</s><span class="sv">Save ${Math.round((1-p[1]/p[2])*100)}%</span></p>')
# phone OR email
js = rep(js, "if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(d.email)){er.textContent='Check the email address. It should look like name@company.com.';return}",
         "if(!d.email&&!d.phone){er.textContent='Add a phone number or an email so we can reply.';return}if(d.email&&!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(d.email)){er.textContent='Check the email address. It should look like name@company.com.';return}if(d.phone&&d.phone.replace(/\\D/g,'').length<7){er.textContent='Check the phone number, it looks too short.';return}")
js = rep(js, "Email: ${d.email}${d.phone?'\\nPhone: '+d.phone:''}", "${d.email?'Email: '+d.email:''}${d.phone?'\\nPhone: '+d.phone:''}")
# street film: no cross-fade between two camera positions (it caused double images); show one sharp frame, panned
# train-window feel: time-based glide, short smoothstep blend only around the frame swap, gentle bob while moving
js = rep(js, "put(a,-f*dx,1);if(f>.002)put(b,(1-f)*dx,f)}", "const bw=Math.max(0,Math.min(1,(f-.3)/.4)),bs=bw*bw*(3-2*bw);put(a,-f*dx,1);if(bs>.004)put(b,(1-f)*dx,bs)}")
js = rep(js, "let p=prog(),cap=-1;const step=()=>{requestAnimationFrame(step);", "let p=prog(),cap=-1,lt=0,BOB=0;const step=ts=>{requestAnimationFrame(step);const dt=Math.min(64,ts-(lt||ts))||16;lt=ts;")
js = rep(js, "p+=calm?t-p:(t-p)*.14;if(Math.abs(t-p)<.0002)p=t;", "const vel=Math.abs(t-p);p+=calm?t-p:(t-p)*(1-Math.exp(-dt/300));if(Math.abs(t-p)<.00003)p=t;")
js = rep(js, "N=56,", "ST=1,N=56,")  # original 56 frames already in the repo: no image upload needed
# keep overlays (end card, route) updating after the camera stops at the last frame
js = rep(js, "if(!dirty&&Math.abs(x-drawn)<.004)return;", "if(!dirty&&Math.abs(x-drawn)<.004&&Math.abs(p-LP)<.0003)return;LP=p;")
js = rep(js, "let DW=1;", "let DW=1,LP=-1;")
js = rep(js, "const d=Math.min(devicePixelRatio,1.5);", "const d=Math.min(devicePixelRatio,1.5,1500/Math.max(1,cv.clientWidth),860/Math.max(1,cv.clientHeight));")
js = rep(js, "fsrc=i=>`${dir}-${String(i).padStart(3,'0')}.webp`", "fsrc=i=>`${dir}-${String(i*ST).padStart(3,'0')}.webp`")
# price finder (runs inside the same block, so it can use Pp, $, prices, track)
finder_js = r"""
const TR=window.TRADE||{},PICK={web:{small:0,grow:2,big:3},ecom:{small:0,grow:1,big:2},seo:{small:0,grow:1,big:2}},SVN={web:'Website',ecom:'Online store',seo:'SEO'},ans={goal:TR.goal,size:TR.size};
const fshow=()=>{all('.ch').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',ans[g.dataset.q]===b.dataset.v)));const fr=$('fr');if(!ans.goal||!ans.size){fr.innerHTML='';return}
 const p=Pp[ans.goal][PICK[ans.goal][ans.size]],w='https://wa.me/12148964237?text='+encodeURIComponent(`Hi Marcom Growth, I'm interested in the ${SVN[ans.goal]} ${p[0]} plan ($${p[1]}) for my ${TR.noun||'business'}.`);
 fr.innerHTML=`<h4></h4><p class="am">${$$(p[1])} <s>${$$(p[2])}</s><span class="sv">Save ${Math.round((1-p[1]/p[2])*100)}%</span></p><ul>${p[4].slice(0,4).map(x=>'<li></li>').join('')}</ul><div class="go"><a class="btn" href="#contact">Get this plan</a><a class="btn gh" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`;
 fr.querySelector('h4').textContent=`Your best fit: ${SVN[ans.goal]} ${p[0]}`;fr.querySelectorAll('li').forEach((l,i)=>l.textContent=p[4][i]);fr.querySelector('.gh').href=w;
 fr.querySelector('.btn').onclick=()=>{$('sv').value=SVN[ans.goal];$('ms').value=`I'm interested in the ${p[0]} plan.`;track('plan_chosen',{plan:ans.goal+' '+p[0],from:'finder'})};prices(ans.goal)};
all('.ch').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;ans[g.dataset.q]=b.dataset.v;fshow()});if(TR.goal)fshow();
"""
assert js.rstrip().endswith('}')
js = js.rstrip()[:-1] + finder_js + '}\n'
open(os.path.join(OUT, 'site.js'), 'w', encoding='utf-8').write(js)
print('built', OUT)

# =================== v3: wow layer ===================
TRADES_LINE = ' <i>&#10022;</i> '.join(['Cleaning', 'Locksmiths', 'Restaurants', 'Online stores', 'Painters', 'Property', 'Home repair', 'Events and decor'])
STOPS = [("Beyond Vision", .021), ("Festive Events", .175), ("Party Bus", .33), ("Home Heroes", .484), ("Al-Quraysh", .639), ("Balloon Decor", .793), ("Your spot", 1)]
route = '<div id="route" aria-hidden="true"><div class="rl"><b id="rf"></b>' + ''.join(
    f'<span class="rs{" me" if n == "Your spot" else ""}" style="left:{u*100:.1f}%" data-u="{u}"><em>{n}</em></span>' for n, u in STOPS) + '<i id="rt"></i></div></div>'
curtain = ('<div id="pl" aria-hidden="true"><div class="pd l"></div><div class="pd r"></div><div class="pc2"><img src="logo.png" alt="" width="150">'
           '<p>Opening the street</p><div class="pb"><b id="pbf"></b></div></div></div>')
marquee = f'<div class="mq" aria-hidden="true"><div><span>{TRADES_LINE} <i>&#10022;</i> </span><span>{TRADES_LINE} <i>&#10022;</i> </span></div></div>'
endui = ('<div id="end"><h2 id="eh">This spot is yours</h2><p class="ey">Type your business name and watch it go up on the street.</p>'
         '<div class="nm"><input id="bn" maxlength="26" placeholder="Your business name" autocomplete="organization" aria-label="Your business name">'
         '<a class="btn" href="#contact">Claim it, from $250</a></div></div>')
for fn in ['index.html'] + [k + '.html' for k in T]:
    path = os.path.join(OUT, fn); s = open(path, encoding='utf-8').read()
    s = rep(s, 'busiest street in the world', '<span class="gt">busiest street</span> in the world')
    s = rep(s, '<div id="end"><h2>This spot is yours</h2><div class="go"><a class="btn" href="#contact">Claim it, from $250</a></div></div>', endui)
    s = rep(s, '<canvas id="cv" aria-hidden="true"></canvas>', '<canvas id="cv" aria-hidden="true"></canvas>' + route + curtain)
    s = rep(s, '<section class="sec" id="services">', marquee + '<section class="sec" id="services">')
    open(path, 'w', encoding='utf-8').write(s)

wow_css = r'''
/* ===== v3 wow layer ===== */
.gt{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none}
#pl{position:absolute;inset:0;z-index:30;pointer-events:none}#pl .pd{position:absolute;top:0;bottom:0;width:50.5%;background:#000;transition:transform 1.1s cubic-bezier(.77,0,.18,1)}#pl .l{left:0}#pl .r{right:0}
#pl .pc2{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .4s}#pl p{margin:0;color:#a3a3a3;font-weight:600;letter-spacing:.02em}.pb{width:min(260px,60vw);height:4px;border-radius:9px;background:#222;overflow:hidden}.pb b{display:block;height:100%;width:0;background:var(--grad);transition:width .3s}
#pl.go .l{transform:translateX(-101%)}#pl.go .r{transform:translateX(101%)}#pl.go .pc2{opacity:0}#pl.gone{display:none}
#route{position:absolute;top:96px;left:50%;transform:translateX(-50%);width:min(760px,82vw);z-index:5;transition:opacity .4s;opacity:0}.rl{position:relative;height:4px;border-radius:9px;background:rgba(255,255,255,.22)}#rf{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:var(--grad);width:0}
.rs{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#2a2a2a;border:2px solid rgba(255,255,255,.6);transition:background .3s,transform .3s}.rs.on{background:#F47B20;border-color:#fff;transform:scale(1.25)}.rs.me{width:16px;height:16px;margin:-8px 0 0 -8px;border-color:#FFB547}
.rs em{position:absolute;top:16px;left:50%;transform:translateX(-50%);font:600 12px/1 Figtree,sans-serif;font-style:normal;white-space:nowrap;color:rgba(255,255,255,.75);text-shadow:0 1px 6px #000}.rs.on em{color:#fff}
#rt{position:absolute;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(244,123,32,.45),0 0 24px 6px rgba(244,123,32,.7);left:0}
#end{top:0;bottom:auto;padding:104px 24px 70px;background:linear-gradient(rgba(0,0,0,.88) 55%,transparent)}#end h2{font-size:clamp(28px,3.6vw,52px);text-shadow:0 4px 24px rgba(0,0,0,.6)}.ey{margin:8px 0 18px;color:#e6e6e6;font-weight:500}
.nm{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.nm input{height:56px;width:min(340px,100%);border-radius:999px;border:2px solid rgba(255,255,255,.3);background:rgba(0,0,0,.7);color:#fff;font:600 17px Figtree,sans-serif;padding:0 24px;outline:none}.nm input:focus{border-color:#F47B20;box-shadow:0 0 0 5px rgba(244,123,32,.25)}.nm input::placeholder{color:#9a9a9a}
.mq{overflow:hidden;background:var(--grad);color:#0D0D0D;padding:18px 0;transform:rotate(-1.2deg);margin:-14px 0 0;position:relative;z-index:2}.mq>div{display:flex;width:max-content;animation:mq 38s linear infinite}.mq span{font:800 clamp(24px,3vw,40px)/1 var(--d);letter-spacing:-.03em;white-space:nowrap;padding-right:.5em}.mq i{font-style:normal;color:#fff;margin:0 .35em}@keyframes mq{to{transform:translateX(-50%)}}
.rv{opacity:0;transform:translateY(34px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}.rv.in{opacity:1;transform:none}
.nf li,.ind,.wg a,.fd{position:relative;overflow:hidden}.nf li:after,.ind:after,.wg a:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(360px circle at var(--mx,50%) var(--my,50%),rgba(244,123,32,.22),transparent 60%)}.nf li:hover:after,.ind:hover:after,.wg a:hover:after{opacity:1}
@media(max-width:860px){#route{top:84px;width:86vw}.rs em{display:none}.rs.me em{display:block;font-size:11px;left:auto;right:-4px;transform:none}#end{padding:84px 16px 50px}.nm input{height:52px}.ey{font-size:15px}}
@media(prefers-reduced-motion:reduce){.mq>div{animation:none}.rv{opacity:1;transform:none}#pl{display:none}}
'''
open(os.path.join(OUT, 'extra.css'), 'a', encoding='utf-8').write(wow_css+'\n/* ===== mobile polish ===== */\nhtml,body{overflow-x:clip}\n@media(max-width:600px){.pc .am{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px}.pc .sv,#fr .sv{margin-left:0}.ind span{font-size:14px}.ind{gap:18px}.top{margin-bottom:30px}.nf li{padding:24px}.nf h3{font-size:23px}.wg a{padding:22px}.wg b{font-size:22px}.fd{padding:22px;border-radius:26px}.ch button{min-height:44px;padding:0 14px;font-size:15px}#fr .am{font-size:40px}#fr .go .btn{flex:1 1 100%;justify-content:center}.mq{padding:14px 0}.deal{font-size:13px;padding:7px 13px}}\n@media(max-width:380px){.indg{grid-template-columns:1fr}.ind{min-height:0;flex-direction:row;align-items:center}.trust{font-size:13px}}\n')

js = open(os.path.join(OUT, 'site.js'), encoding='utf-8').read()
# business name on the empty shop's screen, drawn into the street canvas
js = rep(js, "let p=prog(),cap=-1,", r"""let NM='',SK='',SC=null;const sign=x=>{if(!NM||x<N-1.7)return;const g=im[N-1];if(!g)return;const k=Math.max(W/g.naturalWidth,H/g.naturalHeight)*1.075,w=g.naturalWidth*k,h=g.naturalHeight*k,dx=w/1.075/19.3*(37/(N-1)),i=Math.floor(x),f=x-i,sh=i>=N-1?0:(1-f)*dx,X=(W-w)/2+(port?(w-W)*.065:0)+sh,Y=(H-h)*(port?.62:.42);
 const vl=Math.round((-X/k)/8)*8,vr=Math.round(((W-X)/k)/8)*8,key=NM+'|'+vl+'|'+vr;if(key!==SK){SK=key;const ox=416,oy=376,ow=360,oh=196;SC=SC||document.createElement('canvas');SC.width=ow;SC.height=oh;const o=SC.getContext('2d'),gr=o.createLinearGradient(424-ox,368-oy,776-ox,578-oy);gr.addColorStop(0,'rgb(237,88,70)');gr.addColorStop(1,'rgb(235,176,121)');o.fillStyle=gr;o.filter='blur(5px)';o.fillRect(22,26,ow-44,oh-52);o.filter='none';
  const L0=Math.max(436,vl+24),R0=Math.min(766,vr-24),mw=(R0-L0)*.88,cx=(L0+R0)/2-ox,ws=NM.split(/\s+/);let fs=64,L=[NM];const fit=()=>{o.font=`800 ${fs}px Bricolage,system-ui,sans-serif`;return Math.max(...L.map(l=>o.measureText(l).width))};
  if(fit()>mw&&ws.length>1){let best=[NM],bw=1e9;for(let j=1;j<ws.length;j++){L=[ws.slice(0,j).join(' '),ws.slice(j).join(' ')];const m=fit();if(m<bw){bw=m;best=L}}L=best}while(fit()>mw&&fs>12)fs*=.92;
  const lh=fs*1.02,ty=oh/2-(L.length*lh)/2+lh*.5-14;o.textAlign='center';o.textBaseline='middle';o.fillStyle='#fff6ef';o.shadowColor='rgba(120,20,0,.35)';o.shadowBlur=10;L.forEach((l,j)=>o.fillText(l,cx,ty+j*lh));o.shadowBlur=0;o.font='600 15px Figtree,system-ui,sans-serif';o.fillStyle='rgba(255,246,239,.9)';o.fillText('Now open, 24/7',cx,ty+(L.length-1)*lh+lh*.5+22)}
 c.globalAlpha=Math.min(1,(x-(N-1.7))/.6);c.drawImage(SC,X+416*k,Y+376*k,360*k,196*k);c.globalAlpha=1};
let p=prog(),cap=-1,""")
js = rep(js, "c.globalAlpha=1;\n", "c.globalAlpha=1;sign(x);route(u,on0());\n")
js = rep(js, "const prog=()=>", r"""const rf=$('rf'),rt=$('rt'),rss=all('.rs'),on0=()=>p>.09&&p<.97,route=(u,v)=>{$('route').style.opacity=v?1:0;rf.style.width=u*100+'%';rt.style.left=u*100+'%';rss.forEach(s=>s.classList.toggle('on',u>=+s.dataset.u-.012))};
const prog=()=>""")
wow_js = r"""
/* name on the street */
const bn=$('bn'),eh=$('eh');let tried=false;bn.addEventListener('input',()=>{NM=bn.value.trim().slice(0,26);dirty=true;eh.textContent=NM?`${NM} is open for business`:'This spot is yours';const bz=document.querySelector('[name=biz]');if(bz)bz.value=NM;if(NM&&!tried){tried=true;track('name_on_street')}});
/* curtain intro */
const pl=$('pl'),pbf=$('pbf');let seen=false;try{seen=sessionStorage.pl==='1';sessionStorage.pl='1'}catch(e){}
if(calm||seen||scrollY>200)pl.classList.add('gone');else{const t0=performance.now(),tick=()=>{const n=im.filter(Boolean).length,r=Math.min(1,n/24);pbf.style.width=r*100+'%';if(r>=1||performance.now()-t0>2600){pl.classList.add('go');setTimeout(()=>pl.classList.add('gone'),1300)}else requestAnimationFrame(tick)};tick()}
/* reveal on scroll + card spotlight */
if('IntersectionObserver'in window&&!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 all('.sec .top,.row2,.nf li,.wg a,.ind,.st li,.fd,details,.tiles>*').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)})}
document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.nf li,.ind,.wg a');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true});
"""
js = js.rstrip()[:-1] + wow_js + '}\n'
open(os.path.join(OUT, 'site.js'), 'w', encoding='utf-8').write(js)
print('wow layer added')

# ---- live on the main domain ----
import glob
for f in glob.glob(os.path.join(OUT, '*.html')):
    t = open(f, encoding='utf-8').read().replace('https://marcom-web.github.io/marcom-3d/', 'https://marcom-web.github.io/')
    open(f, 'w', encoding='utf-8').write(t)
for keep in ['brief.html', 'favicon.ico']:  # pages/files from the old site that people still open
    p = os.path.join(ROOT, 'public', keep)
    if os.path.exists(p): shutil.copy(p, OUT)
shutil.rmtree(_tmp, ignore_errors=True)
print('dist ready:', len(os.listdir(OUT)), 'files')
