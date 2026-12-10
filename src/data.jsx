// All site content lives here so copy and prices can be edited in one place.

export const SITE = {
  url: 'https://marcom-web.github.io/',
  phone: '+12818052090',
  phoneLabel: '+1 (281) 805 2090',
  whatsapp: '12148964237',
  whatsappLabel: '+1 (214) 896 4237',
  email: 'sales@marcomgrowth.com',
  instagram: 'https://www.instagram.com/marcomgrowthllc',
  facebook: 'https://www.facebook.com/profile.php?id=61596092339354',
  web: 'https://marcomgrowth.com',
  leadsUrl:
    'https://script.google.com/macros/s/AKfycbxtE2lOUd-QyVFzR4cw4LbeoNDu6DwC1L6j1IqD0jtoxsXU-BFloOtqiNPrSubJ8Fqd2g/exec',
};

export const CATS = {
  cleaning: { label: 'Cleaning', h: '#3BA7FF' },
  trades: { label: 'Home services & trades', h: '#F47B20' },
  property: { label: 'Property & building', h: '#8C6BFF' },
  events: { label: 'Events & hospitality', h: '#FF4FA3' },
  health: { label: 'Health, fitness & pets', h: '#21C47B' },
  pro: { label: 'Professional services', h: '#2D6BFF' },
  stores: { label: 'Online stores', h: '#ED1C24' },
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
].map(([n, url, img, name, loc]) => ({ n, url, img, name, loc }));

export const SALE_ITEMS = [
  ['🎄', <>Christmas Sale is live: <b>up to 80% off</b> web design</>],
  ['❄️', <>Websites from <b>$250</b> <s style={{ opacity: 0.7 }}>$599</s> (58% off)</>],
  ['🎁', <>Online stores from <b>$399</b> (up to 40% off)</>],
  ['⭐', <>SEO packages from <b>$449</b> (up to 43% off)</>],
  ['🔔', <>Limited-time Christmas offer, claim yours today</>],
];
export const SALE_TEXT =
  'Christmas Sale is live: up to 80% off web design, 40% off online stores and 43% off SEO. See pricing';

// plan: [name, sale price, regular price, tagline, features]
export const PRICING = {
  web: { label: 'Web Design', plans: [
    ['Basic', 250, 599, 'Get online, fast', ['2 homepage design concepts', '5 custom inner pages', 'Contact page with Google Map', 'Mobile-friendly on every device', 'Works in all major browsers', 'SEO-friendly code and sitemap', 'Search engine submission', 'Fast load times', 'Unlimited design revisions']],
    ['Startup', 449, 2249, 'Room to grow', ['3 homepage design concepts', '10 custom inner pages', 'Everything in Basic', 'Newsletter sign-up form', 'Easy-edit admin panel (CMS)', 'Multi-language option', 'Scroll animations', 'Google Analytics setup', 'Up to 10 business email addresses']],
    ['Professional', 629, 3149, 'Built to book clients', ['4 homepage design concepts', '15 custom inner pages', 'Everything in Startup', 'Online appointment booking', 'Quote and purchase request forms', 'Google Search Console setup', '60 days of free maintenance']],
    ['Business', 899, 4499, 'Content-led growth', ['4 homepage design concepts', '25 custom inner pages', 'Everything in Professional', 'Unlimited blog and article pages', 'Multiple payment gateways', 'Downloadable eBooks, PDFs and videos', '90 days of free maintenance']],
    ['Business Plus', 1199, 5999, 'Website plus online shop', ['4 homepage design concepts', '40 custom inner pages', 'Everything in Business', 'Online shop: 100 products, 10 categories', 'Shipping and tax calculation', 'Order management and invoicing', 'Admin training session', '120 days of free maintenance', 'Full source files handed over']],
    ['Enterprise', 1899, 9499, 'Complete business platform', ['Unlimited inner pages', 'Unlimited products and categories', 'Customer and staff portals with user roles', 'CRM and marketing tool integrations', 'Automated emails and email campaigns', 'Loyalty and reward points', '1 year of free maintenance']],
  ] },
  ecom: { label: 'E-Commerce', plans: [
    ['Basic', 399, 599, 'Start selling online', ['Up to 100 products, 7 categories', 'Shopping cart and secure checkout', 'Payment gateway integration', 'Sales and inventory management', 'Mobile-friendly store design', 'Business email addresses', 'Social media page designs']],
    ['Corporate', 699, 999, 'For growing stores', ['Unlimited products and categories', 'Everything in Basic', 'Product reviews and ratings', 'Smart product search', 'Discount codes and offers', 'Dedicated account manager']],
    ['Elite', 1199, 1999, 'Premium storefront', ['Unlimited products and categories', 'Everything in Corporate', 'Multi-currency checkout', 'Customer accounts and order history', 'Print and brochure design', 'Unlimited design revisions']],
    ['Marketplace', 1899, 2999, 'Multi-seller platform', ['Multi-vendor marketplace', 'Seller and customer profiles', 'Built-in CRM and inventory', 'Flash sales and loyalty rewards', 'Analytics dashboard', 'Google Ads tracking setup']],
    ['Automated', 2499, 3999, 'Run the store on autopilot', ['Custom admin panel', 'Inventory, shipping and supplier modules', 'Automated invoices and purchase orders', 'Barcode scanning', 'Multi-location stock tracking', 'Custom banners and stock images']],
    ['CRM/ERP Portal', 3499, 4999, 'Run the whole business', ['Full CRM with sales automation', 'Lead, deal and case management', 'Accounting and HR modules', 'Business reports and dashboards', 'Automated invoices and finance reports', 'Data migration and rollout plan']],
  ] },
  seo: { label: 'SEO', plans: [
    ['Basic', 449, 749, 'Get found locally', ['5 target keywords', 'Keyword and competitor research', 'Google Business Profile optimisation', 'Local citation building', 'Link building', 'Monthly ranking report']],
    ['Identity', 799, 1399, 'Build authority', ['10 target keywords', 'On-site and off-site optimisation', 'Titles, meta tags and content tuning', 'Schema markup and robots.txt', '2 blog posts a month', 'Analytics and Search Console setup']],
    ['Elite', 1449, 1999, 'Outrank competitors', ['20 target keywords', 'Everything in Identity', 'Page speed and code optimisation', 'Redirects and canonical setup', 'Internal linking and heading structure', '2 blog posts a month']],
    ['Professional', 2049, 2899, 'Maximum visibility', ['30 target keywords', 'Everything in Elite', 'Image and page-load optimisation', 'Monthly strategy call', 'Priority support']],
  ] },
};

export const FAQ = [
  ['What kind of websites do you build?', 'Business websites for service companies, online stores, and landing pages for offers and ad campaigns. Every project in our portfolio is a live site for a real business.'],
  ['How long does a website take?', 'It depends on the size of the site. We agree on a clear timeline before we start, and you see progress at every step.'],
  ['Can I ask for changes to the design?', 'Yes. Revisions are a set step in our process, and we shape the design with your feedback before we build.'],
  ['Will my website work on phones?', 'Every site is built mobile-first and tested on phones, tablets and desktops before launch.'],
  ['What do I need to get started?', 'Just a quick call or email. Tell us about your business and what you want the site to do, and we take it from there.'],
];

export const fmt = (n) => n.toLocaleString('en-US');
export const pctOff = (sale, was) => Math.round(((was - sale) * 100) / was);
