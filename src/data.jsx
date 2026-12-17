// All site content lives here, so copy, prices and links can be edited in one place.

export const SITE = {
  // The site's public address (used for Google: canonical links, sitemap, social previews).
  // Set VITE_SITE_URL in .env (e.g. https://web.marcomgrowth.com/) when it moves to its own domain.
  url: (import.meta.env.VITE_SITE_URL || 'https://marcom-web.github.io/').replace(/\/?$/, '/'),
  phone: '+12818052090',
  phoneLabel: '+1 (281) 805 2090',
  whatsapp: '12148964237',
  whatsappLabel: '+1 (214) 896 4237',
  email: 'sales@marcomgrowth.com',
  instagram: 'https://www.instagram.com/marcomgrowthllc',
  instagramLabel: '@marcomgrowthllc',
  facebook: 'https://www.facebook.com/marcomgrowth',
  web: 'https://marcomgrowth.com',
  city: 'Richmond, Texas',
  // Google Apps Script web app that receives every form enquiry.
  // Set VITE_LEADS_URL in .env to point the forms somewhere else.
  leadsUrl:
    import.meta.env.VITE_LEADS_URL ||
    'https://script.google.com/macros/s/AKfycbxtE2lOUd-QyVFzR4cw4LbeoNDu6DwC1L6j1IqD0jtoxsXU-BFloOtqiNPrSubJ8Fqd2g/exec',
};

/** WhatsApp link with a prefilled message. */
export const waLink = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
export const waHello = (noun = 'business') => waLink(`Hi Marcom Growth, I want a website for my ${noun}.`);

// ---------- industry pages (each one is prerendered as /<key>.html) ----------
export const TRADES = {
  cleaning: { label: 'Cleaning', noun: 'cleaning business', h1w: 'cleaning', title: 'Cleaning websites',
    sub: 'People search “cleaners near me” every day. We build the site that turns those searches into booked cleans.',
    feats: [['Instant quote form', 'Customers pick rooms, size and how often, so you get the details before you call back.'],
      ['Online booking', 'Let customers book a one-off or regular clean without the back and forth.'],
      ['Service area pages', 'A page for each neighborhood you cover, so locals find you on Google.'],
      ['Before and after gallery', 'Show your best work. Photos sell cleans better than words.']],
    goal: 'web', size: 'grow', work: 'cleaning' },
  events: { label: 'Events and decor', noun: 'event business', h1w: 'event', title: 'Event websites',
    sub: 'Couples and party planners judge you by your photos. We build a site that shows them off and fills your calendar.',
    feats: [['Portfolio of past events', 'Big, fast-loading galleries sorted by event type.'],
      ['Package pages', 'Clear packages and starting prices so the right clients reach out.'],
      ['Inquiry form', 'Date, guest count, venue and budget in one message, ready to quote.'],
      ['Instagram on your site', 'Your reels and posts linked in, so your site and socials work together.']],
    goal: 'web', size: 'grow', work: 'events' },
  'home-repair': { label: 'Home repair', noun: 'repair business', h1w: 'repair', title: 'Home repair websites',
    sub: 'When something breaks, people call the first business they trust. We make that business yours.',
    feats: [['Call button on every screen', 'One tap from any page to your phone.'],
      ['A page for every job', 'Plumbing, drywall, fencing and the rest, each one findable on Google.'],
      ['Quote request form', 'Customers describe the job so you can price it fast.'],
      ['Missed-call replies', 'Our AI assistant texts back when you are on a job and can’t pick up.']],
    goal: 'web', size: 'grow', work: 'trades' },
  locksmith: { label: 'Locksmith', noun: 'locksmith business', h1w: 'locksmith', title: 'Locksmith websites',
    sub: 'Locked-out customers call the first number they see. We put yours at the top and keep the line answered.',
    feats: [['Big tap-to-call button', 'Always on screen, because nobody locked out wants to fill a form.'],
      ['Emergency message up top', 'Show your hours and response area the moment the page opens.'],
      ['Service area pages', 'Rank in every town and neighborhood you drive to.'],
      ['Missed-call replies', 'Our AI assistant texts back instantly when you can’t answer.']],
    goal: 'seo', size: 'small', work: 'trades' },
  'online-store': { label: 'Online store', noun: 'online business', h1w: 'online', title: 'Online stores',
    sub: 'Sell day and night without a shop rent. We build the store, set up payments and help people find it.',
    feats: [['Secure checkout', 'Card payments and the gateways your customers already use.'],
      ['Easy product management', 'Add products, prices and stock yourself from a simple admin.'],
      ['Discount codes and offers', 'Run sales for holidays and new customers.'],
      ['Fast on phones', 'Most shoppers buy on their phone, so we design for it first.']],
    goal: 'ecom', size: 'small', work: 'stores' },
  painting: { label: 'Painting', noun: 'painting business', h1w: 'painting', title: 'Painting websites',
    sub: 'Homeowners hire painters they can picture in their own house. We build a site full of your best work.',
    feats: [['Project gallery', 'Interior, exterior and commercial jobs shown room by room.'],
      ['Free estimate form', 'Room count, surfaces and timing, sent straight to you.'],
      ['Service pages', 'A page for each service you offer, each one findable on Google.'],
      ['Service area pages', 'Show up when people nearby search for a painter.']],
    goal: 'web', size: 'grow', work: 'trades' },
  property: { label: 'Property', noun: 'property business', h1w: 'property', title: 'Property websites',
    sub: 'Buyers and tenants start their search online. We build the site that makes your listings the ones they enquire about.',
    feats: [['Listing pages', 'Photos, details and a map for every property.'],
      ['Enquiry on every listing', 'One form per property, so you know exactly what they want.'],
      ['Easy updates', 'Add and remove listings yourself from a simple admin.'],
      ['Area pages', 'Rank for the neighborhoods and cities you work in.']],
    goal: 'web', size: 'big', work: 'property' },
  restaurant: { label: 'Restaurants and food', noun: 'food business', h1w: 'food', title: 'Restaurant websites',
    sub: 'Hungry people decide in seconds. We build a site with your menu, photos and order button front and center.',
    feats: [['Menu you can update', 'Change dishes and prices yourself, no waiting on anyone.'],
      ['Order and reservation buttons', 'Link your delivery apps or take bookings direct.'],
      ['Map, hours and call button', 'Everything someone needs to show up tonight.'],
      ['Food photo gallery', 'Make them hungry before they arrive.']],
    goal: 'web', size: 'small', work: 'all' },
};

// ---------- the globe hero ----------
// Marcom HQ and where each client is, for the arcs, pins and cards on the globe.
// [lat, lon, short tag shown on the map (empty = pin only), country]. Clients with no city are left off.
export const HOME = { lat: 29.58, lon: -95.76, label: "Marcom · Richmond, TX" };
const GEO = {
  nycbus: [40.71, -74.0, "New York", "US"], festive: [40.8, -74.48, "New Jersey", "US"], yourhomesoclean: [40.3, -74.73, "", "US"],
  meraki: [39.37, -76.97, "Maryland", "US"], hdhomecare: [44.57, -68.8, "Maine", "US"], pauls: [26.24, -80.12, "Pompano Beach", "US"],
  clearo: [40.16, -83.08, "Columbus area, OH", "US"], madmax: [39.96, -83.0, "", "US"], hallow: [41.51, -87.97, "Chicago area, IL", "US"],
  mcneese: [34.73, -86.59, "Huntsville", "US"], kimwell: [32.75, -97.33, "Fort Worth", "US"], elcandado: [31.76, -106.49, "El Paso", "US"],
  luxuryballoon: [49.28, -123.12, "Vancouver", "CA"], alquraysh: [52.57, -0.24, "Peterborough", "UK"],
  handy: [-31.95, 115.86, "Perth", "AU"], perthproperty: [-31.95, 115.86, "", "AU"], scotty: [-27.47, 153.03, "Brisbane", "AU"],
  beyond: [-33.87, 151.21, "Sydney", "AU"], dansfurry: [-27.56, 153.26, "", "AU"],
};

// ---------- services ----------
export const SERVICES = [
  { img: 's-w', alt: 'A client website glowing as a shop window', h: 'Websites and online stores',
    p: 'Websites and online stores designed around your brand, fast on every phone, with a call or booking button always in reach.',
    cta: 'Website prices', href: '#pricing', tab: 'web' },
  { img: 's-seo', alt: 'A map pin above a shop in the city', h: 'Found first on Google',
    p: 'SEO that puts you on the map when someone nearby searches for what you do, with a report every month.',
    cta: 'SEO prices', href: '#pricing', tab: 'seo' },
  { img: 's-ai', alt: 'A neon open 24/7 sign on brick', h: 'An AI assistant that never sleeps',
    p: 'An AI assistant that answers messages, replies to missed calls and books customers in, day and night.',
    cta: 'Ask about AI', href: '#contact', pick: 'AI automation' },
  { img: 's-br', alt: 'Branded bag, cup and cards', h: 'A brand people remember',
    p: 'Logo, cards, packaging and social posts that look like one business, everywhere people meet you.',
    cta: 'Design my brand', href: '#contact', pick: 'Graphic design' },
];

// ---------- portfolio ----------
export const CATS = {
  cleaning: { label: 'Cleaning', h: '#3BA7FF' },
  trades: { label: 'Home services & trades', h: '#F47B20' },
  property: { label: 'Property & building', h: '#8C6BFF' },
  events: { label: 'Events & hospitality', h: '#FF4FA3' },
  health: { label: 'Health, fitness & pets', h: '#21C47B' },
  pro: { label: 'Professional services', h: '#2D6BFF' },
  stores: { label: 'Online stores', h: '#ED1C24' },
};

// What each client does and what their site is for, shown in the portfolio popup.
const ABOUT = {
  clearo: { kind: 'Business website', desc: 'House cleaning company serving Powell, Dublin and Worthington, Ohio. The site presents their vetted, insured cleaners and 100% guarantee, and lets visitors get a cleaning price online in minutes.' },
  pauls: { kind: 'Business website', desc: 'Cleaning company in Pompano Beach, Florida. The site showcases their carpet cleaning, deep cleaning and pressure washing services and makes it easy to get in touch for a quote.' },
  hdhomecare: { kind: 'Business website', desc: 'Home care and cleaning business in Bucksport, Maine. The site explains their house cleaning, deep cleaning and residential services for local homeowners.' },
  yourhomesoclean: { kind: 'Business website', desc: 'House and office cleaning company around Lawrence Township, New Jersey. The site covers regular house cleaning and move-in / move-out cleans, and is available in English and Lithuanian.' },
  handy: { kind: 'Business website', desc: 'Handyman service across Perth covering repairs, painting, doors, walls, bathrooms and decking. Visitors send their whole job list and get one written quote, backed by a 5.0 rating from 168 reviews.' },
  meraki: { kind: 'Business website', desc: 'Flooring and remodeling company in Sykesville, Maryland. The site presents hardwood, vinyl, carpet and tile installation alongside bathroom remodeling.' },
  scotty: { kind: 'Business website', desc: 'House painting business serving North and East Brisbane. The site introduces their painting services and shows off recently completed projects.' },
  elcandado: { kind: 'Business website', desc: '24/7 locksmith in El Paso, Texas. The site covers residential, commercial and automotive locksmith services so customers can find help fast.' },
  mcneese: { kind: 'Business website', desc: 'Property inspection specialists in Huntsville, Alabama. The site explains their home inspection services and helps buyers book an inspection.' },
  beyond: { kind: 'Business website', desc: 'Sydney building designers creating new homes, duplexes, granny flats, NDIS housing and commercial spaces. The site walks clients from concept through to council approval.' },
  perthproperty: { kind: 'Business website', desc: "Buyer's agent and property adviser in Perth, Western Australia. The site presents their expert help for people buying property in Perth." },
  smarter: { kind: 'Business website', desc: 'Subscription legal service for Australian builders, covering contracts, disputes and compliance for a fixed monthly fee. The site explains the plans and how builders can sign up.' },
  nycbus: { kind: 'Business website', desc: 'Party bus and limo company in New York. The site promotes luxury party buses, limos and group shuttles for corporate events, conferences and celebrations.' },
  festive: { kind: 'Business website', desc: 'Event decor business in Morristown, New Jersey. The site shows off balloon garlands, balloon backdrops and custom event installations.' },
  luxuryballoon: { kind: 'Business website', desc: 'Balloon decor studio in Vancouver, BC. The site features organic garlands, balloon backdrops and corporate event installations.' },
  hallow: { kind: 'Business website', desc: 'Mental health and psychiatry practice in New Lenox, Illinois. The site introduces their compassionate, affordable care for anxiety and depression and helps patients schedule an appointment.' },
  madmax: { kind: 'Business website', desc: 'MMA gym in Columbus, Ohio led by undefeated pro fighter Max Metzgar. The site covers adult MMA, kids martial arts and personal training, with a free orientation to get started.' },
  dansfurry: { kind: 'Business website', desc: "Dog grooming and pet care in Thornlands, Queensland. The site presents full grooms, dog washes and spa packages and invites owners to book their pet's session." },
  kimwell: { kind: 'Business website', desc: 'Business formation experts in Fort Worth, Texas. The site explains their LLC formation, EIN registration and business setup support for new entrepreneurs.' },
  tsystems: { kind: 'Business website', desc: 'IT services company in Australia. The site introduces the business and its core IT services as a trusted technology partner.' },
  weuno: { kind: 'Business website', desc: 'UK software and AI development company building custom platforms, AI products, automation and scalable digital systems for growing businesses.' },
  alquraysh: { kind: 'Online store', desc: 'Halal supermarket on Lincoln Road, Peterborough. The store offers halal meat cut daily, Asian groceries, fruit and veg, with local delivery, open 7 days a week.' },
  powerplus: { kind: 'Online store', desc: 'Herbal wellness brand with an online store, positioned as premium but accessible. The store presents their herbal products to shoppers.' },
};

// [category, url, image base name, business name, location]
export const WORK = [
  ['cleaning', 'https://clearocleaningsolutions.com', 'clearo', 'Clearo Cleaning Solutions', 'Powell & Dublin, Ohio'],
  ['cleaning', 'https://paulscleaningservices.com', 'pauls', "Paul's Cleaning Services", 'Pompano Beach, Florida'],
  ['cleaning', 'https://hdhomecarecleaning.com', 'hdhomecare', 'H&D Home Care & Cleaning', 'Bucksport, Maine'],
  ['cleaning', 'https://yourhomesoclean.com', 'yourhomesoclean', 'Your Home So Clean', 'Lawrence Township, New Jersey'],
  ['trades', 'https://handyhomeheroes.services', 'handy', 'Handy Home Heroes', 'Perth, Australia'],
  ['trades', 'https://merakifloors.net', 'meraki', 'Meraki Floors & Remodeling', 'Sykesville, Maryland'],
  ['trades', 'https://scottyhartaspainting.com.au', 'scotty', 'Scotty Hartas Painting', 'Brisbane, Australia'],
  ['trades', 'https://elcandadolocksmithiii.com', 'elcandado', 'El Candado Locksmith', 'El Paso, Texas'],
  ['trades', 'https://mcneesehomeinspections.com', 'mcneese', 'McNeese Home Inspections', 'Huntsville, Alabama'],
  ['property', 'https://beyondvisiondesign.com.au', 'beyond', 'Beyond Vision Design', 'Sydney, Australia'],
  ['property', 'https://perthpropertyadviser.com.au', 'perthproperty', 'Perth Property Adviser', 'Perth, Australia'],
  ['property', 'https://smarterbuilder.com.au', 'smarter', 'Smarter Builder', 'Australia'],
  ['events', 'https://nycultimatepartybus.com', 'nycbus', 'NYC Ultimate Party Bus', 'New York, USA'],
  ['events', 'https://festiveeventsbynatalya.com', 'festive', 'Festive Events by Natalya', 'New Jersey, USA'],
  ['events', 'https://luxuryballoondecor.ca', 'luxuryballoon', 'Luxury Balloon Decor', 'Vancouver, Canada'],
  ['health', 'https://hallowhealthservices.com', 'hallow', 'Hallow Health & Psychiatric Services', 'New Lenox, Illinois'],
  ['health', 'https://madmaxacademymma.com', 'madmax', 'Mad Max Academy', 'Columbus, Ohio'],
  ['health', 'https://dansfurrykids.com', 'dansfurry', "Dan's Furry Kids", 'Thornlands, Australia'],
  ['pro', 'https://kimwelltaxservices.com', 'kimwell', 'Kimwell Tax Services', 'Fort Worth, Texas'],
  ['pro', 'https://tsystems.com.au', 'tsystems', 'T Systems', 'Australia'],
  ['pro', 'https://weuno.com', 'weuno', 'WeUno', 'Software & AI development · United Kingdom'],
  ['stores', 'https://alqurayshsupermarket.com', 'alquraysh', 'Al-Quraysh Supermarket', 'Peterborough, UK'],
  ['stores', 'https://powerplusherbal.com', 'powerplus', 'Power Plus Herbal', 'Herbal wellness store'],
].map(([n, url, img, name, loc]) => ({ n, url, img, name, loc, ...ABOUT[img], geo: GEO[img] || null }));

/** Clients with a city on the map; US ones in the order their pins drop. */
export const MAPPED = WORK.filter((w) => w.geo);
export const US = ["nycbus", "festive", "yourhomesoclean", "meraki", "hdhomecare", "pauls", "clearo", "madmax", "hallow", "mcneese", "kimwell", "elcandado"]
  .map((k) => WORK.find((w) => w.img === k));
/** Every other client (Canada, the UK, Australia and online), shown in the row under the globe. */
/** The globe grid shows the first 8 US clients; this row under it shows everyone else. */
export const GRID = 8;
export const ABROAD = [...US.slice(GRID), ...WORK.filter((w) => !US.includes(w))];
/** Short city for a card, e.g. "New York, USA" -> "New York". */
export const city = (w) => w.loc.replace(/, (USA|Ohio|Florida|Maine|New Jersey|Maryland|Texas|Alabama|Illinois)$/, (m, st) => ({ USA: "", Ohio: ", OH", Florida: ", FL", Maine: ", ME", "New Jersey": ", NJ", Maryland: ", MD", Texas: ", TX", Alabama: ", AL", Illinois: ", IL" })[st]);

// ---------- pricing ----------
// plan: [name, sale price, regular price, tagline, features]
export const PRICING = {
  web: { label: 'Website', plans: [
    ['Basic', 250, 599, 'Get online, fast', ['2 homepage design concepts', '5 custom inner pages', 'Contact page with Google Map', 'Mobile-friendly on every device', 'Works in all major browsers', 'SEO-friendly code and sitemap', 'Search engine submission', 'Fast load times', 'Unlimited design revisions']],
    ['Startup', 449, 2249, 'Room to grow', ['3 homepage design concepts', '10 custom inner pages', 'Everything in Basic', 'Newsletter sign-up form', 'Easy-edit admin panel (CMS)', 'Multi-language option', 'Scroll animations', 'Google Analytics setup', 'Up to 10 business email addresses']],
    ['Professional', 629, 3149, 'Built to book clients', ['4 homepage design concepts', '15 custom inner pages', 'Everything in Startup', 'Online appointment booking', 'Quote and purchase request forms', 'Google Search Console setup', '60 days of free maintenance']],
    ['Business', 899, 4499, 'Content-led growth', ['4 homepage design concepts', '25 custom inner pages', 'Everything in Professional', 'Unlimited blog and article pages', 'Multiple payment gateways', 'Downloadable eBooks, PDFs and videos', '90 days of free maintenance']],
    ['Business Plus', 1199, 5999, 'Website plus online shop', ['4 homepage design concepts', '40 custom inner pages', 'Everything in Business', 'Online shop: 100 products, 10 categories', 'Shipping and tax calculation', 'Order management and invoicing', 'Admin training session', '120 days of free maintenance', 'Full source files handed over']],
    ['Enterprise', 1899, 9499, 'Complete business platform', ['Unlimited inner pages', 'Unlimited products and categories', 'Customer and staff portals with user roles', 'CRM and marketing tool integrations', 'Automated emails and email campaigns', 'Loyalty and reward points', '1 year of free maintenance']],
  ] },
  ecom: { label: 'Online store', plans: [
    ['Basic', 399, 599, 'Start selling online', ['Up to 100 products, 7 categories', 'Shopping cart and secure checkout', 'Payment gateway integration', 'Sales and inventory management', 'Mobile-friendly store design', 'Business email addresses', 'Social media page designs']],
    ['Corporate', 699, 999, 'For growing stores', ['Unlimited products and categories', 'Everything in Basic', 'Product reviews and ratings', 'Smart product search', 'Discount codes and offers', 'Dedicated account manager']],
    ['Elite', 1199, 1999, 'Premium storefront', ['Unlimited products and categories', 'Everything in Corporate', 'Multi-currency checkout', 'Customer accounts and order history', 'Print and brochure design', 'Unlimited design revisions']],
    ['Marketplace', 1899, 2999, 'Multi-seller platform', ['Multi-vendor marketplace', 'Seller and customer profiles', 'Built-in CRM and inventory', 'Flash sales and loyalty rewards', 'Analytics dashboard', 'Google Ads tracking setup']],
    ['Automated', 2499, 3999, 'Run the store on autopilot', ['Custom admin panel', 'Inventory, shipping and supplier modules', 'Automated invoices and purchase orders', 'Barcode scanning', 'Multi-location stock tracking', 'Custom banners and stock images']],
    ['CRM/ERP Portal', 3499, 4999, 'Run the whole business', ['Full CRM with sales automation', 'Lead, deal and case management', 'Accounting and HR modules', 'Business reports and dashboards', 'Automated invoices and finance reports', 'Data migration and rollout plan']],
  ] },
  seo: { label: 'SEO', plans: [
    ['Basic', 449, 749, 'Get found locally', ['5 target keywords', 'Keyword and competitor research', 'Google Business Profile optimization', 'Local citation building', 'Link building', 'Monthly ranking report']],
    ['Identity', 799, 1399, 'Build authority', ['10 target keywords', 'On-site and off-site optimization', 'Titles, meta tags and content tuning', 'Schema markup and robots.txt', '2 blog posts a month', 'Analytics and Search Console setup']],
    ['Elite', 1449, 1999, 'Outrank competitors', ['20 target keywords', 'Everything in Identity', 'Page speed and code optimization', 'Redirects and canonical setup', 'Internal linking and heading structure', '2 blog posts a month']],
    ['Professional', 2049, 2899, 'Maximum visibility', ['30 target keywords', 'Everything in Elite', 'Image and page-load optimization', 'Monthly strategy call', 'Priority support']],
  ] },
};

// price finder: goal + business stage -> index of the recommended plan
export const PICK = { web: { small: 0, grow: 2, big: 3 }, ecom: { small: 0, grow: 1, big: 2 }, seo: { small: 0, grow: 1, big: 2 } };

export const STEPS = [
  ['Talk', 'We learn your business and what you want the site to do.'],
  ['Design', 'You see your main pages before anything is built.'],
  ['Refine', "We revise with your feedback until it's right."],
  ['Open', 'We test it, connect your domain and go live.'],
];

export const FAQ = [
  ['Are those real clients on the globe?', 'Yes. Every pin is a real Marcom Growth client, and every card shows the website we built for them. Tap any card to visit the live site.'],
  ['How long does a website take?', 'It depends on the size of the site. We agree on a clear timeline before we start, and you see progress at every step.'],
  ['Can I ask for changes?', 'Yes. Revisions are a set step in our process, and we shape the design with your feedback before we build.'],
  ['Will it work on phones?', 'Yes. Every site is built mobile-first and tested on phones, tablets and desktops before launch.'],
  ['Do you work with businesses outside Texas?', 'Yes. We work with clients across the US, Canada, the UK and Australia. Everything happens over WhatsApp, phone and email.'],
  ['Do you just build the site, or help bring customers too?', 'Both. Alongside the website we offer SEO to get you found on Google and an AI assistant that answers messages and missed calls so leads don’t slip away.'],
  ['What do AI and branding cost?', "We quote those per project. Tell us what you need and we'll send a clear price."],
];

export const SERVICE_OPTIONS = ['Website', 'Online store', 'SEO', 'AI automation', 'Graphic design'];

export const fmt = (n) => n.toLocaleString('en-US');
export const pctOff = (sale, was) => Math.round(((was - sale) * 100) / was);
