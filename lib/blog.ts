/**
 * Blog articles — structured content rendered by app/blog/[slug]/page.tsx.
 * Each post targets a real search query and links to its parent service page.
 */

export type PostSection = { h?: string; ps?: string[]; list?: string[] };
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  updated?: string; // ISO, when the article was materially revised
  metaTitle?: string; // shorter <title> for search results when the headline is long
  category: string;
  minutes: number;
  relatedService: { label: string; href: string };
  sections: PostSection[];
  image?: { src: string; alt: string; w: number; h: number };
  sources?: { label: string; url: string }[];
  relatedPosts?: string[]; // slugs shown as "Keep reading" links
};

export const posts: Post[] = [
  {
    slug: "how-much-does-a-website-cost-in-qatar",
    metaTitle: "Website Cost in Qatar (2026 Guide)",
    title: "How much does a website cost in Qatar? (2026 guide)",
    description:
      "Real price ranges for business websites in Qatar in 2026 — what drives the cost up or down, ongoing costs, and how to avoid overpaying.",
    date: "2026-07-20",
    category: "Web design",
    minutes: 6,
    relatedService: { label: "Website design in Qatar", href: "/website-design-company-in-qatar" },
    image: { src: "/images/studio-design.webp", alt: "A designer's desk in front of a wall of colourful posters", w: 1200, h: 1200 },
    sections: [
      {
        ps: [
          "The short answer: a professionally designed business website in Qatar typically costs QAR 2,000–10,000 in 2026. Simple sites sit at the lower end, custom-designed sites with more pages and features at the upper end, and e-commerce or web applications are quoted separately because their scope is fundamentally different.",
          "The long answer is more useful, because two quotes for \"a website\" can differ by five times — and both can be fair. Here's what actually moves the number.",
        ],
      },
      {
        h: "The price bands, honestly",
        list: [
          "QAR 2,000–4,000 — a clean starter site: a few pages, professional design on a proven foundation, mobile-ready, basic SEO setup. Right for new businesses that need credibility online fast.",
          "QAR 4,000–10,000 — a custom business site: bespoke design around your brand, more pages and sections, custom features (booking, catalogues, multilingual readiness), deeper SEO and performance work.",
          "Above that — e-commerce stores, web applications, portals and bilingual builds are scoped on their own terms. If a proposal lumps a full online store into a generic \"website\" price, be suspicious in either direction.",
        ],
      },
      {
        h: "What drives the cost up (or down)",
        ps: [
          "Five factors explain most of the difference between quotes: the number of unique page designs (ten templated pages cost less than five custom-designed ones), functionality (forms are cheap; booking engines and member areas are not), content (who writes the words and supplies the photography?), languages (a proper Arabic/English site is close to designing certain parts twice — right-to-left layout is not a checkbox), and performance standards (a site engineered to load fast and rank well takes more skill than one that merely looks finished).",
        ],
      },
      {
        h: "The ongoing costs nobody mentions",
        ps: [
          "A website has running costs: domain renewal (roughly QAR 50–150/year), hosting (from free-tier modern hosting to QAR 500+/year for managed plans), and maintenance. Ask every agency what happens after launch and what it costs — a cheap build with expensive dependency on its builder is not cheap.",
        ],
      },
      {
        h: "How to compare quotes without getting burned",
        list: [
          "Ask what's itemized: pages, features, content, revisions, SEO setup. A fixed, itemized quote protects both sides.",
          "Ask to see live sites they built — then open them on your phone and count the seconds.",
          "Ask who owns everything at the end: domain, hosting access, source files. The answer should be \"you, fully.\"",
          "Beware quotes dramatically below market: the cost usually reappears as templates, slow load times or invoices for every small change.",
        ],
      },
      {
        ps: [
          "At Odysense we quote fixed and itemized before any project starts — if you'd like a number for your specific site, tell us what you need and you'll have a quote usually within two business days.",
        ],
      },
    ],
  },
  {
    slug: "payment-gateways-qatar-ksa-compared",
    metaTitle: "Payment Gateways in Qatar & KSA Compared (2026)",
    title: "Payment gateways in Qatar & KSA: how to choose in 2026",
    description:
      "Tap, MyFatoorah, HyperPay, PayTabs and more — how to choose the right payment gateway for an online store selling in Qatar and Saudi Arabia.",
    date: "2026-07-18",
    category: "E-commerce",
    minutes: 7,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/blog-payment-cards.webp", alt: "Brushed metal cards stacked against a black background", w: 1200, h: 673 },
    sections: [
      {
        ps: [
          "For most Qatar-based online stores, the payment gateway shortlist starts with Tap Payments and MyFatoorah; merchants with a serious Saudi focus should also weigh HyperPay, and PayTabs is another solid regional option. The deciding factors are rarely the headline fee: they're local payment methods, settlement time and currency, platform fit and onboarding requirements, so compare current quotes from at least two gateways. It's one of the highest-stakes decisions in a GCC build, because it decides which cards your customers can use, how fast you get paid and how many buyers abandon at the final step.",
        ],
      },
      {
        h: "The main players in Qatar and KSA",
        list: [
          "Tap Payments — strong GCC coverage across Qatar, KSA and the wider Gulf; broad payment-method support including local cards and Apple Pay; developer-friendly integrations with major platforms.",
          "MyFatoorah — popular across the Gulf with good local-market support, invoicing features and multi-country settlement; a frequent choice for SMEs.",
          "HyperPay — established regional processor with strong KSA presence; commonly used by larger merchants selling into Saudi Arabia.",
          "PayTabs — regional player with solid platform plugins and multi-currency support.",
          "International options (Stripe, PayPal) — availability and settlement in Qatar/KSA is limited or indirect; typically a complement for international buyers rather than the local backbone.",
        ],
      },
      {
        h: "What actually matters when you choose",
        ps: [
          "Fees are the first thing everyone compares and often the least decisive. The questions that matter more in practice:",
        ],
        list: [
          "Local payment methods — does it support the cards and wallets your customers hold, including debit cards and Apple Pay? Every missing method is abandoned carts.",
          "Settlement — how many days until money reaches your account, in which currency, into which country's bank? Selling into KSA from Qatar (or vice versa) makes this the deciding factor.",
          "Platform fit — a first-class WooCommerce or Shopify plugin saves real development cost versus a raw API integration.",
          "Onboarding requirements — trade license, bank account and approval timelines differ by gateway and by country. Start this paperwork early; it's the most common launch delay we see.",
          "Checkout experience — hosted payment pages are easier; embedded checkouts convert better. Test both on a phone.",
        ],
      },
      {
        h: "Our honest default advice",
        ps: [
          "For most Qatar-based stores we shortlist Tap and MyFatoorah first and compare against your specific requirements; merchants with a serious KSA focus should weigh HyperPay seriously. Exact fees and terms change and are negotiable at volume — get current quotes from two gateways and compare the full picture, not just the headline percentage.",
          "If you'd rather not manage any of this: gateway selection, onboarding paperwork and full technical integration are part of every Odysense e-commerce build.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-business-api-qatar-guide",
    metaTitle: "WhatsApp Business API in Qatar: Setup & Pricing",
    title: "WhatsApp Business API in Qatar: setup, pricing and use cases",
    description:
      "What the WhatsApp Business API is, how it differs from the free app, what it costs, and how Qatar businesses use it for sales, support and notifications.",
    date: "2026-07-15",
    updated: "2026-10-29",
    category: "WhatsApp",
    minutes: 6,
    relatedService: { label: "WhatsApp Business API in Qatar", href: "/whatsapp-business-api-qatar" },
    image: { src: "/images/shot-wasl-console.webp", alt: "The WASL console for managing WhatsApp Business API conversations", w: 1094, h: 869 },
    sections: [
      {
        ps: [
          "The WhatsApp Business API lets a Qatar business use WhatsApp properly: several agents in one shared inbox, notifications sent automatically by your store or booking system, and approved broadcasts to customers who opted in. It costs Meta's per-message usage fees plus a platform to use it (such as our WASL), and setup, which means Meta Business verification, connecting a number and approving templates, typically takes days, not months.",
          "It matters because in the Gulf, WhatsApp isn't a channel; it's the channel. Customers who ignore email and never answer unknown calls reply to WhatsApp in minutes.",
        ],
      },
      {
        h: "App vs API — the difference in one minute",
        ps: [
          "The free WhatsApp Business app suits one person on one phone: a small trader replying manually. The Business API is infrastructure: your number lives in the cloud, several agents work one shared inbox, messages can be triggered automatically by your store or booking system, and you can send approved broadcast campaigns to customers who opted in. Verified sender status comes with it — the checkmark customers trust.",
        ],
      },
      {
        h: "What it costs",
        ps: [
          "Two components: Meta's usage fees (charged per message and varying by category and country: marketing messages cost more than utility notifications, and since 1 October 2026 service replies are charged too after the first 1,000 a month on each number) and a platform to actually use the API, since the raw API has no interface. Platforms like our own WASL provide the inbox, AI auto-replies, broadcast tools and integrations on a monthly plan. For most SMEs, total cost lands well below one employee-hour per day — while responding faster than any employee could.",
        ],
      },
      {
        h: "The use cases that pay for themselves",
        list: [
          "Order notifications — confirmations, delivery updates and payment links sent automatically from your store. Fewer \"where is my order?\" calls from day one.",
          "AI-assisted support — instant answers to the questions that make up most volume (hours, location, prices, availability), with clean handoff to a human when it matters.",
          "Sales re-engagement — abandoned cart nudges and compliant promotional broadcasts to opted-in customers, with response rates email can't approach in this region.",
          "Bookings and reminders — appointment confirmations and reminders that actually get read, cutting no-shows.",
        ],
      },
      {
        h: "How to get started (and what to avoid)",
        ps: [
          "Setup involves Meta Business verification, connecting a phone number, and getting message templates approved — typically days, not months, when done correctly. One warning: unofficial \"bulk WhatsApp sender\" tools sold around the region operate outside the official API and routinely get numbers banned, taking your customer conversations with them. The official API done properly is not expensive; a banned business number is.",
          "Odysense handles the entire setup on WASL, our WhatsApp AI platform — verification, templates, integrations and team onboarding. Ask us for a demo on your own number.",
        ],
      },
    ],
  },
  {
    slug: "website-redesign-without-losing-seo",
    metaTitle: "Redesign Your Website Without Losing SEO",
    title: "How to redesign your website without losing your Google rankings",
    description:
      "The migration playbook: how to relaunch a website without traffic collapse — URL mapping, 301 redirects, performance and the launch-day checklist.",
    date: "2026-07-12",
    category: "SEO",
    minutes: 7,
    relatedService: { label: "SEO services in Qatar", href: "/digital-marketing-agency-qatar/seo-services-qatar" },
    image: { src: "/images/home-webdev.webp", alt: "A designer walking past a wall of page layouts and sketches", w: 1146, h: 1200 },
    sections: [
      {
        ps: [
          "The horror story is common: a business launches a beautiful new website and its Google traffic falls off a cliff. The cause is almost never the redesign itself — it's the migration being treated as an afterthought. Here's the playbook we use, including on our own site.",
        ],
      },
      {
        h: "Rule one: every old URL must have a destiny",
        ps: [
          "Google ranks URLs, not websites. When a page that ranked disappears, its rankings don't transfer anywhere by magic — they evaporate. Before launch, crawl your existing site (the XML sitemap plus a crawler to catch strays) and give every indexed URL exactly one of two futures: it keeps its address on the new site, or it 301-redirects to its closest equivalent. Redirecting everything to the homepage doesn't count — Google treats mass homepage redirects roughly like deletions.",
        ],
      },
      {
        h: "Keep the URLs that work",
        ps: [
          "If existing pages target keywords sensibly (say, /website-design-company-in-qatar/), keep those exact addresses even if every pixel on the page changes. A rebuilt page at the same URL inherits its history; a better page at a new URL starts from less. Change URLs only when the old structure is genuinely broken — and then redirect precisely, page to page.",
        ],
      },
      {
        h: "The new site must be technically better, not just prettier",
        list: [
          "Speed — Core Web Vitals are a ranking input. If the redesign is slower than the old site, you've paid to rank worse.",
          "Crawlability — clean HTML, one <h1> per page, working internal links, an accurate new XML sitemap.",
          "Metadata parity — carry over (or improve) titles and descriptions; don't let a developer's placeholder text ship.",
          "Structured data — rebuild schema markup (Organization, FAQ, breadcrumbs); it rarely survives migrations by accident.",
        ],
      },
      {
        h: "Launch-day checklist",
        list: [
          "301 redirect map live and spot-tested on the top pages from Search Console's performance report.",
          "New sitemap.xml submitted in Google Search Console; old sitemap removed.",
          "Analytics and conversion tracking verified with a real test enquiry.",
          "Crawl the live site for broken links and accidental noindex tags (the classic: staging settings shipped to production).",
          "Watch Search Console coverage and performance weekly for the first month — small drops during reindexing are normal; a sustained slide means a missed redirect.",
        ],
      },
      {
        ps: [
          "Done right, a migration doesn't just protect rankings — the technical upgrade usually improves them within a quarter. This playbook is exactly how we're migrating odysense.com itself; if your redesign is approaching, we're happy to review your migration plan before you flip the switch.",
        ],
      },
    ],
  },
  {
    slug: "shopify-vs-woocommerce-vs-custom-gcc",
    metaTitle: "Shopify vs WooCommerce vs Custom (GCC Guide)",
    title: "Shopify vs WooCommerce vs custom build: what GCC retailers should choose",
    description:
      "An honest comparison of Shopify, WooCommerce and custom e-commerce builds for retailers in Qatar, KSA and the GCC — costs, control, and when each wins.",
    date: "2026-07-22",
    category: "E-commerce",
    minutes: 7,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/ecom-packages.webp", alt: "Two branded product boxes on a red display stand", w: 1200, h: 673 },
    sections: [
      {
        ps: [
          "Choose Shopify if you want managed simplicity and a lean team, WooCommerce if you want full ownership and low running costs, and a custom build only when e-commerce is the core of the business, traffic is significant or your requirements genuinely don't fit the platforms. Most advice on this is secretly a sales pitch, because agencies recommend whatever they build. We build all three, so here is the comparison we give clients in the room.",
        ],
      },
      {
        h: "Shopify — pay for peace of mind",
        ps: [
          "Shopify is managed simplicity: hosting, security, updates and checkout are Shopify's problem, not yours. You pay monthly (plus transaction economics), accept the platform's boundaries, and in exchange your team runs a store instead of maintaining software. It shines for teams that want to move fast, sell across borders, and never think about servers.",
        ],
        list: [
          "Strongest for: fast launches, lean teams, cross-GCC selling, brands that value uptime over customization.",
          "Watch for: monthly costs that grow with apps, less freedom in checkout and data, and local payment gateways needing the right integration path.",
        ],
      },
      {
        h: "WooCommerce — own everything",
        ps: [
          "WooCommerce turns WordPress into a store you fully own: no platform fees, any payment gateway, unlimited customization, and your data on your hosting. The trade: you (or your agency) are now responsible for hosting quality, updates and security — a well-built WooCommerce store is excellent; a neglected one becomes slow and fragile.",
        ],
        list: [
          "Strongest for: brands wanting full ownership and low running costs, content-heavy stores, unusual catalogue or checkout requirements on a budget.",
          "Watch for: quality varies enormously with who builds it — theme and hosting choices decide whether it flies or crawls.",
        ],
      },
      {
        h: "Custom build — when the store is the business",
        ps: [
          "A custom build (modern frameworks, headless architecture) buys you exactly the experience you design — the fastest possible storefront, any integration, any business logic. It costs the most and demands a real engineering partner, which is why it only makes sense when e-commerce is core to the business, traffic is significant, or requirements genuinely do not fit the platforms.",
        ],
        list: [
          "Strongest for: high-traffic brands, unusual business models, performance as a competitive weapon.",
          "Watch for: paying custom prices for problems Shopify or WooCommerce already solved.",
        ],
      },
      {
        h: "The honest decision shortcut",
        ps: [
          "Choosing between them comes down to three questions. Who maintains it? No technical team leans Shopify; an agency partner opens up WooCommerce; engineering ambition justifies custom. What is genuinely unique about your selling? Nothing unusual leans Shopify; some leans WooCommerce; everything leans custom. What is the total cost over three years — not the build quote? Shopify's subscriptions, WooCommerce's maintenance and custom's development all price differently over time, and the cheapest year one is rarely the cheapest year three.",
          "If you want the recommendation applied to your actual catalogue, market and team, this comparison is the first conversation of every Odysense e-commerce project — bring us your requirements and we will make the case for the right one, including when it is not the most expensive one.",
        ],
      },
    ],
  },
  {
    slug: "seo-in-qatar-how-businesses-get-found",
    metaTitle: "SEO in Qatar: How Businesses Get Found (2026)",
    title: "SEO in Qatar: how local businesses actually get found in 2026",
    description:
      "What ranking in Qatar really takes in 2026 — local intent, Arabic search, Google Business Profile, and the technical basics most local sites still get wrong.",
    date: "2026-07-22",
    category: "SEO",
    minutes: 6,
    relatedService: { label: "SEO services in Qatar", href: "/digital-marketing-agency-qatar/seo-services-qatar" },
    image: { src: "/images/blog-study-hall.webp", alt: "People researching at long tables in a sunlit reading hall", w: 1199, h: 753 },
    sections: [
      {
        ps: [
          "Qatar's search results are less crowded than almost any Western market — which means competent SEO goes further here than nearly anywhere else. It also means most local businesses are competing badly against a small field, and the ones who do the basics properly take a disproportionate share of the customers searching every day.",
        ],
      },
      {
        h: "Local intent is the whole game",
        ps: [
          "The searches that bring customers in Qatar are overwhelmingly local and commercial: a service plus a place (\"landscaping company Doha\"), or a \"near me\" query resolved by Google Maps. Two consequences follow. First, your Google Business Profile is not a side task — for many businesses it produces more calls than the website, so complete it fully: categories, photos, hours, and a steady flow of genuine reviews. Second, your website's pages should name what you do and where you do it in plain language — not because of keyword tricks, but because pages that clearly answer \"who is this for and where\" are the ones Google can confidently show.",
        ],
      },
      {
        h: "Arabic search is the open goal",
        ps: [
          "A large share of Qatar's search volume happens in Arabic, yet most business websites here are English-only — meaning the Arabic results for many commercial queries are thin. A properly built Arabic version of your key pages (real translation, correct right-to-left layout, Arabic metadata) often ranks faster than the English equivalent simply because fewer competitors bothered. It is the single most under-used advantage in this market.",
        ],
      },
      {
        h: "The technical basics most Qatar sites still fail",
        list: [
          "Speed — heavy page-builder websites dominate the local market and load slowly on mobile, where most Qatar traffic lives. A fast site starts ahead of most of its competitors by default.",
          "Indexing hygiene — one clear page per service, working internal links, an accurate sitemap, no accidental noindex leftovers from development.",
          "Structured data — organization, FAQ and breadcrumb schema help Google understand and present your pages; almost no local competitors implement it.",
          "Content that answers questions — pages that state prices, timelines and process outrank vague brochure pages because they match what people actually type.",
        ],
      },
      {
        h: "What a realistic timeline looks like",
        ps: [
          "With a technically sound site and content targeting real queries: early movement in 2–3 months, meaningful enquiry flow by 4–6. Faster promises usually rely on tactics that don't survive Google's next update. SEO here is not magic — it's doing a modest list of things properly in a market where most competitors haven't.",
          "If you want to know where your site stands today, we audit exactly these points — send us your domain and we'll tell you honestly what it would take.",
        ],
      },
    ],
  },
  {
    slug: "launching-online-fashion-store-gulf-checklist",
    metaTitle: "Online Fashion Store Launch Checklist (Gulf)",
    title: "Launching an online fashion store in the Gulf: the complete checklist",
    description:
      "From catalogue photography to payment gateways to delivery — everything a fashion or abaya brand needs in place before selling online in Qatar and the GCC.",
    date: "2026-07-21",
    category: "E-commerce",
    minutes: 8,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/blog-silhouette-art.webp", alt: "An abstract fashion silhouette with streaks of colour", w: 673, h: 1200 },
    sections: [
      {
        ps: [
          "Fashion is the GCC's most natural e-commerce category — visual products, brand-driven buying, and customers who already shop from their phones. It's also where weak execution shows fastest: photography, sizing and delivery problems all land harder when the product is worn. Having built stores for fashion brands including abaya ateliers, here is the checklist we run before any launch.",
        ],
      },
      {
        h: "Before the website: product and content",
        list: [
          "Photography that carries the brand — consistent lighting, consistent framing, on-model and flat shots per piece. In fashion, the photos are the store.",
          "A sizing system customers trust — clear charts, measurements per item, and honest fit notes. Sizing doubt is the top cause of abandoned fashion carts and returns.",
          "Bilingual product content planned from the start — Arabic titles and descriptions are a sales tool in this region, not a translation chore for later.",
          "Collection structure — how you group products (by line, occasion, season) becomes your site navigation and your SEO architecture. Decide it deliberately.",
        ],
      },
      {
        h: "The store itself",
        list: [
          "Mobile-first design — the overwhelming majority of Gulf fashion purchases happen on a phone; design for the thumb, verify on real devices.",
          "A checkout with no surprises — full costs visible early, guest checkout allowed, and the fewest possible steps between \"I want it\" and \"paid\".",
          "Local payment gateways — cards and wallets Gulf customers actually hold, plus cash-on-delivery, which still matters in this region and must be managed (see delivery below).",
          "Speed — every second of load time costs fashion conversions; image-heavy stores need proper image optimization, not just beautiful uploads.",
        ],
      },
      {
        h: "Delivery, returns and the operations nobody glamorizes",
        ps: [
          "Delivery expectations in the Gulf are same-day-to-two-days in-country, and your courier choice decides your review scores as much as your product does. Decide the returns policy before launch — fashion without workable returns doesn't scale — and be deliberate about cash-on-delivery: it expands your market and inflates your refusal rate, so pair it with WhatsApp order confirmation to filter unserious orders before dispatch.",
        ],
      },
      {
        h: "After launch: the first ninety days",
        list: [
          "WhatsApp integration — order confirmations, delivery updates and abandoned-cart recovery on the channel Gulf customers answer.",
          "Instagram as the shop window — the store closes the sale, but discovery happens on social; plan the content pipeline before launch, not after.",
          "Collect reviews from day one — social proof compounds, and early reviews are the hardest and most valuable.",
          "Watch the data weekly — which pieces get viewed but not bought (price or photos?), where checkout is abandoned (payment or shipping cost?), and what customers ask on WhatsApp (missing information on the site).",
        ],
      },
      {
        ps: [
          "Every item on this checklist is part of an Odysense e-commerce build — if you're launching a fashion brand online in Qatar or the GCC, bring us the collection and we'll handle the rest of the list.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-vs-email-marketing-gulf",
    metaTitle: "WhatsApp vs Email Marketing in the Gulf",
    title: "WhatsApp vs email marketing in the Gulf: where your message actually gets read",
    description:
      "Why WhatsApp outperforms email for customer communication in Qatar and the GCC, what each channel is still best at, and how to use both without annoying anyone.",
    date: "2026-07-19",
    category: "WhatsApp",
    minutes: 5,
    relatedService: { label: "WhatsApp Business API in Qatar", href: "/whatsapp-business-api-qatar" },
    image: { src: "/images/card-content.webp", alt: "A professional writing campaign notes in a notebook", w: 675, h: 900 },
    sections: [
      {
        ps: [
          "Ask any Gulf business owner where their customers respond and you'll get one answer. Email in this region is where newsletters go to be archived unread; WhatsApp is where people actually live. But \"WhatsApp beats email\" is too simple to act on — the useful question is what each channel is for.",
        ],
      },
      {
        h: "Why WhatsApp wins attention here",
        ps: [
          "WhatsApp is the default communication layer of the GCC — personal, immediate, and checked constantly. Messages get seen within minutes, not days, and replying feels as natural as texting a friend. That intimacy is the power and the constraint: customers welcome useful messages on WhatsApp and punish spam instantly with a block. Email's weakness is the mirror image — nobody blocks a newsletter, because nobody reads it.",
        ],
      },
      {
        h: "What each channel is actually best at",
        list: [
          "WhatsApp: transactional messages (order confirmations, delivery updates, appointment reminders), customer support, abandoned-cart recovery, and occasional high-value offers to opted-in customers. Anything where speed and response matter.",
          "Email: receipts and records customers may need later, long-form content, B2B communication where paper trails matter, and low-frequency newsletters for audiences that chose them.",
          "The rule of thumb: WhatsApp for conversation, email for documentation.",
        ],
      },
      {
        h: "The compliance line you must not cross",
        ps: [
          "WhatsApp marketing only works through the official Business API, with opted-in recipients and approved message templates. The unofficial bulk-sender tools sold around the region get numbers banned — taking every customer conversation with them. Done officially, frequency discipline is what keeps performance high: a message a customer finds useful builds the relationship; a daily promotion destroys it.",
        ],
      },
      {
        h: "How to run both without extra work",
        ps: [
          "In practice: put transactional and support messaging on WhatsApp first — that alone typically transforms customer experience — keep email for records and long-form, and route both from your store or system automatically so nobody is copy-pasting. Our WASL platform handles the WhatsApp side end to end: official API setup, AI-assisted inbox, broadcasts and integrations. Ask for a demo on your own number and compare the response rates yourself.",
        ],
      },
    ],
  },
  {
    slug: "qr-code-ordering-restaurants-qatar",
    metaTitle: "QR Code Ordering for Restaurants in Qatar",
    title: "QR code ordering in Qatar: how it pays for itself in the first month",
    description:
      "What QR table ordering actually changes for a restaurant or cafe — faster tables, bigger orders, fewer mistakes — and what to look for in a system.",
    date: "2026-07-23",
    category: "QFlow",
    minutes: 6,
    relatedService: { label: "QFlow — restaurant management", href: "/products/qflow" },
    image: { src: "/images/qflow-cafe.webp", alt: "A guest ordering from her phone at a cafe table", w: 900, h: 1200 },
    sections: [
      {
        ps: [
          "Every restaurant owner has watched the same scene: a full section, two servers, and a table waving for the bill while another waits to order. QR ordering exists for exactly that moment — it removes the waiting from the parts of service that never needed a human, so your team can spend time on the parts that do.",
        ],
      },
      {
        h: "Where the money actually comes from",
        list: [
          "Faster table turns — guests order the moment they're ready and pay the moment they're done, no flagging anyone down. Minutes saved per table become extra covers per night.",
          "Bigger average orders — menus with photos sell better than paper, and a phone never forgets to offer the add-on, the drink, or the dessert.",
          "Fewer mistakes — the order goes from the guest's own hands straight to the kitchen display. No mishearing, no handwriting, no forgotten modifications.",
          "Leaner peak hours — staff stop being order-takers and become hosts. The same team handles more tables with less stress.",
        ],
      },
      {
        h: "What guests in Qatar expect from it",
        ps: [
          "The bar is set by the best experiences they've already had: scan and see the menu instantly with no app download, photos and allergen information on every item, a running bill they can check anytime, and — the feature that quietly wins loyalty — splitting the bill their way and paying from the phone with card, Apple Pay or Google Pay. If the QR just opens a PDF, you've spent money to disappoint people.",
        ],
      },
      {
        h: "What to look for in a system",
        list: [
          "Live menu control — sold out means sold out everywhere, instantly, without reprinting anything.",
          "A kitchen display, not a printer — orders tracked from placed to preparing to served, visible to the whole team.",
          "A real POS behind it — QR ordering should feed the same system your staff use, not live beside it.",
          "Local payments and delivery — Qatar-relevant payment options, and integrations with the delivery platforms you already sell on.",
        ],
      },
      {
        ps: [
          "This is precisely what we built QFlow to do — QR menus, bill splitting, POS, kitchen display and delivery integrations in one system, built in Doha for exactly this market. Ask us for a demo in a venue like yours.",
        ],
      },
    ],
  },
  {
    slug: "restaurant-delivery-aggregators-one-screen",
    metaTitle: "Talabat, Snoonu, Keeta & Rafeeq on One Screen",
    title: "Talabat, Snoonu, Rafeeq, Keeta: escaping the restaurant tablet farm",
    description:
      "Why juggling a separate tablet per delivery app slows your kitchen down — and how integrating aggregators into one order screen fixes margins and mistakes.",
    date: "2026-07-23",
    category: "QFlow",
    minutes: 5,
    relatedService: { label: "QFlow — restaurant management", href: "/products/qflow" },
    image: { src: "/images/shot-qflow-delivery.webp", alt: "QFlow showing delivery orders from several aggregators on one screen", w: 1100, h: 767 },
    sections: [
      {
        ps: [
          "Walk into the back of most delivery-active restaurants in Qatar and you'll find it: the tablet farm. One device per platform — Talabat here, Snoonu there, Rafeeq, Keeta — each with its own login, its own chime, its own menu to keep updated, and a staff member whose real job has become retyping orders into the POS.",
        ],
      },
      {
        h: "What the tablet farm actually costs",
        list: [
          "Retyping errors — every order manually transferred to the POS or kitchen is a chance to get it wrong, and wrong delivery orders mean refunds plus a public bad review.",
          "Slower kitchens — cooks working from three screens and a shout don't have one clear queue; ticket times stretch exactly when volume peaks.",
          "Menu drift — a price change or sold-out item updated in one platform and forgotten in another sells food you don't have at prices you didn't mean.",
          "No single picture — revenue and item performance split across platform dashboards that never quite add up.",
        ],
      },
      {
        h: "What integration changes",
        ps: [
          "Connect the platforms to your restaurant system properly and the farm disappears: every aggregator order lands in the same kitchen display as your dine-in tickets, in one queue with one status flow. Accept or auto-accept with a set prep time, sync your menu outward so availability and prices stay true everywhere, and see delivery revenue in the same analytics as everything else. Your staff go back to cooking and hosting.",
        ],
      },
      {
        ps: [
          "QFlow ships with direct integrations for Talabat, Snoonu, Rafeeq and Keeta — webhook-connected, menu-synced, flowing into the same kitchen screen your dine-in orders use. If your counter currently looks like an electronics shop, ask us for a demo.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-auto-reply-bots-that-help",
    metaTitle: "WhatsApp Auto-Reply Bots: A Setup Guide",
    title: "WhatsApp auto-reply bots that customers don't hate: a setup guide",
    description:
      "Most WhatsApp bots frustrate more than they help. How to design keyword rules, replies and human handoff so automation actually improves your service.",
    date: "2026-07-23",
    category: "WASL",
    minutes: 6,
    relatedService: { label: "WASL — WhatsApp AI platform", href: "/products/wasl" },
    image: { src: "/images/shot-wasl-bots.webp", alt: "Bot rules set up in WASL for automatic WhatsApp replies", w: 1137, h: 476 },
    sections: [
      {
        ps: [
          "Everyone has met a bad WhatsApp bot — the one that answers every message with the same menu, understands nothing, and hides the human behind five wrong turns. The lesson businesses draw is often \"bots annoy customers.\" The real lesson: badly designed bots annoy customers. A well-designed one answers in one second what would otherwise wait an hour, and nobody complains about that.",
        ],
      },
      {
        h: "Automate the repetitive, never the personal",
        ps: [
          "Pull up your chat history and count: what share of inbound messages are the same five questions? Opening hours, location, prices, delivery, availability — that's the automation zone, where an instant accurate reply beats a human answer that arrives after lunch. Complaints, special requests and anything emotional stay human, always. The bot's job is to clear the routine so your team has time for exactly those.",
        ],
      },
      {
        h: "Designing rules that actually match",
        list: [
          "Think in keywords customers use, not words you use — people write \"open?\", \"timing\", \"دوام\" — not \"operating hours\". Feed rules real phrasings from your chat history, in both languages your customers write.",
          "Order rules by priority — evaluation should stop at the first match, so put specific triggers above general ones and a friendly catch-all at the bottom.",
          "Answer, don't menu — reply to the question asked. Forced button-mazes are why people hate bots.",
          "Always leave the exit — every automated reply should make reaching a human effortless, and unmatched messages should route to your team, visibly, not vanish.",
        ],
      },
      {
        h: "Respect the 24-hour window",
        ps: [
          "One WhatsApp API rule trips up every new team: free-form replies are only allowed within 24 hours of the customer's last message. Outside that window, only pre-approved templates can be sent. A good platform handles this for you — bots reply free-form inside the window, templates handle the rest — and keeps you compliant without thinking about it.",
        ],
      },
      {
        ps: [
          "WASL's auto-reply bots were built around these principles: keyword rules with priorities, exact or fuzzy matching, text or template replies, and clean human handoff — with reports showing what your bot resolved. Set up your first rule in minutes, or ask us to design the rule set with you.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-order-notifications-ecommerce",
    metaTitle: "WhatsApp Order Notifications for Online Stores",
    title: "WhatsApp order notifications: the cheapest upgrade your online store can make",
    description:
      "Order confirmations and delivery updates on WhatsApp cut support messages and build trust GCC customers expect — here's what to send, when, and how.",
    date: "2026-07-23",
    category: "WASL",
    minutes: 5,
    relatedService: { label: "WhatsApp Business API in Qatar", href: "/whatsapp-business-api-qatar" },
    image: { src: "/images/shot-wasl-template.webp", alt: "Building a WhatsApp order notification template in WASL", w: 677, h: 649 },
    sections: [
      {
        ps: [
          "The cheapest upgrade an online store in the Gulf can make is sending order notifications on WhatsApp: an instant order confirmation, an out-for-delivery message with the expected window, and a delivered or ready-for-pickup message, plus a confirmation request for cash-on-delivery orders. They're read in minutes, unlike email, so the \"where is my order?\" messages drop off almost immediately.",
          "That question is the most common message an online store here receives, sent because the confirmation email went unread. Every one is a small failure of trust that costs staff time to answer. WhatsApp notifications remove the reason to ask.",
        ],
      },
      {
        h: "The notification sequence that works",
        list: [
          "Order confirmed — instantly after checkout, with items, total and order number. This message alone kills most \"did my order go through?\" anxiety.",
          "Out for delivery — the message customers actually wait for; include the expected window.",
          "Delivered / ready for pickup — closes the loop, and is the natural moment to invite a review.",
          "For cash-on-delivery stores: an order confirmation asking the customer to confirm — this single step filters unserious COD orders before you ship them.",
        ],
      },
      {
        h: "Why WhatsApp specifically",
        ps: [
          "Because it's read. Delivery updates on WhatsApp get seen in minutes in a way email never will in this region — and each notification lands in a thread where the customer can simply reply if something's wrong, turning a support ticket into a conversation you were already having. Done through the official API with approved templates, it's fully compliant and works at any volume.",
        ],
      },
      {
        h: "The setup, practically",
        ps: [
          "You need three things: the official WhatsApp Business API on your number, approved message templates for each notification, and a connection from your store so messages trigger automatically on order events. With WASL that's a straightforward setup — templates managed in the dashboard, your WooCommerce, Shopify or custom store connected, every send tracked. Most stores are live within days, and the \"where is my order?\" messages drop off almost immediately.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-ecommerce-website-cost-qatar",
    metaTitle: "E-commerce Website Cost in Qatar (2026 Guide)",
    title: "How much does an e-commerce website cost in Qatar? (2026 guide)",
    description:
      "Real 2026 pricing for online stores in Qatar — what QAR 8,000–10,000 gets you, what pushes the price up, running costs, and what should be included.",
    date: "2026-07-27",
    category: "E-commerce",
    minutes: 6,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/svc-webdev.webp", alt: "A developer working on a laptop in a bright office", w: 1200, h: 675 },
    sections: [
      {
        ps: [
          "The direct answer: a professionally built e-commerce website in Qatar — custom design, not a template — typically costs QAR 8,000–10,000, and at Odysense that figure includes your first year of domain registration and hosting. More advanced stores cost more, depending on features and design. Here's what sits inside those numbers, so you can compare any quote you receive intelligently.",
        ],
      },
      {
        h: "What QAR 8,000–10,000 should include",
        list: [
          "Custom storefront design around your brand and catalogue — not a purchased theme with your logo dropped in.",
          "Full store build: product pages, cart, checkout, and the payment gateway integration GCC customers actually use.",
          "Domain registration and hosting for the first year — the running costs handled upfront.",
          "Mobile-first build and testing, because that's where Gulf customers shop.",
          "The management layer: with Odysense builds, our Store Portal platform — products, orders, invoicing, POS and analytics in one dashboard — is included free for the first year.",
        ],
      },
      {
        h: "What pushes the price above that",
        ps: [
          "Complexity is the honest answer, and it comes in predictable forms: large or complicated catalogues (hundreds of products, many variants), custom features (subscriptions, bookings, loyalty programs, marketplace mechanics), integrations with ERPs or courier systems, bilingual Arabic/English content with proper RTL design, and advanced design ambitions like custom animations or interactive product experiences. None of these are padding — each is real work — but a good agency will itemize them so you can choose what earns its cost.",
        ],
      },
      {
        h: "The costs after launch — ask about them upfront",
        ps: [
          "Year two is where cheap builds get expensive. Ask any agency: what do domain, hosting and maintenance cost after the first year? What does a small change cost? Who owns everything if we part ways? With our builds, ongoing store management runs through Store Portal (QAR 170/month after the free first year, or QAR 150/month billed yearly), and optional managed services — from automated backups to full order management — are priced openly, so there are no surprise invoices.",
        ],
      },
      {
        ps: [
          "If you're budgeting a store for Qatar or the wider GCC, send us your product range and requirements — you'll get a fixed, itemized quote, usually within two business days, and an honest recommendation on which platform fits.",
        ],
      },
    ],
  },
  {
    slug: "store-portal-woocommerce-management",
    metaTitle: "Manage WooCommerce Without the WordPress Admin",
    title: "Running a WooCommerce store without wrestling the WordPress admin",
    description:
      "Why store owners struggle with the default WooCommerce admin — and how Store Portal turns daily operations into a mobile-first dashboard staff can use on day one.",
    date: "2026-07-27",
    category: "Store Portal",
    minutes: 6,
    relatedService: { label: "Store Portal — e-commerce operations", href: "/products/store-portal" },
    image: { src: "/images/shot-portal-dashboard.webp", alt: "The Store Portal dashboard for a WooCommerce store", w: 1209, h: 678 },
    sections: [
      {
        ps: [
          "You can run a WooCommerce store without the WordPress admin by using Store Portal: a mobile-first portal for products, orders and invoices, a built-in POS and sales analytics, plus AI Virtual Try-On for fashion stores. It sits on top of your own WooCommerce store as a plugin, so your data never leaves it, and it's free for the first year with every Odysense e-commerce build.",
          "The problem it solves is famous: WooCommerce lets you own everything and do almost anything, but its admin was built for WordPress users, not shopkeepers. Finding today's orders, updating twenty prices, printing an invoice: all possible, none pleasant, and every new staff member needs WordPress training before they can do their actual job.",
        ],
      },
      {
        h: "The operations gap",
        ps: [
          "Watch a store team work and the friction is always the same tasks: bulk price updates before a promotion, importing a new season's products from a spreadsheet, checking what's low on stock, printing packing slips for the day's orders, and answering \"how did we do this month?\" without exporting anything. These are operator jobs, and the default admin makes each one a small expedition. That gap is exactly what we built Store Portal to close — a dedicated portal on top of your own WooCommerce store, organized around the jobs, not the data models.",
        ],
      },
      {
        h: "What day-to-day looks like in the portal",
        list: [
          "Products — search and filter everything, select in bulk and change prices, stock or status in one action; import a CSV with preview and rollback; duplicate a product for a seasonal color run in one click; print barcode and QR labels.",
          "Orders — a live dashboard by status, branded PDF invoices and packing slips printed straight from the order, and a peak-hours heatmap that tells you when to schedule staff.",
          "Counter sales — a built-in POS any staff member can run on a tablet: scan, discount, take cash or card, reconcile the shift in one click.",
          "Numbers — revenue, top products, coupon performance and customer lifetime value in one dashboard, on your phone.",
          "And because it's a plugin on your WordPress installation, your data never leaves your own store — the regular admin stays right there for your developer.",
        ],
      },
      {
        h: "The feature nobody else has: AI Virtual Try-On",
        ps: [
          "For fashion retailers, Store Portal ships something genuinely rare: customers can see themselves wearing your products before buying. They upload a photo — or just a face photo plus measurements — and the AI generates a photorealistic try-on with fit scoring and styling tips. Fashion's biggest cost is returns, and \"didn't look as expected\" is the biggest reason; every convincing try-on is a return avoided. The portal tracks which try-ons turned into sales, so the ROI isn't a feeling — it's a report.",
        ],
      },
      {
        h: "What it costs",
        ps: [
          "If Odysense builds your e-commerce store, Store Portal is included free for the first year. After that it's QAR 170/month — or QAR 150/month billed yearly — with optional add-ons (WhatsApp and SMS notifications, automated backups, managed SEO, email marketing automation and more) priced openly so the platform grows with the store. Ask us for a walkthrough on a real store — it makes the case better than any article.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-automation-for-website",
    metaTitle: "How to Automate WhatsApp Messages for Business",
    title: "How to automate WhatsApp messages for your business (and your website)",
    description:
      "How to automate WhatsApp messages: what the free Business app can do, when you need the API, what to automate first, the 24-hour rule, costs and setup steps.",
    date: "2026-06-20",
    updated: "2026-10-29",
    category: "WASL",
    minutes: 9,
    relatedService: { label: "WASL — WhatsApp AI platform", href: "/products/wasl" },
    image: { src: "/images/shot-wasl-chat.webp", alt: "An automated WhatsApp conversation previewed in WASL", w: 612, h: 576 },
    sections: [
      {
        ps: [
          "To automate WhatsApp messages for a business, you have two routes. The free WhatsApp Business app can send a greeting, an away message and saved quick replies from one phone. For anything more (bots that answer questions, order and booking notifications sent by your website, reminders, campaigns to opted-in customers and a shared team inbox) you need the official WhatsApp Business Platform, the Cloud API, through a platform such as our WASL. The rules that matter most are opt-in, approved templates for messages you start, and the 24-hour window for free-form replies.",
          "This guide covers what each route can do, which messages to automate first, how your website fits in, what it costs and how to set it up without getting your number restricted.",
        ],
      },
      {
        h: "Route 1: the free WhatsApp Business app",
        ps: [
          "The WhatsApp Business app, free on Android and iPhone, includes three simple automations: a greeting message sent the first time someone writes to you or after a period of silence, an away message outside the hours you set, and quick replies, which are saved answers you insert with a shortcut. It also has labels to sort chats and a catalogue to show products.",
          "That is enough for a small business where one person answers on one phone. It isn't real automation, though: nothing is sent when an order is placed on your website, nobody else can reply from the same number unless they use linked devices, and there are no bots that understand a question and answer it.",
        ],
      },
      {
        h: "Route 2: the WhatsApp Business Platform (Cloud API)",
        ps: [
          "The WhatsApp Business Platform is Meta's official API. Your number runs in the cloud instead of on a phone, so your website, store, booking system or CRM can send messages automatically, bots can reply around the clock, and several agents can share one inbox. You use it through a platform that provides the inbox, bot builder and integrations, because the API itself has no screen to work in.",
          "Since 2026 a number can use the WhatsApp Business app and the Cloud API at the same time (Meta calls this coexistence), so you don't have to give up the app on your main phone to add automation.",
        ],
      },
      {
        h: "What to automate first",
        list: [
          "Order and booking confirmations, sent the moment a customer completes checkout or a reservation on your website.",
          "Delivery and status updates triggered by your store or system, which cut the \"where is my order?\" messages.",
          "Appointment and payment reminders, which reduce no-shows and late payments.",
          "Answers to the questions everyone asks: prices, opening hours, location, delivery areas and how to order.",
          "Lead capture: collect a name, the service someone wants and a good time to call, then pass the chat to a salesperson.",
          "Abandoned-cart reminders for e-commerce, sent only to customers who agreed to receive messages.",
        ],
      },
      {
        h: "How your website connects to WhatsApp",
        ps: [
          "A website plays two roles. First, it's the entry point: a click-to-chat button or link opens WhatsApp with a pre-filled message, so a visitor can ask a question in one tap instead of filling in a form. Most visitors in the Gulf would rather send a WhatsApp than wait for an email reply, and from that first message a bot can greet them, answer common questions and collect details before a person joins.",
          "Second, the website is a trigger. When something happens on your site, such as an order, a booking, a form submission or a payment, it calls the WhatsApp platform, which sends the matching template to the customer. On WooCommerce or Shopify this is usually a plugin or webhook; on a custom site it's a short integration with the platform's API.",
        ],
      },
      {
        h: "The rules: templates, the 24-hour window and opt-in",
        list: [
          "Opt-in first: you may only start conversations with people who agreed to receive WhatsApp messages from you, for example with a tick box at checkout. Messaging people who never opted in leads to blocks, reports and a restricted number.",
          "Templates for messages you start: any message you send first, such as an order confirmation, a reminder or a campaign, must use a template Meta has approved, in the category it belongs to (marketing, utility or authentication).",
          "The 24-hour window: when a customer messages you, you can reply freely, by a person or a bot, for 24 hours after their last message. After that, only templates can be sent.",
          "A human route: always give customers a way to reach a person, and hand over chats the bot can't handle instead of looping.",
        ],
      },
      {
        h: "What WhatsApp automation costs",
        ps: [
          "There are two costs. Meta charges per message for templates, with rates that depend on the category and the recipient's country, and from 1 October 2026 it also charges for service messages (free-form replies inside the 24-hour window) after the first 1,000 a month on each business number. On top of that you pay for the platform you use. With WASL that's pay-as-you-go credits, so you can see what each message costs and set spending limits.",
          "Automation usually pays for itself through the staff time it saves and the orders it recovers, but it's worth checking which automated replies are useful before sending thousands of them, now that replies aren't free.",
        ],
      },
      {
        h: "Setting it up, step by step",
        list: [
          "Verify your business in Meta Business Manager and choose the number you'll use. It can be the number your customers already know.",
          "Connect the number to the WhatsApp Business Platform through your chosen provider.",
          "Write and submit your templates: order confirmation, shipping update, reminder and any campaigns.",
          "Connect your website or store so each event sends the right template, and add a click-to-chat button to your key pages.",
          "Build the bot for common questions, with a clear handover to your team.",
          "Test everything with your own phone, then switch it on and watch the first weeks of conversations closely.",
        ],
      },
      {
        h: "Mistakes that get numbers restricted",
        ps: [
          "Sending campaigns to bought or old contact lists, sending too often, writing templates that hide their purpose and leaving customers stuck in a bot are the usual causes of low quality ratings and messaging limits. Keep campaigns relevant, let people opt out easily, and measure replies and blocks, not just messages sent.",
        ],
      },
      {
        ps: [
          "WASL, our WhatsApp platform, connects your website to WhatsApp end to end: click-to-chat capture, auto-reply bots, order and booking notifications, broadcasts to opted-in customers and a shared team inbox, on the official Cloud API. Ask us for a demo on your own number, or book a free consultation and we'll map out which messages to automate first.",
        ],
      },
    ],
    sources: [
      { label: "Meta for Developers: Pricing on the WhatsApp Business Platform", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
      { label: "Meta for Developers: Onboarding WhatsApp Business app users (coexistence)", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/" },
      { label: "Meta for Developers: WhatsApp Business Platform overview", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/overview" },
    ],
    relatedPosts: ["whatsapp-auto-reply-bots-that-help", "whatsapp-order-notifications-ecommerce", "whatsapp-new-features"],
  },
  {
    slug: "whatsapp-new-features",
    metaTitle: "WhatsApp New Features 2026: The Latest Updates",
    title: "WhatsApp new features 2026: every update so far, and what it means for business",
    description:
      "Every major WhatsApp update of 2026: usernames, guest calling, stronger account security, Status ads and the October Business API pricing change, sourced from Meta.",
    date: "2026-06-10",
    updated: "2026-10-29",
    category: "WASL",
    minutes: 8,
    relatedService: { label: "WhatsApp Business API in Qatar", href: "/whatsapp-business-api-qatar" },
    image: { src: "/images/blog-licence-phone.webp", alt: "Hands holding a smartphone with a gradient screen", w: 1200, h: 800 },
    sections: [
      {
        ps: [
          "The biggest WhatsApp updates of 2026 so far are usernames (reservations opened on 29 June and the feature is rolling out country by country), guest calling for people who don't have WhatsApp (14 October), a full password for two-step verification and support for several passkeys (25 August), and, for businesses, per-message billing for service messages from 1 October, with the first 1,000 a month free on each number. Below is each update in date order, followed by what it changes if you run a business in Qatar or the wider GCC.",
          "Meta rolls most features out gradually, so some of them may not have reached your phone or your country yet. We update this article as new releases are announced; every claim is linked to Meta's own announcement or documentation in the sources at the end.",
        ],
      },
      {
        h: "WhatsApp's 2026 updates at a glance",
        list: [
          "Usernames (from 29 June 2026): an optional handle you can share instead of your phone number. Reserve it under Settings → Account → Username; it switches on when your country's rollout reaches you.",
          "Business usernames and business-scoped user IDs: businesses can reserve a username too, and the WhatsApp Business Platform identifies customers who hide their number with a business-scoped user ID (BSUID).",
          "Account security (25 August 2026): two-step verification moves from a six-digit PIN to a longer alphanumeric password, you can add more than one passkey, and Android shows more context about unknown callers.",
          "Guest calling (14 October 2026): invite anyone to a WhatsApp call with a link, even people without an account. Guests join from a computer browser and wait until the host admits them.",
          "Business app and API on one number: the WhatsApp Business app and the Cloud API can run on the same number (\"coexistence\"), so a team can keep the app and add automation.",
          "Service-message billing (1 October 2026): replies inside the 24-hour customer service window are now charged per message after 1,000 free each month per business number.",
        ],
      },
      {
        h: "Usernames: chat without sharing your number",
        ps: [
          "WhatsApp opened username reservations on 29 June 2026. A username is optional and works like a handle: people can start a chat with you by typing it, without ever seeing your phone number. There is no public directory and no suggestion list, so someone needs your exact username to reach you for the first time. When the feature reaches your country you get a notice in the app.",
          "For businesses this is the change that needs the most preparation. Reserve your brand's username early, before someone else takes the obvious one. If you use the WhatsApp Business Platform, customers who adopt usernames can message you without their phone number being shared, and the platform identifies them with a business-scoped user ID instead. Any system that matches WhatsApp chats to customer records by phone number (a CRM, an order system, a loyalty programme) needs to handle that ID. Ask your provider whether it already does.",
        ],
      },
      {
        h: "Stronger account security",
        ps: [
          "On 25 August 2026 WhatsApp replaced the six-digit two-step verification PIN with a full password that can be longer and include letters and special characters. Accounts can now also hold more than one passkey, which helps anyone who uses both an Android phone and an iPhone, and on Android you see more about a caller who isn't in your contacts, such as the country code and any groups you share.",
          "If your business runs WhatsApp on shared phones, this is a good moment to set a proper two-step password on every one of them and record who holds it. Taking over an account with a stolen verification code is a well-known WhatsApp scam, and a strong password is the main defence.",
        ],
      },
      {
        h: "Guest calling: invite anyone to a call",
        ps: [
          "Since 14 October 2026 you can create a call link from the Calls tab and send it to anyone, including people who don't use WhatsApp. Guests type their name in a computer browser and wait in a waiting room until the host lets them in, and calls can hold up to 32 people. Guests can't see other participants' phone numbers, send messages or add anyone to the call.",
          "In practice this makes WhatsApp usable for client meetings with people outside the Gulf, where not everyone has the app, without moving to a separate video-call tool.",
        ],
      },
      {
        h: "Status ads, promoted channels and channel subscriptions",
        ps: [
          "WhatsApp's Updates tab, which holds Status and Channels, now carries three business features that Meta announced in June 2025 and has been rolling out market by market: ads in Status that open a chat with the advertiser, promoted channels in the channel directory, and paid channel subscriptions. Meta says ads stay in the Updates tab and personal chats remain ad-free and end-to-end encrypted.",
          "Status ads are bought through Meta Ads Manager alongside Facebook and Instagram campaigns. For brands in Qatar and Saudi Arabia that already sell through WhatsApp conversations, an ad that opens a chat directly is worth testing, provided someone (or a well-designed bot) is ready to answer.",
        ],
      },
      {
        h: "For businesses: what changed on the WhatsApp Business Platform",
        list: [
          "Service messages are billable from 1 October 2026. Free-form replies inside the 24-hour window used to cost nothing; now each business number gets 1,000 free service messages a month and pays a per-message rate after that. Rates depend on the recipient's country, so check Meta's rate card for your markets.",
          "Calling on the Cloud API keeps growing: calls a customer starts are free, voicemail became generally available in June 2026 and call recording with transcription followed at the end of June.",
          "Marketing templates can be sent with a maximum price you set, a feature in beta that Meta is opening to all partners from October 2026.",
          "Business app users can connect the same number to the Cloud API through Meta's onboarding flow, and since May 2026 they can reconnect their API products after re-registering the app.",
          "The platform's messaging and calling APIs now accept business-scoped user IDs, so automation keeps working when a customer messages you by username.",
        ],
      },
      {
        h: "What to do now if you sell in Qatar or the GCC",
        list: [
          "Reserve your business username in the WhatsApp Business app or through your API provider, using your brand name exactly as customers would type it.",
          "Check your message volume. If your team or bot sends thousands of replies a month, estimate the new service-message cost per number and decide whether every automated reply earns its place.",
          "Make sure your CRM or store integration can recognise customers by business-scoped user ID as well as by phone number before usernames reach your market.",
          "Set a two-step verification password on every phone that runs your business account.",
          "Test a Status ad that opens a chat, with clear opening hours and an auto-reply for out-of-hours messages.",
        ],
      },
      {
        h: "The older features that still matter most",
        ps: [
          "New releases get the headlines, but most of the value for a GCC business still comes from features that have been around for a while: interactive templates with buttons and quick replies, so customers can confirm or reschedule with one tap; catalogs and product messages that show items inside the chat; automatic order, delivery and appointment notifications sent from your own systems; and a shared team inbox on the official Cloud API. If those aren't in place yet, start there before chasing the newest feature.",
        ],
      },
      {
        ps: [
          "WASL, our WhatsApp platform, runs on the official Cloud API and brings templates, bots, broadcasts and a team inbox into one dashboard, so you don't have to track every release yourself. If you'd like to know how the October pricing change affects your message volume, or which of this year's features are worth switching on for your business, ask us for a free consultation.",
        ],
      },
    ],
    sources: [
      { label: "WhatsApp Blog: It's time to reserve your WhatsApp username", url: "https://blog.whatsapp.com/its-time-to-reserve-your-whatsapp-username" },
      { label: "Meta Newsroom: New account security features for WhatsApp (August 2026)", url: "https://about.fb.com/news/2026/08/new-account-security-features-for-whatsapp/" },
      { label: "Meta Newsroom: Now you can invite anyone to a WhatsApp call (October 2026)", url: "https://about.fb.com/news/2026/10/introducing-whatsapp-guest-calling/" },
      { label: "Meta Newsroom: Helping you find more channels and businesses on WhatsApp", url: "https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/" },
      { label: "Meta for Developers: Pricing on the WhatsApp Business Platform", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
      { label: "Meta for Developers: Business-scoped user IDs", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/" },
      { label: "Meta for Developers: Onboarding WhatsApp Business app users (coexistence)", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/" },
      { label: "Meta for Developers: WhatsApp Business Platform changelog", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog" },
    ],
    relatedPosts: ["whatsapp-business-api-qatar-guide", "whatsapp-automation-for-website", "whatsapp-auto-reply-bots-that-help"],
  },
  {
    slug: "how-software-streamlines-business-operations",
    metaTitle: "How Custom Software Streamlines Operations",
    title: "How custom software streamlines business operations (with real examples)",
    description:
      "When spreadsheets and off-the-shelf tools stop scaling, custom software takes over. How tailored web applications remove the manual work slowing businesses down.",
    date: "2026-05-28",
    category: "Software",
    minutes: 6,
    relatedService: { label: "Software development in Qatar", href: "/software-development-company-qatar" },
    image: { src: "/images/studio-code.webp", alt: "A developer writing code at a workstation", w: 840, h: 1200 },
    sections: [
      { ps: ["Every growing business hits the same wall: the spreadsheet that ran everything becomes the thing slowing everything down. Custom software exists for that moment — not to look impressive, but to remove the manual, repetitive, error-prone work that quietly eats hours every week."] },
      { h: "Where custom software pays off fastest", list: ["Manual data re-entry between systems — the classic time sink, eliminated by connecting them.", "Approval and workflow chains run over email and chat — replaced by a system that tracks state.", "Reporting assembled by hand each week — replaced by a live dashboard.", "Customer-facing portals — letting clients self-serve what your team currently handles manually."] },
      { h: "Our own products are the proof", ps: ["We don't just build software for clients — we run our own. QFlow streamlines restaurant operations, WASL automates customer messaging, Store Portal replaces the WooCommerce admin for shop staff. Living with the consequences of our own architecture decisions is exactly what makes us build better systems for clients."] },
      { ps: ["If a process in your business runs on spreadsheets, email threads and copy-paste, it's a candidate for automation. Tell us the problem — we'll propose a practical, phased build, starting with the piece that saves the most time first."] },
    ],
  },
  {
    slug: "exploring-the-evolution-of-design-trends",
    metaTitle: "Web Design Trends: Which Ones Actually Last",
    title: "The evolution of web design trends — and which ones actually last",
    description:
      "Web design trends come and go, but a few principles endure. A practical look at what's shaping websites in 2026 and what's just noise.",
    date: "2026-05-15",
    category: "Web design",
    minutes: 5,
    relatedService: { label: "Website design in Qatar", href: "/website-design-company-in-qatar" },
    image: { src: "/images/card-webdesign.webp", alt: "A designer sketching a car on screen and on paper", w: 600, h: 800 },
    sections: [
      { ps: ["Design trends are seductive and mostly disposable. The websites that age well aren't the ones that chased every fashion — they're the ones built on principles that don't expire. Here's how to tell the difference in 2026."] },
      { h: "Trends worth adopting", list: ["Performance as design — fast-loading, lightweight pages, because speed is now a core part of the experience (and a ranking factor).", "Purposeful motion — subtle animation that guides attention, not decoration that distracts.", "Bold, confident typography — type doing the heavy lifting instead of stock imagery.", "Genuine accessibility — designs that work for everyone, which also happen to be clearer for everyone."] },
      { h: "The principles that never date", ps: ["Underneath the trends sit the things that always matter: clarity over cleverness, a design built around what the user is trying to do, consistency across every page, and restraint. A site that respects those will look current far longer than one assembled from this year's effects."] },
      { ps: ["We design websites to be distinctive and durable — modern where it serves the user, timeless where it counts. See how that looks across our work, or tell us about your project."] },
    ],
  },
  {
    slug: "showcasing-beautiful-and-functional-designs",
    metaTitle: "Beautiful and Functional Web Design",
    title: "Beautiful and functional: why great design is never just how it looks",
    description:
      "The best designs are beautiful and functional at once. How Odysense balances aesthetics with usability, performance and conversion in every build.",
    date: "2026-05-05",
    category: "Web design",
    minutes: 5,
    relatedService: { label: "Website design in Qatar", href: "/website-design-company-in-qatar" },
    image: { src: "/images/home-design.webp", alt: "Brand identity covers in yellow, orange and red laid out on a white wall", w: 1200, h: 801 },
    sections: [
      { ps: ["\"Make it beautiful\" and \"make it work\" are often treated as a trade-off. They aren't. The best digital products are beautiful because they work — every visual decision also serving a purpose. Here's how we hold both at once."] },
      { h: "Function is part of the beauty", list: ["A gorgeous site that loads slowly isn't gorgeous to the person waiting — speed is aesthetic.", "A striking layout that hides the buy button is a failure, however award-worthy it looks.", "Beautiful typography that's hard to read has failed at the one job type has.", "Motion that delays the task frustrates more than it delights."] },
      { h: "How we build both in", ps: ["We design around what the visitor is trying to do, then make that path beautiful — not the other way round. Performance, clear calls to action, accessibility and conversion are treated as design requirements from the first wireframe, not fixes bolted on after the pretty part is done."] },
      { ps: ["The result is work that looks like a serious brand and performs like one. Browse our projects, or tell us what you're building."] },
    ],
  },
  {
    slug: "qatar-performance-marketing-strategies",
    metaTitle: "Performance Marketing Strategies for Qatar",
    title: "Performance marketing strategies that work in Qatar's market",
    description:
      "Performance marketing in Qatar rewards a different playbook than global markets. What actually drives measurable results for GCC businesses in 2026.",
    date: "2026-04-22",
    category: "SEO",
    minutes: 6,
    relatedService: { label: "Digital marketing in Qatar", href: "/digital-marketing-agency-qatar" },
    image: { src: "/images/card-marketing.webp", alt: "A marketer planning a campaign on a wall of sticky notes", w: 900, h: 678 },
    sections: [
      { ps: ["Performance marketing — spend measured against results, not impressions — works differently in Qatar than in saturated global markets. Smaller, less crowded, and mobile-and-WhatsApp-first, this market rewards a specific playbook."] },
      { h: "What actually drives results here", list: ["WhatsApp as a conversion channel — in the GCC, a WhatsApp conversation often converts better than a form; track it as a real goal.", "Bilingual campaigns — Arabic creative frequently faces less competition and lower costs while reaching a huge audience.", "Local intent — geo-targeted, Qatar-specific campaigns beat broad regional spend.", "Landing pages that match the ad — sending paid traffic to a purpose-built page, not the homepage, is where most budgets are quietly wasted."] },
      { h: "Measure what matters", ps: ["Performance marketing lives or dies on tracking. Every riyal should be traceable to an outcome — a lead, a call, a WhatsApp conversation, a sale — not a vanity metric. Set up proper conversion tracking first, then scale what works and cut what doesn't. It sounds obvious; most campaigns still don't do it."] },
      { ps: ["We run performance marketing as the same team that builds the website and the tracking — so the landing page, the analytics and the ad account actually work together. Tell us your goals and we'll propose a plan with honest expectations."] },
    ],
  },
  {
    slug: "unlocking-brand-potential-the-power-of-neuro-marketing-in-qatars-digital-landscape",
    metaTitle: "Neuro-Marketing in Qatar's Digital Landscape",
    title: "Neuro-marketing in Qatar's digital landscape: designing for how people decide",
    description:
      "Neuro-marketing applies how the brain actually makes decisions to branding and design. A practical, honest look at what it means for GCC businesses.",
    date: "2026-04-10",
    category: "Branding",
    minutes: 6,
    relatedService: { label: "Branding agency in Qatar", href: "/branding-agency-qatar" },
    image: { src: "/images/blog-organic-texture.webp", alt: "A sculptural green surface with folds like a brain", w: 849, h: 1200 },
    sections: [
      { ps: ["\"Neuro-marketing\" sounds like a buzzword, and in the wrong hands it is one. Stripped of the hype, it's simply designing with an honest understanding of how people actually make decisions — quickly, emotionally, and visually — rather than how we pretend they do."] },
      { h: "The principles that hold up", list: ["First impressions are visual and fast — people judge a brand's credibility in milliseconds, mostly on design quality.", "Emotion precedes logic — people feel a decision, then justify it; brand and story do that work.", "Simplicity wins — every extra choice or step costs conversions; clarity is persuasion.", "Trust signals matter — reviews, recognizable clients and social proof lower the perceived risk of choosing you."] },
      { h: "Applying it honestly", ps: ["Used well, these principles make a brand clearer and more respectful of the customer's attention — not manipulative. A strong identity, a focused message, a fast and simple website, and genuine social proof: that's neuro-marketing in practice, and it's just good design taken seriously."] },
      { ps: ["We build brands and websites on exactly these foundations — clear, credible and designed for how people actually decide. Tell us about your brand and where it's headed."] },
    ],
  },
  {
    slug: "qstp-startup-programs-guide-qatar",
    metaTitle: "QSTP Startup Programs: A Founder's Guide",
    title: "QSTP startup programs explained: a founder's guide to Qatar's innovation hub",
    description:
      "A practical guide to Qatar Science & Technology Park's programs — Explore, Incubate, Accelerate and Expand — and how startups get funding, licensing and support.",
    date: "2026-07-28",
    category: "Startups",
    minutes: 8,
    relatedService: { label: "Software development in Qatar", href: "/software-development-company-qatar" },
    image: { src: "/images/blog-corridor.webp", alt: "A long modern corridor with timber columns and glass", w: 904, h: 1200 },
    sections: [
      {
        ps: [
          "If you're building a technology startup in Qatar, Qatar Science & Technology Park (QSTP) is almost certainly on your radar — and for good reason. Part of Qatar Foundation and based in Education City, it's the country's central innovation hub: over 300 companies, a startup-friendly free zone, and funding programs that have backed founders from first pitch to global scale. This guide breaks down what's actually on offer, so you can find the door that fits your stage.",
          "Full disclosure: Odysense is a QSTP-based company ourselves, listed in the park's own community directory. Much of what follows is the ecosystem as we've experienced it from the inside.",
        ],
      },
      {
        h: "Why QSTP, in numbers",
        ps: [
          "QSTP isn't a co-working space with a logo — it's a research and innovation park with serious weight behind it. International companies registered there have invested around $3 billion in R&D over the past 14 years; the park spans roughly 91 hectares at about 90% occupancy; and it has put tens of millions into fostering the entrepreneurial ecosystem directly. More than 300 companies are based there today, including 20 multinationals — Microsoft, Cisco, Siemens, Baker Hughes and others sit alongside homegrown startups. For a founder, that mix is the point: you're building next to both global R&D teams and the startups one stage ahead of you.",
        ],
      },
      {
        h: "The programs, by stage",
        ps: [
          "QSTP organizes its support around where you are in the journey. The four main tracks:",
        ],
        list: [
          "Explore — for the earliest stage: Internships, Hackathons, Ride and Pitch, and Creative Labs. This is where ideas get tested and talent gets discovered, before you've committed to a company.",
          "Incubate — for turning an idea into a company: the Incubate program and the Impact Engine Series help founders build the foundations, with mentorship and structure around the messy early phase.",
          "Accelerate — sector-focused acceleration in areas Qatar is investing in heavily: FemTech, WaterTech and AgriTech. These are for startups with a product, ready to grow fast in a defined domain.",
          "Expand — for companies with traction: Scale Ups and Enterprise programs help established startups grow and help larger organizations plug into the innovation ecosystem.",
        ],
      },
      {
        h: "Beyond the core tracks: community and funding",
        ps: [
          "Around the main programs sits a wider community layer worth knowing about: The 300, Fellowship and Ambassadorship community programs; a Summer Bootcamp for young innovators; Stars of Science, the long-running televised innovation competition; and — the one founders ask about most — the Tech Venture Fund, QSTP's investment vehicle. Multiple founders credit that fund with letting them double down on sales and marketing at the moment it mattered. The recurring theme in how alumni describe QSTP is partnership rather than transaction: as one CEO put it, the team asked \"how are WE doing,\" not \"how are you doing.\"",
        ],
      },
      {
        h: "The practical benefits of being based there",
        list: [
          "A streamlined free-zone business setup and licensing process — a real advantage when you're trying to move fast.",
          "Access to a talent pool from Education City's universities on your doorstep.",
          "Customizable workspace that scales with you, plus world-class facilities and connectivity.",
          "Proximity to Qatar Foundation's resources and to partner organizations like Invest Qatar and Startup Qatar.",
          "A network of seasoned founders and mentors who've navigated the same path.",
        ],
      },
      {
        h: "How to get in",
        ps: [
          "Start at the source: qstp.qa lists every program with its own application route, and the Join Us page is the front door. Match your honest stage to the right track — applying to an acceleration program before you have a product, or an incubation program when you're really still exploring, wastes everyone's time. If you're early, the Explore programs and community events (hackathons, bootcamps, AI meetups) are a low-commitment way to get inside the ecosystem before you formally apply.",
        ],
      },
      {
        h: "Where Odysense fits",
        ps: [
          "Once you're in a program, one thing becomes clear fast: investors and mentors want to see a real product, not a slide. That's where we come in. As a fellow QSTP company, Odysense designs and builds the websites, apps, e-commerce and software that turn a startup's pitch into something people can actually use — including our own products like WASL, QFlow and Store Portal, built and run from inside this same ecosystem.",
          "If you're a QSTP startup (or applying to be one) and you need a landing page for your raise, an MVP to test with users, or a full product build, that's exactly what we do — for neighbours. Tell us what you're building and we'll help you get it in front of users and investors.",
        ],
      },
    ],
  },
  {
    slug: "startup-mvp-development-qatar",
    metaTitle: "MVP Development for Startups in Qatar",
    title: "From pitch to product: how Qatar startups should approach their first build",
    description:
      "A practical guide to building your startup's first product (MVP) in Qatar — what to build first, what to skip, and how to spend limited runway wisely.",
    date: "2026-07-28",
    category: "Startups",
    minutes: 7,
    relatedService: { label: "Software development in Qatar", href: "/software-development-company-qatar" },
    image: { src: "/images/studio-collab.webp", alt: "Two colleagues reviewing a product together on a laptop", w: 904, h: 1200 },
    sections: [
      {
        ps: [
          "You've got the idea, maybe a spot in an accelerator, maybe early funding. Now comes the question that sinks more startups than any pitch: what do we actually build first? Building products in Qatar — for clients and for ourselves — has taught us that the answer is almost always \"less than you think, sooner than you're comfortable with.\"",
        ],
      },
      {
        h: "Build the smallest thing that proves the point",
        ps: [
          "A minimum viable product isn't a small version of your grand vision — it's the smallest thing that tests your single riskiest assumption. Before writing code, name the one belief your whole startup rests on (\"restaurants will pay to cut queue times,\" \"customers will try clothes on virtually before buying\") and build only what's needed to find out if it's true. Everything else is a distraction you're paying for with runway you can't spare.",
        ],
      },
      {
        h: "What to build first — and what to skip",
        list: [
          "Build: the one core workflow that delivers your promised value, end to end, even if rough around the edges.",
          "Build: a way to measure whether people actually use it — analytics from day one, not later.",
          "Skip (for now): user settings pages, admin panels you can fake with a spreadsheet, edge cases affecting 2% of users, and that second feature you're excited about.",
          "Skip (for now): premature scale — architecting for a million users you don't have yet is the most expensive form of procrastination.",
        ],
      },
      {
        h: "The build-vs-partner decision",
        ps: [
          "Most early founders can't hire a full product team, and shouldn't. The realistic options are a technical co-founder (great if you have one, slow and risky to go find one), freelancers (cheap, but you're now a project manager and quality is a lottery), or a development partner who's shipped products before. The right choice depends on whether software IS your product or merely enables it — but either way, in the early stage speed and getting real user feedback matter far more than owning every line of code from day one.",
        ],
      },
      {
        h: "A Qatar-specific note",
        ps: [
          "Building for this market has its own realities worth designing in from the start: bilingual Arabic/English from day one is far cheaper than retrofitting it; WhatsApp is your customers' default channel, so plan for it rather than bolting it on; and local payment and delivery integrations matter more here than global tutorials suggest. A team that already knows the GCC market saves you from learning these the expensive way.",
        ],
      },
      {
        h: "How Odysense helps founders",
        ps: [
          "We're a QSTP-based studio that has taken products from pitch to launch — our own (WASL, QFlow, Store Portal, ProSeek) and our clients'. For founders that means we can help scope the true MVP honestly (including talking you out of features), build it fast on modern, scalable foundations, and stay on as your product team as you grow — without you hiring one prematurely.",
          "If you're a founder in Qatar staring at that \"what do we build first?\" question, tell us about your idea and your riskiest assumption. We'll help you build the smallest thing that proves it.",
        ],
      },
    ],
  },
  {
    slug: "qatar-ecommerce-license-2026-explained",
    metaTitle: "Qatar E-commerce License (Decision 25) Explained",
    updated: "2026-10-06",
    relatedPosts: ["qatar-ecommerce-licence-qar-500-194-activities", "qatar-ecommerce-licence-store-compliance-checklist"],
    image: { src: "/images/blog-consultation.webp", alt: "Two people discussing a business plan at a laptop", w: 1200, h: 840 },
    title: "Qatar's new e-commerce license (Decision No. 25 of 2026), explained simply",
    description:
      "Qatar now lets you run an online business without a physical office under MoCI Decision No. 25 of 2026. What the e-commerce license means, who needs it, and how to comply.",
    date: "2026-07-29",
    category: "E-commerce",
    minutes: 7,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    sections: [
      {
        ps: [
          "Qatar's Decision No. 25 of 2026 lets eligible online businesses get a proper e-commerce licence without renting a physical office. Since September 2026 the licence itself is live: a QAR 500 issuance fee, 194 approved activities, applications through the Single Window platform, and a requirement to sell from a .qa or .com.qa domain registered through a CRA-approved provider. See our 2026 guide to the QAR 500 e-commerce licence for the details.",
          "For years, selling online in Qatar, especially through Instagram and WhatsApp, sat in a regulatory grey area: many sellers assumed that with no physical shop, the usual licensing rules didn't quite apply. That grey area is now gone, in a way that's good news for online businesses.",
          "This is a plain-English explainer of what changed. One note up front: Odysense builds e-commerce stores, we are not lawyers or a licensing agent — for the legal filing itself, use a qualified Qatari corporate-services or law firm. What follows is background to help you understand the landscape.",
        ],
      },
      {
        h: "What actually changed",
        ps: [
          "On 4 March 2026, Qatar's Ministry of Commerce and Industry (MoCI) issued Ministerial Decision No. 25 of 2026. It was published in the Official Gazette on 15 March and came into force on 16 March 2026 — it's the law right now, not a proposal. For the first time, it creates a dedicated licensing track for commercial activities conducted through electronic platforms that don't require physical premises. In plain terms: certain online businesses can now be licensed without a brick-and-mortar office, storefront or warehouse.",
        ],
      },
      {
        h: "Who this affects",
        ps: [
          "The Decision defines e-commerce broadly — the sale of goods or provision of services through websites, and explicitly including apps and social media channels. So it reaches well beyond classic web-shops:",
        ],
        list: [
          "Instagram and social-media sellers who've operated informally until now.",
          "App-based and website-based online stores.",
          "Home-based and online-first businesses that never needed a shopfront.",
          "Existing licensed businesses adding online sales channels.",
        ],
      },
      {
        h: "The key requirements, as reported",
        list: [
          "A licence is mandatory — no commercial activity may be conducted online without obtaining an e-commerce licence from MoCI and paying the applicable fees.",
          "It builds on commercial registration — the e-commerce licence isn't a standalone permit; it sits on top of your existing Commercial Register entry, so you generally need to be registered with MoCI first.",
          "Register the specific platform — you register the actual website, app or social-media channel you sell on. Widely reported guidance is that operating across multiple platforms requires a separate licence for each.",
          "Approved activities only — the exemption from physical premises applies to specific commercial activities approved by MoCI. The September 2026 launch confirmed 194 approved activities, so your exact activity needs checking against that list.",
          "A Qatari domain — announced with the September 2026 launch: the business's website must use a .qa or .com.qa domain registered through one of eight CRA-approved providers.",
          "Consumer-disclosure duties — licensed sellers must clearly display their commercial registration and e-commerce licence numbers, contact and customer-service details, product information with exchange/return policies, and complaint-handling procedures.",
          "Personal sales excluded — genuinely personal, non-commercial-volume transactions are outside the framework.",
        ],
      },
      {
        h: "Why this is good news, not red tape",
        ps: [
          "It's easy to read \"new licence required\" as a burden, but for serious online sellers it's the opposite. Removing the physical-premises requirement strips out the single biggest fixed cost of going legitimate — an office lease you didn't need. It lowers the barrier to entry for startups and SMEs, and it lets you operate with the credibility of a licensed business: displaying a real licence number builds exactly the trust that converts hesitant online buyers. The grey market was never an advantage; it was a ceiling.",
        ],
      },
      {
        h: "Where Odysense fits in",
        ps: [
          "Getting the licence is the legal step — building the business is ours. Once you're set up to sell online legally, you need a store that actually sells: fast, bilingual, mobile-first, with local payment gateways and the licence and policy details displayed exactly as the new rules require. That's precisely what we build, and every Odysense e-commerce store is designed with these disclosure requirements in mind — licence numbers, return policies and customer-service channels built into the design, not bolted on.",
          "Thinking about turning an Instagram shop or an idea into a proper licensed store? Request a free technical consultation — we'll walk you through what building the store involves and point you to the right partners for the licensing side.",
        ],
      },
    ],
  },
  {
    slug: "start-online-business-qatar-without-office",
    metaTitle: "Start an Online Business in Qatar, No Office",
    updated: "2026-10-06",
    relatedPosts: ["qatar-ecommerce-licence-qar-500-194-activities", "qa-domain-online-store-qatar"],
    image: { src: "/images/blog-home-office.webp", alt: "A simple desk setup with a monitor and lamp in a home office", w: 840, h: 1200 },
    title: "How to start an online business in Qatar without an office (2026)",
    description:
      "Qatar's 2026 rules let you launch an online store without a physical office. A step-by-step path from idea to a licensed, selling e-commerce business.",
    date: "2026-07-29",
    category: "E-commerce",
    minutes: 7,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    sections: [
      {
        ps: [
          "To start an online business in Qatar without an office, confirm your activity is on MoCI's approved list, register in the Commercial Register and apply for the e-commerce licence through the Single Window platform (QAR 500 issuance fee), register a .qa or .com.qa domain through a CRA-approved provider, then build and launch the store. Since March 2026, MoCI's Ministerial Decision No. 25 of 2026 lets eligible e-commerce activities be licensed without a physical office, removing the biggest cost that used to stand between an idea and a legitimate online store. Here's the practical path, step by step.",
          "A quick honesty note: Odysense designs and builds the store; we are not a licensing agent or law firm. For the licence itself, work with a qualified Qatari corporate-services provider. This is the build-side roadmap.",
        ],
      },
      {
        h: "Step 1 — Nail down what you're selling",
        ps: [
          "Before anything official, get specific about your products or services and your market. This matters legally too: the office-free framework applies only to specific commercial activities approved by MoCI, so part of this step is confirming your activity is on the approved list. It also shapes everything about the store — a fashion boutique, a home-kitchen brand and a digital-services seller need very different builds.",
        ],
      },
      {
        h: "Step 2 — Get registered and licensed",
        ps: [
          "This is the legal layer, best handled with a professional. In broad terms: you'll need to be in Qatar's Commercial Register with MoCI, then obtain the e-commerce licence for the specific platform you'll sell on — remembering that widely reported guidance says each platform (your website, an app, a social channel) may need its own licence. A good corporate-services firm handles this quickly now that the physical-office requirement is gone.",
          "Update, September 2026: MoCI has since opened applications through the Single Window platform, with a QAR 500 licence issuance fee and 194 approved activities. Your website must also use a .qa or .com.qa domain registered through a CRA-approved provider, so register it before the store is built.",
        ],
      },
      {
        h: "Step 3 — Build the store (this is us)",
        ps: [
          "This is where an idea becomes a business people can actually buy from. A store built for the Qatar market needs:",
        ],
        list: [
          "Custom, mobile-first design — most Gulf shoppers buy on their phones; the store must be flawless there first.",
          "Local payment gateways — the cards and wallets Qatari customers actually use, integrated and tested.",
          "Bilingual Arabic/English — a real sales advantage in this market, planned in from the start.",
          "Compliance built in — your licence number, contact and customer-service details, and clear return/exchange policies displayed exactly as Decision No. 25 requires.",
          "A .qa domain — the store runs on the .qa or .com.qa address the licence requires, with SSL and business email set up alongside it.",
          "WhatsApp integration — order confirmations and support on the channel your customers actually answer.",
        ],
      },
      {
        h: "Step 4 — Launch, manage and grow",
        ps: [
          "A store isn't done at launch — it needs running. That's why every Odysense e-commerce build includes Store Portal, our management platform, free for the first year: products, orders, invoicing, a built-in POS and analytics in one mobile-first dashboard, so you can run the whole business from your phone. From there, growth work — SEO, WhatsApp marketing, content — compounds over time.",
        ],
      },
      {
        h: "Start with a free consultation",
        ps: [
          "The office-free licence has removed the hardest barrier to selling online in Qatar legitimately. The remaining question is simply building a store worth buying from. That part we know well — e-commerce is our deepest specialty, with stores built for GCC brands from fashion boutiques to multi-product shops.",
          "Request a free technical consultation and we'll map out exactly what your store needs, what it costs, and how to get from idea to launched — and point you to trusted partners for the licensing side.",
        ],
      },
    ],
  },
  {
    slug: "qatar-ecommerce-licence-qar-500-194-activities",
    metaTitle: "Qatar E-commerce Licence 2026: QAR 500 Fee",
    relatedPosts: ["qa-domain-online-store-qatar", "qatar-ecommerce-licence-store-compliance-checklist", "start-online-business-qatar-without-office"],
    title: "Qatar e-commerce licence 2026: QAR 500 fee, 194 activities and the .qa domain rule",
    description:
      "MoCI's e-commerce licence is now live: a QAR 500 issuance fee, 194 approved activities, no office for eligible online businesses, and a .qa domain requirement. What it means and how to get your store ready.",
    date: "2026-10-06",
    category: "E-commerce",
    minutes: 8,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/blog-licence-phone.webp", alt: "Hands holding a smartphone, ready to shop online", w: 1200, h: 800 },
    sources: [
      { label: "Ministry of Commerce and Industry — e-commerce licence announcement", url: "https://www.moci.gov.qa/en/news/554" },
      {
        label: "The Peninsula — MoCI launches QR500 e-commerce licence for 194 business activities (17 Sept 2026)",
        url: "https://thepeninsulaqatar.com/article/17/09/2026/moci-launches-qr500-e-commerce-licence-for-194-business-activities",
      },
      {
        label: "Dentons — Qatar strengthens regulation of online businesses with new e-commerce licensing framework",
        url: "https://www.dentons.com/en/insights/articles/2026/april/20/qatar-strengthens-regulation-of-online-businesses-with-new-ecommerce-licensing-framework",
      },
      {
        label: "Sultan Al-Abdulla & Partners — Qatar issues Decision No. 25 of 2026",
        url: "https://qatarlaw.com/news/qatar-issues-decision-no-25-of-2026-regulating-e-commerce-activities-without-a-physical-presence-in-the-country",
      },
    ],
    sections: [
      {
        ps: [
          "Qatar's e-commerce licence costs QAR 500 to issue, covers 194 approved business activities, and requires your store to sell from a Qatari .qa domain. The Ministry of Commerce and Industry (MoCI) opened applications in mid-September 2026, putting into practice Ministerial Decision No. 25 of 2026, the rules issued in March that let eligible online businesses operate without a physical shop or office.",
          "This guide explains what was announced, what it means for online sellers, and what to do to get a store ready. One note up front: Odysense designs and builds e-commerce stores. We are not a law firm or a licensing agent, and we don't issue licences. The details below are summarised from MoCI's announcement and published legal commentary; always confirm the current requirements on the Single Window platform or with a qualified adviser before you apply.",
        ],
      },
      {
        h: "The short version",
        list: [
          "Fee: QAR 500 for the licence issuance, according to MoCI's announcement.",
          "Scope: 194 approved business activities can be carried out under the licence.",
          "No office: eligible online-only activities don't need a physical shop or commercial office.",
          "Domain: the business's website must use a .qa or .com.qa domain, registered through one of the eight service providers approved and regulated by the Communications Regulatory Authority (CRA).",
          "Application: online, through the government's Single Window platform.",
          "Platforms: the rules cover selling through websites, apps and commercial social media channels such as Instagram or TikTok shops. Genuinely personal, non-commercial transactions are outside the framework.",
        ],
      },
      {
        h: "Where the licence comes from",
        ps: [
          "The legal basis is Ministerial Decision No. 25 of 2026, which MoCI issued on 4 March 2026. According to published legal summaries, it appeared in the Official Gazette on 15 March and came into force on 16 March 2026. The Decision created a dedicated licensing framework for commercial activities carried out through electronic platforms that don't need physical premises in Qatar.",
          "What changed in September is that the licence itself became available, with the fee, the list of approved activities and the domain requirement announced alongside it. If you read about Decision No. 25 earlier in the year, the September announcement fills in the practical details.",
        ],
      },
      {
        h: "What the QAR 500 covers",
        ps: [
          "MoCI describes QAR 500 as the licence issuance fee. Several business-setup guides describe it as an annual fee with a one-year validity that you renew, so plan for it as a recurring cost and check the current terms in the Single Window when you apply.",
          "The licence fee is only one line in the budget. A realistic plan for a new online business in Qatar also includes your commercial registration, your .qa domain, the website or store itself, a payment gateway, and the time to set up products, policies and delivery. None of these are expensive individually, but it helps to see them together before you commit.",
        ],
      },
      {
        h: "The 194 approved activities",
        ps: [
          "The licence is not a blanket permission to sell anything online. It covers a defined list of 194 approved activities. In its announcement, the Ministry highlighted examples including fashion design and related products, consulting services across various fields, digital design services, AI consulting and solutions, photography activities and translation services.",
          "The first practical step is to find your exact activity on the approved list. If it's there, the office-free route is likely open to you. If it isn't, you may need a different licence type or additional approvals, depending on what you sell. Products that are regulated in their own right can carry extra requirements whatever the sales channel, so check those early rather than discovering them after the store is built.",
        ],
      },
      {
        h: "No office: what that really means",
        ps: [
          "For years, a common obstacle for small online sellers in Qatar was the need to rent premises they didn't actually use. For eligible activities, the new framework removes that requirement: you can run the business from a website, an app or a commercial social channel without a shop or office.",
          "That lowers the cost of starting properly, and it makes it practical for home-based sellers, freelancers and online-first brands to operate as licensed businesses. It doesn't remove your other obligations as a business owner, so treat \"no office\" as \"no premises requirement\" rather than \"no paperwork\".",
        ],
      },
      {
        h: "The .qa domain requirement",
        ps: [
          "One detail matters a great deal for anyone building or rebuilding a store: according to the announcement, businesses operating under the e-commerce licence must use a domain ending in .qa or .com.qa, registered through one of eight CRA-approved providers.",
          "If you already sell from a .com address, that doesn't mean starting over. It means planning the move: registering the .qa domain, pointing the store at it, and redirecting your old address properly so you keep your search rankings and customers' bookmarks. We cover how to do that without losing traffic in our guide to moving an online store to a .qa domain.",
        ],
      },
      {
        h: "Which platforms it covers",
        ps: [
          "The framework defines e-commerce broadly: selling goods or providing services through websites, apps and commercial social media channels. That reaches well beyond classic web shops. Instagram sellers, TikTok shops and businesses that take orders through social channels are all part of the picture once the activity is commercial.",
          "Published legal commentary on Decision No. 25 also notes that each electronic platform needs its own licence, with the platform named in the licence details. If you sell through a website and an Instagram shop, for example, check how many licences your setup needs before you apply.",
        ],
      },
      {
        h: "How to apply, step by step",
        ps: [
          "The exact steps and documents are set by the Single Window platform and may change, so treat this as an orientation rather than a filing guide:",
        ],
        list: [
          "Confirm your activity is on MoCI's list of 194 approved activities.",
          "Make sure your commercial registration is in place. The e-commerce licence builds on it rather than replacing it.",
          "Register your .qa or .com.qa domain through a CRA-approved provider.",
          "Prepare the platform you'll sell on, with the business details and policies it must display.",
          "Apply online through the Single Window platform and pay the licence fee.",
          "Once licensed, display your licence and registration details on the platform, and diarise the renewal.",
        ],
      },
      {
        h: "What your store has to show",
        ps: [
          "The Decision isn't only about getting licensed; it also sets out what licensed sellers must show their customers. According to legal summaries, that includes the commercial registration and e-commerce licence numbers, contact details and customer-service channels, clear product and service information, return and exchange policies, and how customers can make a complaint.",
          "These are easy to get right if they are designed into the store from the start, and awkward to bolt on later. Our e-commerce licence compliance checklist walks through each item and where it belongs on the site.",
        ],
      },
      {
        h: "What this means for Instagram and WhatsApp sellers",
        ps: [
          "If you've been selling informally through Instagram, TikTok or WhatsApp, the new licence is an opportunity rather than a threat. It gives you a clear, affordable route to operating as a licensed business, and a licence number you can display is a genuine trust signal for buyers who hesitate to pay an unfamiliar seller.",
          "It is also a natural moment to move from DMs to a proper store: a .qa website where customers can browse, pay by card and receive order updates automatically, with your social channels driving traffic to it instead of carrying the whole business.",
        ],
      },
      {
        h: "Get your store ready — start with a free consultation",
        ps: [
          "The licence is the legal step, and the store is where the business actually happens. Odysense builds e-commerce stores for brands in Qatar: mobile-first, bilingual Arabic and English, connected to the payment gateways Qatari customers use, and designed with the licence details, policies and customer-service channels the new rules call for. Every Odysense e-commerce build also includes Store Portal, our store management platform, free for the first year.",
          "We don't handle the licence application itself, and nothing here is legal advice. But if you're planning a new online store or moving an existing one onto a .qa domain, request a free technical consultation and we'll map out what the build involves, what it costs and how long it takes.",
        ],
      },
    ],
  },
  {
    slug: "qa-domain-online-store-qatar",
    metaTitle: ".qa Domain for Your Online Store: Setup & SEO",
    relatedPosts: ["qa-domain-rules-october-2026", "qatar-ecommerce-licence-qar-500-194-activities", "qatar-ecommerce-licence-store-compliance-checklist"],
    title: "Your Qatar online store needs a .qa domain: how to set it up or switch without losing SEO",
    description:
      "Qatar's e-commerce licence requires a .qa or .com.qa domain. How to choose and register one, and how to move an existing store from .com without losing search rankings.",
    date: "2026-10-06",
    updated: "2026-11-13",
    category: "E-commerce",
    minutes: 8,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/blog-qa-domain-store.webp", alt: "A store owner reviewing an online shop on a desktop screen", w: 1200, h: 673 },
    sources: [
      {
        label: "The Peninsula — MoCI launches QR500 e-commerce licence for 194 business activities (17 Sept 2026)",
        url: "https://thepeninsulaqatar.com/article/17/09/2026/moci-launches-qr500-e-commerce-licence-for-194-business-activities",
      },
      { label: "Ministry of Commerce and Industry — e-commerce licence announcement", url: "https://www.moci.gov.qa/en/news/554" },
    ],
    sections: [
      {
        ps: [
          "When Qatar's Ministry of Commerce and Industry launched its e-commerce licence in September 2026, one requirement caught many online sellers by surprise: businesses operating under the licence must use a website domain ending in .qa or .com.qa, registered through one of the eight service providers approved and regulated by the Communications Regulatory Authority (CRA).",
          "For new businesses, that's simply a decision to make on day one. For stores already trading on a .com address, it raises a sensible worry: will changing domain cost us our Google rankings? Done carelessly, it can. Done properly, a domain move is routine. This guide covers both situations.",
          "As always: Odysense builds and migrates online stores; we're not a law firm or licensing agent. Confirm the current licence requirements on the Single Window platform before you apply.",
        ],
      },
      {
        h: "Why the domain matters",
        ps: [
          "The domain rule ties a licensed online business to Qatar's own namespace, managed under the CRA's oversight. For customers, a .qa address is also a useful signal that they are buying from a business operating in Qatar, which matters when they're deciding whether to trust an unfamiliar store with their card details.",
          "For you, it means the domain is no longer just a branding choice. It's part of being licensed, so it's worth getting right before the store is built, not after.",
        ],
      },
      {
        h: ".qa or .com.qa?",
        ps: [
          "Both endings are accepted under the announced requirement, so the choice is mostly practical:",
        ],
        list: [
          ".qa is shorter and easier to say, type and print on packaging or social bios.",
          ".com.qa reads clearly as a commercial site and may be available when the .qa version of your name isn't.",
          "If budget allows, register both and redirect one to the other. It protects your brand and catches customers who type the other version.",
          "Keep the name itself short, easy to spell in English, and consistent with your social handles where possible.",
        ],
      },
      {
        h: "Register through an approved provider",
        ps: [
          "The announcement is specific that registration must go through one of the eight CRA-approved service providers. Check the current list on the official channels before you buy, and be wary of resellers who can't tell you which accredited provider actually holds the registration.",
          ".qa domains have their own registration rules and documents, which can differ from a typical .com purchase. Your provider will tell you what they need. Make sure the domain is registered in the business's name and that you, not a freelancer or agency, control the account, so renewals and changes stay in your hands.",
          "Those rules tightened on 22 October 2026. Registrars report that new .qa registrations now need a connection to Qatar, such as a Qatar ID, a Qatari commercial registration or trade licence, or a trademark registered in Qatar. Our guide to the new .qa domain rules covers what changed and what existing domain holders should check.",
        ],
      },
      {
        h: "Starting fresh: build on .qa from day one",
        ps: [
          "If you're launching a new store, the simplest path is to build directly on your .qa domain. A few things to set up at the same time:",
        ],
        list: [
          "An SSL certificate, so the store loads securely over https from the first visit.",
          "Business email on the same domain, with the records that help your order confirmations land in inboxes rather than spam.",
          "Your payment gateway configured with the .qa address, since gateways typically review the website you'll be taking payments on.",
          "Google Search Console and analytics set up on the new domain from launch, so you have data from day one.",
          "Social bios, WhatsApp Business profile and printed materials all pointing to the same address.",
        ],
      },
      {
        h: "Already selling on .com? Plan the move",
        ps: [
          "Moving an established store to a new domain is a well-understood process. The goal is that every visitor and every search engine following an old link lands on the exact equivalent page on the new domain, with no dead ends. The key steps:",
        ],
        list: [
          "Keep everything else the same. Move the domain first; save redesigns and URL changes for later, so if anything shifts you know why.",
          "Map every URL. List your old pages (products, categories, policies, blog posts) and the matching new address for each.",
          "Use permanent 301 redirects, one to one. Each old URL should redirect to its exact counterpart, not to the homepage.",
          "Update the site itself: canonical tags, the XML sitemap, internal links and structured data should all use the new domain.",
          "Tell Google. Add the new domain in Search Console, submit the new sitemap, and use the Change of Address tool for the old property.",
          "Update integrations: payment gateway settings and webhooks, shipping and courier integrations, marketplace and social shop links, ad campaigns and tracking.",
          "Update everywhere customers find you: Instagram and TikTok bios, WhatsApp Business, your Google Business Profile, email signatures and any QR codes you print from now on.",
        ],
      },
      {
        h: "Keep the old domain — for a long time",
        ps: [
          "The most expensive mistake in a domain move is letting the old domain expire. Old links in search results, social posts, printed flyers and customers' bookmarks will keep arriving for years, and the redirects only work while you own the old domain. Renew it, keep the redirects running, and treat it as part of the store's infrastructure.",
        ],
      },
      {
        h: "Common mistakes to avoid",
        list: [
          "Redirecting every old page to the new homepage, which throws away the rankings of individual products and categories.",
          "Redirect chains (old → temporary → new) instead of a single direct hop.",
          "Forgetting images, PDFs and other files that customers or search engines link to directly.",
          "Launching the new domain before SSL is working, so the first visitors see a security warning.",
          "Changing the domain, the URL structure and the design all at once, which makes any problem impossible to diagnose.",
          "Leaving the payment gateway pointed at the old domain, so checkout breaks on launch day.",
        ],
      },
      {
        h: "What to expect after the switch",
        ps: [
          "With clean one-to-one redirects, search engines generally transfer a site's standing to the new domain, though it's normal to see some movement in rankings for a few weeks while they re-crawl. Watch Search Console for crawl errors and fix any missing redirects quickly. Customers who follow old links won't notice anything except the new address in the browser bar.",
        ],
      },
      {
        h: "If you only sell on social media",
        ps: [
          "The domain requirement is framed around the business's website. If your business currently sells only through social channels, check how the requirement applies to your setup when you apply through the Single Window. Either way, many social sellers will find this a good moment to add a proper store: a .qa website gives customers a trustworthy place to pay, and gives you a sales channel you control rather than one that depends on a platform's algorithm.",
        ],
      },
      {
        h: "Let us set up or move your store",
        ps: [
          "Odysense builds e-commerce stores for businesses in Qatar and handles domain moves with the same care we applied to our own site's migration: every legacy URL mapped and permanently redirected, so rankings and links carry over. We set up the store on your .qa domain with SSL, payment gateways, bilingual content and the business details the e-commerce licence calls for.",
          "We don't register licences or give legal advice, but we can make the technical side painless. Request a free technical consultation and we'll review your current store, plan the move to .qa and tell you exactly what's involved.",
        ],
      },
    ],
  },
  {
    slug: "qatar-ecommerce-licence-store-compliance-checklist",
    metaTitle: "E-commerce Licence Compliance Checklist (Qatar)",
    relatedPosts: ["qatar-ecommerce-licence-qar-500-194-activities", "qa-domain-online-store-qatar", "how-much-does-ecommerce-website-cost-qatar"],
    title: "E-commerce licence checklist: what your Qatar online store must show customers",
    description:
      "A practical checklist for online stores licensed under Qatar's Decision No. 25 of 2026: the business details, policies and customer-service information to display, and where each belongs on your site.",
    date: "2026-10-06",
    category: "E-commerce",
    minutes: 7,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/blog-returns-policy.webp", alt: "A customer holding a parcel labelled for return", w: 840, h: 1200 },
    sources: [
      {
        label: "Dentons — Qatar strengthens regulation of online businesses with new e-commerce licensing framework",
        url: "https://www.dentons.com/en/insights/articles/2026/april/20/qatar-strengthens-regulation-of-online-businesses-with-new-ecommerce-licensing-framework",
      },
      {
        label: "Sultan Al-Abdulla & Partners — Qatar issues Decision No. 25 of 2026",
        url: "https://qatarlaw.com/news/qatar-issues-decision-no-25-of-2026-regulating-e-commerce-activities-without-a-physical-presence-in-the-country",
      },
      { label: "Ministry of Commerce and Industry — e-commerce licence announcement", url: "https://www.moci.gov.qa/en/news/554" },
    ],
    sections: [
      {
        ps: [
          "Getting an e-commerce licence in Qatar is only half the job. Ministerial Decision No. 25 of 2026, the rules behind the QAR 500 licence MoCI launched in September, also sets out what licensed sellers must show their customers. According to published legal summaries of the Decision, licensed platforms need to clearly display their commercial registration and e-commerce licence details, contact information and customer-service channels, product and service information, return and exchange policies, and consumer complaint procedures.",
          "None of that is difficult, but it's much easier to design into a store than to retrofit. This checklist turns those obligations into concrete items on your website, and adds the good-practice details that make a store feel trustworthy.",
          "Important: Odysense builds online stores; we are not a law firm. This is a practical build checklist based on published summaries, not legal advice. Have your policies and wording reviewed by a qualified adviser.",
        ],
      },
      {
        h: "1. Business and licence details",
        ps: [
          "Customers should be able to see who they are buying from on every page. The usual place is the site footer, repeated on the contact or about page:",
        ],
        list: [
          "Your registered business name as it appears on your commercial registration.",
          "Your commercial registration (CR) number.",
          "Your e-commerce licence number.",
          "The platform the licence covers. If you sell on several platforms, each one needs its own licence according to legal commentary, so make sure the right number appears in the right place.",
        ],
      },
      {
        h: "2. Contact details and customer service",
        ps: [
          "The Decision expects clear contact information and customer-service channels. In practice, that means a contact page and a consistent set of channels shown across the site:",
        ],
        list: [
          "A customer-service phone number and email address that are actually monitored.",
          "A WhatsApp Business number, if you support customers there — for many shoppers in Qatar it's the channel they reach for first.",
          "Your customer-service hours, and how quickly customers can expect a reply.",
          "A contact form for customers who prefer to write.",
        ],
      },
      {
        h: "3. Product and service information",
        ps: [
          "Every product page should give customers what they need to make an informed decision before they pay:",
        ],
        list: [
          "A clear name and description, with accurate photos.",
          "The price in Qatari riyals, and whether it includes any additional charges.",
          "Key specifications: sizes, materials, dimensions, ingredients or whatever applies to your category.",
          "Availability, and an honest delivery estimate.",
          "For services: what's included, how it's delivered and any conditions.",
        ],
      },
      {
        h: "4. Delivery and the full price at checkout",
        ps: [
          "Surprises at checkout are the fastest way to lose a sale and a customer's trust. Show delivery fees, delivery areas and estimated times before payment, and make sure the order summary shows the full amount the customer will pay. Send an order confirmation, by email and ideally by WhatsApp, that repeats what was ordered, the total and how to get help.",
        ],
      },
      {
        h: "5. Return and exchange policy",
        ps: [
          "Return and exchange policies are named explicitly in summaries of the Decision, so give them their own page, linked from the footer, product pages and checkout. A good policy page answers:",
        ],
        list: [
          "Which items can be returned or exchanged, and any that can't, with the reason.",
          "The time window for returns and exchanges.",
          "The condition items must be in.",
          "How to start a return: the channel to use and the information to include.",
          "Who pays for return delivery, and how and when refunds are made.",
        ],
      },
      {
        h: "6. Complaint procedure",
        ps: [
          "Customers should know what to do if something goes wrong and the normal customer-service route doesn't resolve it. Publish a short complaint procedure: how to raise a complaint, what information to include, how you acknowledge it, and the timeframe in which you aim to respond. Link it from the contact page and the footer.",
        ],
      },
      {
        h: "7. Terms and privacy",
        ps: [
          "Alongside the items the Decision names, every serious store needs clear terms of sale and a privacy policy explaining what customer data you collect, why, and how it's protected. They protect you as much as the customer, and payment gateways commonly look for them when they review a merchant's website.",
        ],
      },
      {
        h: "8. Arabic and English",
        ps: [
          "Qatar's shoppers read in both languages. Publishing your policies, product information and contact details in Arabic and English, with proper right-to-left layout for Arabic, makes them genuinely clear to every customer rather than technically present. If you add Arabic later, plan the structure now so it's a content task rather than a rebuild.",
        ],
      },
      {
        h: "9. Social media shop profiles",
        ps: [
          "If you sell through Instagram, TikTok or other social channels, the same transparency applies there. Use your bio, highlights or pinned posts to show your business name and licence details, link to your store's policies, and make your customer-service channel obvious. Remember to check whether each platform needs its own licence.",
        ],
      },
      {
        h: "10. The domain and the renewal date",
        ps: [
          "Two housekeeping items close the list. The September announcement requires a .qa or .com.qa domain registered through a CRA-approved provider, so make sure the store runs on it. And put the licence renewal date in your calendar, along with the domain renewal, so neither lapses unnoticed.",
        ],
      },
      {
        h: "Quick checklist",
        list: [
          "Business name, CR number and e-commerce licence number in the footer.",
          "Contact page with phone, email, WhatsApp and service hours.",
          "Complete product information with prices in QAR.",
          "Delivery fees, areas and times shown before payment.",
          "Return and exchange policy page, linked from products and checkout.",
          "Published complaint procedure.",
          "Terms of sale and privacy policy.",
          "Policies and key information in Arabic and English.",
          "Licence details on every social selling profile.",
          "Store on a .qa or .com.qa domain; licence and domain renewals diarised.",
        ],
      },
      {
        h: "Build it in from the start",
        ps: [
          "Every one of these items has a natural home in a well-designed store, and none of them should feel like small print added at the last minute. When Odysense builds an e-commerce store, the licence details, policy pages, customer-service channels and bilingual structure are part of the design from the first wireframe, and Store Portal, included free for the first year with every Odysense e-commerce build, keeps orders, invoices and customer records organised behind the scenes.",
          "We build the store, not the licence, and we're not a law firm. But if you want a store that's ready for the new rules on day one, request a free technical consultation and we'll review what you have and what's missing.",
        ],
      },
    ],
  },
  {
    slug: "event-gamification-ideas-qatar",
    metaTitle: "Event Gamification Ideas That Drive Leads",
    title: "Event gamification ideas that actually drive leads in Qatar",
    description:
      "Practical event gamification ideas for exhibitions, launches, malls and fan zones in Qatar — and how to design each one so it captures consented leads you can follow up.",
    date: "2026-10-06",
    category: "Events & gamification",
    minutes: 8,
    relatedService: { label: "Gamification & brand activations in Qatar", href: "/gamification-brand-activation-qatar" },
    image: { src: "/images/blog-event-team.webp", alt: "A team planning an event activation around a table", w: 840, h: 1200 },
    sections: [
      {
        ps: [
          "Most event games are fun for ten seconds and forgotten by the time the guest reaches the next booth. The crowd was there, the screen looked busy, and on Monday the sales team has nothing to call. That isn't a problem with gamification — it's a problem with games that were designed for attention and never for follow-up.",
          "This guide covers event gamification ideas that work at exhibitions, product launches, conferences, malls and fan zones in Qatar and the wider GCC, and — more importantly — how to design each one so that every player can become a lead you're allowed to contact.",
        ],
      },
      {
        h: "Start with the lead, not the game",
        ps: [
          "Before choosing a format, answer one question: what do you want to leave the event with? A list of qualified contacts for a sales team needs a different game from a brand-awareness push at a mall, and both are different from an internal town hall where the goal is participation.",
          "Write the answer down as a sentence — for example, \"300 opted-in contacts from facility managers who visited our stand\" — and design backwards from it. The game is the reason people stop. The sign-up step is the reason the event pays for itself. The follow-up is where the value is realised.",
          "With that in mind, here are formats that consistently earn attention, and how to attach a lead to each one.",
        ],
      },
      {
        h: "1. Spin-to-win with a sign-up gate",
        ps: [
          "The prize wheel is popular because it is instantly understood: there's no rulebook, the spin is a small moment of suspense, and everyone gets an outcome. It works especially well at mall activations and busy exhibition halls where people only give you a few seconds.",
          "The lead comes from the gate before the spin. Ask for a first name and a mobile number, with a clear opt-in to hear from you, and only then unlock the wheel. Keep prizes modest but real — a discount, a coffee, branded merchandise — and make the top prize visible so people watch others spin.",
          "Control the odds per campaign, and decide in advance how prizes are redeemed: a code on the phone screen that staff check at the stand is simpler than a voucher that has to be printed.",
        ],
      },
      {
        h: "2. A live quiz built around your product",
        ps: [
          "A timed quiz played on phones at the same moment, with a leaderboard on the main screen, turns a passive audience into competitors. It suits conferences, launches and sponsor slots where you have the room's attention for a few minutes.",
          "The trick is to write questions that teach while they test. Mix light general-knowledge questions with two or three about your product or sector, so the audience walks away remembering a feature they didn't know before. Scoring for speed as well as accuracy keeps the tension up until the last question.",
          "Players join with a QR code and a nickname, and the registration step can ask for an email or mobile number with consent — framed as \"so we can send you your prize\" rather than \"so we can market to you\".",
        ],
      },
      {
        h: "3. Leaderboard challenges on the big screen",
        ps: [
          "A short skill game — a tap challenge, a reaction test, a simple arcade game — with a running leaderboard on a large screen creates its own queue. People come back to beat a colleague's score, and the screen does the marketing for you.",
          "Because players want their name on the board, they're willing to register properly. Show only first names or nicknames publicly, keep contact details private, and refresh the board on a schedule (hourly, or per session) so latecomers still feel they can win.",
        ],
      },
      {
        h: "4. Instant-win and reveal games",
        ps: [
          "Scratch-card style reveals and \"pick a box\" games are a quieter alternative to the wheel, useful where noise and crowds aren't welcome — a hotel lobby, a showroom, a retail counter. They run entirely on the guest's phone after scanning a code at the till or on a table card.",
          "Tie the instant win to a next step: a voucher valid for a return visit, a booking link, or a WhatsApp message with the prize code. Each of those gives you a reason to stay in touch that the customer actually wants.",
        ],
      },
      {
        h: "5. Memory and matching games with your products",
        ps: [
          "A matching game using your product images, ingredients, or brand icons is a gentle way to make people look closely at what you sell. It suits family-friendly settings, retail pop-ups and brand launches with a visual product range.",
          "Keep rounds short — under a minute — and put a best-time leaderboard on a nearby screen. Ask for contact details to enter a prize draw for the fastest time of the day, which gives you a natural reason to follow up after the event.",
        ],
      },
      {
        h: "6. Prediction games for sports and fan zones",
        ps: [
          "Sports events give you a built-in narrative. Ask fans to predict the score, the first scorer or the player of the match before kick-off, and reveal the results on screen at half-time and full-time. The game lasts as long as the match, so you get repeat attention rather than a single moment.",
          "Predictions need a way to tell people they've won, which makes contact details a natural part of entry. A WhatsApp message to winners after the final whistle is a far better experience than asking them to check a website.",
        ],
      },
      {
        h: "7. Seasonal games for Ramadan, Qatar National Day and Eid",
        ps: [
          "Seasonal campaigns already have the audience's attention; the game just gives it somewhere to go. A nightly Ramadan quiz, a National Day trivia challenge, or an Eid reward game can run over several days, with a fresh round each evening and a leaderboard that builds over the campaign.",
          "Multi-day formats are excellent for lead quality because people return. Build them bilingually from the start, respect the tone of the occasion, and plan the daily rhythm around when your audience is actually on their phones.",
        ],
      },
      {
        h: "8. Poll-and-reveal moments at launches",
        ps: [
          "At a launch, invite the audience to vote on something — the colour they'd choose, the feature they want most, which of two concepts they prefer — and reveal the live results on screen. It makes the audience part of the story and gives your team real feedback.",
          "Polls can run anonymously, which keeps participation high, with an optional step afterwards to \"get the launch offer\" by leaving contact details. That split keeps the fun part frictionless and the lead part honest.",
        ],
      },
      {
        h: "Design the lead-capture step properly",
        ps: [
          "Whatever the format, the sign-up step decides whether you leave with leads or with a nice photo of a crowd. A few rules make a large difference:",
        ],
        list: [
          "Ask for as little as possible. A first name and one contact method is usually enough at an event; you can learn the rest in the follow-up.",
          "Make consent explicit. A clear, unticked opt-in that says what you'll send and how often, in plain Arabic and English. Have your legal or compliance team approve the wording.",
          "Explain the benefit. \"Enter your number to receive your prize code on WhatsApp\" gives people a reason to fill in the field, and it's honest about why you're asking.",
          "Design for one thumb. Large inputs, the right keyboard for phone numbers, the GCC country code pre-selected, and nothing that needs pinching or zooming.",
          "Test on the venue's network. Exhibition halls are notorious for weak Wi-Fi and crowded mobile signal. Keep the game light and make sure it still works on a slow connection.",
        ],
      },
      {
        h: "Plan the follow-up before the event",
        ps: [
          "The best time to plan the follow-up is before the doors open. Decide what each player receives and when: a prize code immediately, a thank-you message the next morning, and a relevant offer or meeting request a few days later for the people who matched your target audience.",
          "In the Gulf, WhatsApp is often the most natural channel for that conversation, as long as people have opted in. With an official WhatsApp Business setup — such as Odysense's WASL platform — you can send approved message templates to opted-in players, handle replies from a shared inbox, and keep a record of who agreed to what.",
          "Hand the leads to your sales team within a day or two of the event, while the memory of the stand is fresh, with notes on which game they played and how they scored. A short, specific message is far more useful to them than a generic newsletter.",
        ],
      },
      {
        h: "How to measure whether it worked",
        ps: [
          "Agree the measures before the event, so the report afterwards is a decision tool rather than a highlight reel. Useful ones include:",
        ],
        list: [
          "Participation: how many people played, and when — useful for planning staffing next time.",
          "Completion: how many people who started actually finished the game or the sign-up.",
          "Opt-in rate: the share of players who agreed to be contacted.",
          "Follow-up response: replies, bookings or redemptions from the post-event messages.",
          "Pipeline: meetings, quotes or sales your team can trace back to the activation.",
        ],
      },
      {
        h: "Common mistakes to avoid",
        list: [
          "Choosing the game first and asking about leads afterwards.",
          "Asking for ten fields on a phone in a noisy hall.",
          "Prizes that need a long explanation or a separate trip to claim.",
          "A screen nobody can see from the aisle, or a QR code too small to scan from a step away.",
          "No plan for the day after: leads sitting in a spreadsheet for three weeks before anyone calls.",
        ],
      },
      {
        h: "Bring it to your next event",
        ps: [
          "Good event gamification is simple on the surface and carefully designed underneath: a format that suits the room, a sign-up step people are happy to complete, and a follow-up that feels like a continuation of the experience rather than a cold call.",
          "Odysense designs, builds and runs branded event games, live quizzes, polls and Q&A for events across Qatar and the GCC, with consented lead capture, WhatsApp follow-ups through WASL and a post-event engagement report. You can try five small demos on our gamification page — then book a free consultation and tell us about your next event.",
        ],
      },
    ],
  },
  {
    slug: "live-quiz-polls-qa-gcc-events",
    metaTitle: "Live Quizzes, Polls & Q&A for GCC Events",
    image: { src: "/images/blog-speaker-stage.webp", alt: "A speaker presenting on stage to an audience", w: 840, h: 1200 },
    title: "Live quizzes, polls and Q&A: how to keep an audience engaged at GCC events",
    description:
      "How to use live quizzes, polls and audience Q&A at conferences, launches and corporate events in Qatar and the GCC — when to use each, how to run them well, and how to turn engagement into insight.",
    date: "2026-10-06",
    category: "Events & gamification",
    minutes: 8,
    relatedService: { label: "Gamification & brand activations in Qatar", href: "/gamification-brand-activation-qatar" },
    sections: [
      {
        ps: [
          "Every event organiser knows the moment: the third speaker of the afternoon, the lights are low, and half the room is quietly answering emails. The content may be excellent, but a one-way presentation competes with every notification on every phone in the hall.",
          "Live audience engagement tools — quizzes, polls and Q&A — flip that dynamic by putting the phone to work for the event instead of against it. Used well, they make a session feel like a conversation, give speakers real-time input, and leave the organiser with data about what the audience actually thought. Used badly, they feel like a gimmick. This guide covers the difference.",
        ],
      },
      {
        h: "Why audiences drift — and what interaction fixes",
        ps: [
          "Attention drops when people have nothing to do. A long agenda, a large room and a speaker who can't see individual faces all make it easy to switch off. Interaction works because it gives each person a small task: decide, answer, ask. That brief moment of participation is a simple way to reset attention, in a way another slide rarely does.",
          "It also changes the speaker's position. Instead of guessing how the room feels, they can see it — which question resonated, which point needs more explanation, which opinion is held by the majority. That makes sessions better in real time, not just in the feedback form afterwards.",
        ],
      },
      {
        h: "Three tools, three jobs",
        ps: [
          "Quizzes, polls and Q&A are often bundled together, but they do different jobs. Choosing the right one for each moment is most of the skill.",
        ],
        list: [
          "Live quiz: for energy and recall. Timed questions, points for speed and accuracy, a leaderboard on screen. Best for breaks, sponsor slots, team events and closing sessions — whenever you want the room to wake up.",
          "Live poll: for opinion and insight. One question, a few options, results revealed as votes arrive. Best during keynotes and panels, to open a topic or test an assumption.",
          "Audience Q&A: for depth and dialogue. Attendees submit questions from their phones, others upvote them, and a moderator passes the best to the stage. Best for panels, town halls and any session where people have more questions than there is microphone time.",
        ],
      },
      {
        h: "Plan interaction into the run of show",
        ps: [
          "The most common mistake is treating interaction as an add-on. When a poll is squeezed in at the last minute, the speaker doesn't refer to it and the results go nowhere. Instead, plan interaction as part of the agenda, the same way you plan speakers and breaks.",
          "A simple pattern works for most conferences and corporate events: open the day with a light poll that everyone can answer, so people learn how to join; use one or two polls inside each keynote to frame the discussion; run Q&A through every panel; and save a quiz for the moment the energy needs a lift, often after lunch or before the closing session.",
          "Share the plan with every speaker in advance. A speaker who knows a poll is coming can build their next point around the result — which is what makes the interaction feel meaningful rather than decorative.",
        ],
      },
      {
        h: "Writing poll questions people want to answer",
        ps: [
          "A good live poll is quick to answer and interesting to see the result of. A few principles help:",
        ],
        list: [
          "Ask one thing at a time. \"Which of these is your biggest challenge this year?\" works; \"Rate these five factors on a scale\" usually doesn't, live.",
          "Offer three to five clear options, written in the audience's language, with no overlap between them.",
          "Include a question where the audience might be split. A result everyone could have predicted is less interesting than one that surprises the room.",
          "Use word clouds and open text sparingly, and only with moderation switched on before anything reaches the screen.",
          "Close the loop. Have the speaker comment on the result, even briefly — otherwise the audience wonders why they bothered.",
        ],
      },
      {
        h: "Running a live quiz that works",
        ps: [
          "A live quiz is the most energetic of the three formats, and also the one most likely to go wrong if the details aren't right. Keep it short: five to ten questions is plenty in an event setting. Allow around ten to twenty seconds per question, show a visible countdown, and score speed as well as accuracy so the leaderboard stays competitive.",
          "Mix the questions. A few light general-knowledge questions make everyone comfortable; a few about the event, the host organisation or the sector make it relevant. If there are prizes, decide in advance how ties are broken and how winners are announced and contacted.",
          "Give it a host. A quiz with a confident presenter reading the questions, reacting to the leaderboard and teasing the leaders is a completely different experience from a silent screen.",
        ],
      },
      {
        h: "Moderating Q&A without losing the room",
        ps: [
          "Digital Q&A solves the classic problems of the open microphone: the long statement disguised as a question, the person who never gets picked, and the shy attendee with the best question in the room. Upvoting lets the audience decide what matters most, and anonymous submission, where appropriate, brings out more honest questions.",
          "Moderation is what makes it safe to show on screen. Agree in advance who moderates, what gets filtered (duplicates, off-topic or inappropriate submissions), and whether questions appear on the main screen or only on the moderator's device. Give the panel chair a simple view of the top questions so they can manage time without scrolling through a list on stage.",
        ],
      },
      {
        h: "Designing for bilingual audiences",
        ps: [
          "Many events in Qatar and across the GCC bring together Arabic and English speakers in the same room. Interaction tools need to respect that from the start, not as a translated afterthought.",
          "Offer the interface in both languages, with proper right-to-left layout for Arabic. Write poll options and quiz questions in both languages, or run language-specific sessions where that suits the agenda. Make sure on-screen results display Arabic text correctly at a distance — font choice and size matter more on a big screen than on a phone.",
        ],
      },
      {
        h: "The technical checklist",
        ps: [
          "Live engagement depends on everyone joining quickly. Most problems on the day come from the basics, so check them before the event:",
        ],
        list: [
          "Joining: a large, high-contrast QR code on screen and on printed material, plus a short web address for anyone who can't scan.",
          "No app downloads: browser-based tools remove the biggest barrier to participation.",
          "Connectivity: test on the venue Wi-Fi and on mobile data, at the times the hall will be full.",
          "Screens: check resolution, contrast and readability from the back of the room, in both languages.",
          "Run-through: rehearse every interaction with the speakers and the AV team, including what happens if a screen or connection fails.",
          "People: a named operator for each room, and technical support on standby during the event.",
        ],
      },
      {
        h: "From engagement to insight and leads",
        ps: [
          "Every vote, answer and question is a data point. After the event, poll results tell you what the audience cared about, Q&A shows which topics need deeper content, and quiz participation shows which sessions kept people engaged. Collect them into a short engagement report while the event is still fresh.",
          "Where it makes sense, engagement can also produce leads. Quiz winners need to be contacted, people who want the slides need to leave an email, and attendees who want a demo can request one from their phone. Always make the opt-in explicit and separate from the fun part, and have your compliance team approve the consent wording. Follow-up through an official WhatsApp Business channel, such as WASL, can then reach the people who asked to hear from you.",
        ],
      },
      {
        h: "Internal events deserve the same care",
        ps: [
          "Town halls, offsites and team celebrations are where live engagement often has the biggest impact. Anonymous polls and Q&A surface honest opinions that rarely come out in an open room, and a team quiz is one of the simplest ways to get different departments talking. The same principles apply: plan it into the agenda, moderate carefully, and share what you learned afterwards.",
        ],
      },
      {
        h: "Make your next event interactive",
        ps: [
          "Live quizzes, polls and Q&A are not about technology for its own sake. They work because they give every person in the room a role, and they give organisers and speakers a clear view of how the audience is responding.",
          "Odysense designs, builds and runs live engagement for conferences, launches and corporate events across Qatar and the GCC — branded to your identity, bilingual, and run on the day by our team. Try the live quiz and live poll demos on our gamification page, then book a free consultation to plan the interaction for your next event.",
        ],
      },
    ],
  },
  {
    slug: "mobile-app-development-cost-qatar",
    metaTitle: "Mobile App Development Cost in Qatar (2026)",
    title: "How much does a mobile app cost in Qatar? (2026 guide)",
    description: "What a mobile app really costs in Qatar in 2026: realistic price ranges, what drives cost up or down, ongoing costs after launch, and how to keep your first release on budget.",
    date: "2026-10-09",
    category: "Mobile apps",
    minutes: 8,
    relatedService: { label: "Mobile app development in Qatar", href: "/mobile-app-development-company-qatar" },
    image: { src: "/images/blog-app-planning.webp", alt: "Two colleagues planning an app on a tablet", w: 1200, h: 800 },
    relatedPosts: ["custom-software-development-cost-qatar", "startup-mvp-development-qatar", "how-much-does-a-website-cost-in-qatar"],
    sections: [
      {
        ps: [
          "\"How much does an app cost?\" is one of the first questions every founder and business owner asks, and one of the hardest to answer in a sentence. An app can be a simple booking tool or a platform with payments, real-time updates and several types of users. The price difference between those is not a few thousand riyals; it's a different project.",
          "This guide explains what a mobile app typically costs in Qatar in 2026, what actually drives the price, what you'll keep paying after launch, and how to plan a first release that doesn't blow the budget. It's written from the perspective of a team that designs, builds and publishes apps in Doha.",
        ],
      },
      {
        h: "The short answer",
        ps: [
          "At Odysense, a focused first-release app typically starts around QAR 15,000–20,000, including the back end it needs and publishing to the App Store and Google Play. That's for an app with a clear core journey, a sensible number of screens and standard features such as accounts, content and notifications.",
          "Apps with many user roles, complex integrations, payments, real-time features or heavy custom design cost more. The honest way to price those is to scope them properly, which is why every project gets a fixed, itemised quote before work starts.",
        ],
      },
      {
        h: "What actually drives the cost",
        ps: [
          "Most of an app's cost comes from a handful of decisions. Knowing them helps you control the budget:",
        ],
        list: [
          "Number of user types. An app for customers only is simpler than one with customers, staff and an admin panel, because each role has its own screens and permissions.",
          "The back end. Almost every useful app needs a server: accounts, data, notifications and an admin dashboard. This is often half the work, and the part that's easiest to underestimate.",
          "Integrations. Payment gateways, maps, booking systems, ERPs or a POS each add design, development and testing time.",
          "Real-time features. Live availability, chat or tracking need more engineering than screens that simply load data.",
          "Design depth. A clean, well-designed interface built on platform conventions costs less than heavily custom animation and illustration.",
          "Languages. Arabic and English with proper right-to-left layouts is very achievable, but it needs planning from the start.",
        ],
      },
      {
        h: "Native, cross-platform or web app?",
        ps: [
          "You have three main ways to build. Native apps are written separately for iOS and Android; they offer the most control but cost the most to build and maintain. Cross-platform frameworks let one codebase serve both stores, which is how most business apps are built today, and usually the best value. A progressive web app runs in the browser and can be added to the home screen; it needs no store approval and is the cheapest route, but has limits on device features and discoverability.",
          "The right choice depends on what the app must do. If customers will use it often and need notifications, camera access or offline features, a store app earns its place. If they'll use it occasionally, a fast mobile website or web app may serve them better for a fraction of the cost.",
        ],
      },
      {
        h: "Costs after launch",
        ps: [
          "The build is not the only cost. Budget for these from the start:",
        ],
        list: [
          "Store accounts: Apple's developer programme has an annual fee, and Google Play has a one-off registration fee.",
          "Hosting and services: servers, databases, file storage and notification services, which scale with usage.",
          "Maintenance: new iOS and Android versions arrive every year, and apps need updates to keep working smoothly.",
          "Improvements: once real users arrive, you'll want to act on what you learn. Plan a budget for a second release.",
        ],
      },
      {
        h: "How to keep your first release on budget",
        ps: [
          "The most effective cost control is scope control. Decide the one journey that must work brilliantly on day one, such as booking a table, placing an order or requesting a service, and build that well. Everything else goes on a list for version two, prioritised by what users actually ask for.",
          "It also helps to prepare before you talk to developers: who the users are, what they do in the app, which systems it must connect to, and what success looks like after three months. A clear brief gets you a clearer quote.",
        ],
      },
      {
        h: "Questions to ask any app developer",
        list: [
          "Who owns the source code and the store accounts when the project ends?",
          "Is the back end included in the quote, and who hosts it?",
          "How will we test the app before it goes to the stores?",
          "What happens when a new iOS or Android version breaks something?",
          "Can we see an app you've built that's live in the stores today?",
        ],
      },
      {
        h: "Plan your app with a free consultation",
        ps: [
          "Odysense designs and builds mobile apps for businesses in Qatar and the GCC, from the user journeys and the back end to store publishing and post-launch updates. QSeat, a restaurant booking platform with an iOS app, a venue portal and an admin, is one example of the connected systems we build.",
          "If you're planning an app, request a free consultation. We'll help you decide whether you need a store app or a web app, define a sensible first release, and give you a fixed quote.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-web-design-company-qatar",
    metaTitle: "How to Choose a Web Design Company in Qatar",
    title: "How to choose a web design company in Qatar: 12 questions to ask",
    description: "A practical checklist for hiring a web design company in Qatar: the questions to ask about ownership, pricing, SEO, speed, Arabic support and what happens after launch.",
    date: "2026-10-09",
    category: "Web design",
    minutes: 8,
    relatedService: { label: "Website design in Qatar", href: "/website-design-company-in-qatar" },
    image: { src: "/images/blog-agency-meeting.webp", alt: "A team discussing a website project around a laptop", w: 1200, h: 840 },
    relatedPosts: ["how-much-does-a-website-cost-in-qatar", "website-redesign-without-losing-seo", "seo-in-qatar-how-businesses-get-found"],
    sections: [
      {
        ps: [
          "Choosing a web design company is harder than it looks. Portfolios all look polished, quotes vary wildly, and the problems with a bad choice tend to show up months later: a site you can't update, rankings that disappear, or an agency that stops replying once the invoice is paid.",
          "These twelve questions will help you compare web design companies in Qatar on what actually matters. Use them in your first calls, and pay as much attention to how clearly a company answers as to what it says.",
        ],
      },
      {
        h: "Ownership and control",
        list: [
          "1. Who will own the website, the domain and the hosting account? The answer should be you. Domains and hosting registered in an agency's name are a common source of trouble later.",
          "2. Will I be able to update the content myself? Ask to see the editing experience, not just hear about it. If every text change needs a support ticket, the site will go stale.",
          "3. What happens if we stop working together? You should be able to take your site, its files and its accounts elsewhere without a fight.",
        ],
      },
      {
        h: "Price and scope",
        list: [
          "4. Is the quote fixed and itemised? A good quote lists the pages, features, integrations and rounds of revisions included, so you can compare like with like.",
          "5. What's not included? Content writing, photography, Arabic translation, hosting, email and maintenance are often extras. Better to know now.",
          "6. What will the site cost to run each year? Domain renewal, hosting, licences for any paid plugins and maintenance all add up.",
        ],
      },
      {
        h: "Quality, speed and search",
        list: [
          "7. How will the site perform on mobile? Most visitors in Qatar arrive on a phone. Ask how they test speed, and look at their live sites on your own phone.",
          "8. What SEO is included at launch? At minimum: proper page titles and descriptions, clean URLs, structured data, a sitemap, analytics and redirects from your old site if you're replacing one.",
          "9. Do you design for Arabic as well as English? Even if you launch in English, a site built with right-to-left support in mind makes adding Arabic a content task rather than a rebuild.",
        ],
      },
      {
        h: "Process and after launch",
        list: [
          "10. Who will actually work on my project? Find out whether the designers and developers are in-house or outsourced, and who your day-to-day contact will be.",
          "11. How do you handle feedback and revisions? A clear process with defined review stages prevents endless rounds and missed launch dates.",
          "12. What support do you offer after launch? Updates, security, backups and small changes should have a clear arrangement, whether that's a care plan or pay-as-you-go.",
        ],
      },
      {
        h: "Red flags to watch for",
        list: [
          "A price given before anyone has asked about your business or your goals.",
          "Portfolio sites that are slow, broken or no longer online.",
          "Vague answers about who owns the domain, the code and the accounts.",
          "Promises of first-page Google rankings within weeks.",
          "No mention of what happens to your existing pages and rankings in a redesign.",
        ],
      },
      {
        h: "What good answers sound like",
        ps: [
          "A strong web design partner will ask you as many questions as you ask them: who your customers are, how they find you, what an enquiry is worth and what's not working today. They'll explain trade-offs plainly, recommend a smaller site if that serves you better, and be specific about what happens after launch.",
          "They'll also be able to show you live sites that load quickly on a phone, and talk about results in terms of enquiries and sales rather than awards.",
        ],
      },
      {
        h: "Talk to Odysense",
        ps: [
          "Odysense is a web design and development company at Qatar Science & Technology Park. We design and build websites in-house, give fixed itemised quotes, build bilingual-ready and mobile-first, and put the SEO foundations in place at launch. You own your site, your domain and your accounts.",
          "Bring these twelve questions to a free consultation. We'll answer every one, and tell you honestly what your website needs.",
        ],
      },
    ],
  },
  {
    slug: "branding-cost-qatar",
    metaTitle: "Branding & Logo Design Cost in Qatar (2026)",
    title: "How much does branding cost in Qatar? (2026 guide)",
    description: "What branding and logo design cost in Qatar in 2026: price ranges, what a brand identity should include, bilingual Arabic/English identities, and how to brief an agency.",
    date: "2026-10-09",
    category: "Branding",
    minutes: 7,
    relatedService: { label: "Branding agency in Qatar", href: "/branding-agency-qatar" },
    image: { src: "/images/blog-brand-conversation.webp", alt: "Two professionals in conversation in a modern building", w: 1200, h: 673 },
    relatedPosts: ["how-to-choose-web-design-company-qatar", "how-much-does-a-website-cost-in-qatar", "unlocking-brand-potential-the-power-of-neuro-marketing-in-qatars-digital-landscape"],
    sections: [
      {
        ps: [
          "A logo can cost a few hundred riyals or tens of thousands, and both can be the right answer for different businesses. The difference is what you're actually buying: a single graphic, or a brand identity that works across your website, packaging, social media and signage for years.",
          "This guide explains what branding typically costs in Qatar in 2026, what should be included at each level, and how to get the most from a branding project, including bilingual Arabic and English identities.",
        ],
      },
      {
        h: "The short answer",
        ps: [
          "At Odysense, a core brand identity typically starts around QAR 5,000–10,000. That covers brand strategy, a logo and identity system, and brand guidelines your team and suppliers can follow. Full brand systems with naming, a complete bilingual identity, extensive collateral or packaging cost more and are quoted individually.",
          "Every project gets a fixed, itemised quote before work starts, so you know exactly which deliverables are included.",
        ],
      },
      {
        h: "What a brand identity should include",
        ps: [
          "\"Branding\" means different things to different suppliers. A proper identity project usually includes:",
        ],
        list: [
          "Strategy: who the brand is for, what it stands for and how it differs from competitors.",
          "Logo: a primary logo plus variations for different spaces, such as horizontal, stacked and icon-only versions.",
          "Colour and typography: a defined palette and font choices that work on screen and in print.",
          "Visual language: patterns, imagery style, icons or graphic devices that make the brand recognisable beyond the logo.",
          "Guidelines: a document that shows how to use everything correctly.",
          "Files: every asset in the formats you'll need for web, print and social.",
        ],
      },
      {
        h: "What pushes the price up or down",
        list: [
          "Strategy depth: workshops, research and positioning work take time but make every later decision easier.",
          "Number of concepts and revision rounds explored before a direction is chosen.",
          "Bilingual identity: designing an Arabic wordmark that feels like the same brand as the English one is specialist work.",
          "Applications: packaging, signage, uniforms, vehicle graphics and stationery each add design time.",
          "Naming: if the business needs a new name, research and checks for availability add a separate stage.",
        ],
      },
      {
        h: "Bilingual brands in the GCC",
        ps: [
          "Many brands in Qatar need to work in Arabic and English. The common mistake is to design an English logo and then add a translated Arabic version in whatever font is available. The result rarely feels like one brand.",
          "A better approach designs both together, matching weight, proportion and personality, so the brand is equally recognisable in either language. If you expect to sell into Saudi Arabia or the wider GCC, plan the Arabic identity from day one.",
        ],
      },
      {
        h: "How to brief a branding agency",
        list: [
          "Describe your customers and what they care about, not just your product.",
          "Name a few competitors and what you want to do differently.",
          "List where the brand will appear in the first year: website, social, packaging, signage.",
          "Share brands you admire, inside or outside your industry, and say why.",
          "Be clear about your budget and timing; a good agency will shape the scope around them.",
        ],
      },
      {
        h: "Branding and your website",
        ps: [
          "A new identity is most valuable when it reaches customers quickly, and for most businesses the website is the first place they'll see it. Planning branding and the website together avoids paying twice for design decisions, and makes sure the brand works on screen, at mobile sizes, from the start.",
        ],
      },
      {
        h: "Start with a free consultation",
        ps: [
          "Odysense creates brand identities for businesses in Qatar and the GCC, including bilingual Arabic and English identities, and the same team designs the websites, apps and campaigns where your brand will live.",
          "Request a free consultation to talk through what your brand needs and get a fixed quote.",
        ],
      },
    ],
  },
  {
    slug: "custom-software-development-cost-qatar",
    metaTitle: "Custom Software Development Cost in Qatar",
    title: "Custom software development cost in Qatar: what to budget in 2026",
    description: "What custom software costs in Qatar in 2026: starting prices, the factors that drive cost, build vs buy, and how to scope a first release that delivers value quickly.",
    date: "2026-10-09",
    category: "Software",
    minutes: 7,
    relatedService: { label: "Custom software development in Qatar", href: "/software-development-company-qatar" },
    image: { src: "/images/blog-software-office.webp", alt: "A professional working on a laptop in a bright office", w: 904, h: 1200 },
    relatedPosts: ["startup-mvp-development-qatar", "how-software-streamlines-business-operations", "mobile-app-development-cost-qatar"],
    sections: [
      {
        ps: [
          "Custom software has a reputation for being expensive and unpredictable. It doesn't have to be. Most cost overruns come from the same few causes: a vague scope, too many features in the first release, and integrations nobody planned for.",
          "This guide covers what custom software typically costs in Qatar in 2026, what drives that cost, when buying an existing tool makes more sense, and how to scope a project so the budget holds.",
        ],
      },
      {
        h: "The short answer",
        ps: [
          "At Odysense, a focused custom software MVP typically starts from around QAR 10,000. That's a first release built around one core workflow, such as a customer portal, an internal dashboard or a booking system, with the essential screens, user accounts and an admin view.",
          "From there, cost scales with the number of user roles, integrations, screens and business rules. We quote each phase with a fixed, itemised price before work begins.",
        ],
      },
      {
        h: "Build or buy?",
        ps: [
          "Before pricing custom software, check whether you need it. If an established tool does 90% of what you need and your process can adapt to it, buying or configuring is usually cheaper and faster. Custom software makes sense when:",
        ],
        list: [
          "Your process is a genuine competitive advantage and off-the-shelf tools would flatten it.",
          "Your team is losing hours to copying data between tools that don't talk to each other.",
          "You need a portal or platform for your own customers, with your brand and your rules.",
          "The software itself is the product you're selling.",
        ],
      },
      {
        h: "What drives the cost",
        list: [
          "User roles and permissions: each type of user means more screens, rules and testing.",
          "Integrations: connecting to accounting, ERP, CRM, payment or government systems is often the most complex part.",
          "Data migration: moving years of spreadsheets or an old system's data into the new one.",
          "Business rules: approvals, pricing logic and calculations need careful design and testing.",
          "Reporting: dashboards and exports that answer real management questions.",
          "Security and compliance: sensitive data needs the right access controls, logging and hosting.",
        ],
      },
      {
        h: "Scoping a first release that works",
        ps: [
          "The best software projects start smaller than the client expects. Pick the workflow that causes the most pain or creates the most value, build that properly, put it in front of real users, and let their feedback shape the next phase.",
          "A good first release is usable on day one, replaces something people actually do today, and is built on foundations that can grow. A bad one tries to do everything and ships nothing for months.",
        ],
      },
      {
        h: "Ongoing costs",
        list: [
          "Hosting and infrastructure, which scale with usage.",
          "Maintenance: security updates, dependency upgrades and small fixes.",
          "Support for your team as they adopt the system.",
          "Further development as the business asks for more.",
        ],
      },
      {
        h: "Questions to ask before you hire",
        list: [
          "Who owns the source code and the hosting accounts?",
          "How will we see progress, and how often?",
          "How do you handle changes to scope once work has started?",
          "What documentation and handover do we receive?",
          "Can we talk to a client whose system you still support?",
        ],
      },
      {
        h: "Scope your project with us",
        ps: [
          "Odysense builds custom web applications, dashboards, portals and SaaS products for businesses in Qatar and the GCC, and runs its own products, including WASL, QFlow and Store Portal, so we design software to be maintained for years, not just launched.",
          "Request a free consultation. Bring the problem rather than a specification, and we'll help you decide whether to build, buy or connect, and what a sensible first release would cost.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-qatar",
    metaTitle: "Google Business Profile Guide for Qatar",
    title: "Google Business Profile for Qatar businesses: the local SEO setup guide",
    description: "How businesses in Qatar can set up and optimise a Google Business Profile to appear in Google Maps and local search: categories, details, photos, reviews and posts.",
    date: "2026-10-09",
    category: "SEO",
    minutes: 7,
    relatedService: { label: "SEO services in Qatar", href: "/digital-marketing-agency-qatar/seo-services-qatar" },
    image: { src: "/images/blog-customer-service.webp", alt: "A smiling professional speaking with a client at her desk", w: 840, h: 1200 },
    relatedPosts: ["seo-in-qatar-how-businesses-get-found", "how-to-choose-web-design-company-qatar", "website-redesign-without-losing-seo"],
    sections: [
      {
        ps: [
          "When someone in Doha searches for a service \"near me\" or types a business type into Google Maps, the results at the top come from Google Business Profiles, not ordinary websites. For many local businesses, that map listing brings in more calls and visits than any other part of their online presence.",
          "The profile is free, and most of what makes it work is in your control. This guide walks through setting up and optimising a Google Business Profile for a business in Qatar.",
        ],
      },
      {
        h: "Claim and verify your profile",
        ps: [
          "Search for your business name on Google Maps. If a listing already exists, claim it; if not, create one from Google Business Profile. Google will ask you to verify that you represent the business, which can involve a video, a phone call, an email or another method depending on your business.",
          "Use an account the business controls, not a personal account belonging to an employee or a freelancer, and add a second manager so you never lose access.",
        ],
      },
      {
        h: "Get the basics exactly right",
        list: [
          "Business name: your real trading name, without added keywords. Stuffing keywords into the name can get a profile suspended.",
          "Primary category: the single most important choice. Pick the most specific category that describes your main service, then add relevant secondary categories.",
          "Address or service area: a visible address if customers visit you; a service area if you go to them.",
          "Phone and website: a number that's answered, and a link to the most relevant page on your site.",
          "Hours: including special hours for Ramadan, Eid and public holidays, which customers check.",
        ],
      },
      {
        h: "Make the profile worth clicking",
        ps: [
          "Fill in the business description in plain language: what you do, who for, and where. Add your services or products with short descriptions. Upload real photos of your premises, your team and your work, since listings with good photos give customers confidence before they call.",
          "Use posts to share offers, news and events. They don't need to be frequent, but an active profile signals to customers that the business is open and responsive.",
        ],
      },
      {
        h: "Reviews: the factor you can't skip",
        ps: [
          "Reviews influence both your visibility and whether people choose you. The most reliable way to get them is simply to ask satisfied customers, at the moment they're happiest, with a direct link to your review form. A short WhatsApp message with the link works well in Qatar.",
          "Reply to every review, positive or negative, politely and specifically. Never buy reviews or offer incentives for positive ones; it breaks Google's policies and can get reviews removed or the profile penalised.",
        ],
      },
      {
        h: "Keep your details consistent everywhere",
        ps: [
          "Google cross-checks your business name, address and phone number across the web. Make sure they match exactly on your website, social profiles and directory listings. Inconsistent details, such as an old address on one site or a different phone number on another, weaken trust in your listing.",
          "Your website should show the same details, ideally with structured data that marks up your business name, address and phone so search engines can read them reliably.",
        ],
      },
      {
        h: "Connect it to your website",
        ps: [
          "Your profile and your website work together. The profile wins the click from Maps; the website convinces the visitor. Link the profile to a fast, mobile-friendly page that matches what people searched for, with a clear call or WhatsApp button, and make sure your analytics track those enquiries.",
        ],
      },
      {
        h: "Get help with local SEO",
        ps: [
          "Odysense handles local SEO for businesses in Qatar: Google Business Profile optimisation, consistent business details, review strategy, and the website and content that turn local searches into enquiries.",
          "Request a free consultation and we'll review your profile and your website and tell you what's holding your local visibility back.",
        ],
      },
    ],
  },
  {
    slug: "bilingual-arabic-english-website-guide",
    metaTitle: "Bilingual Arabic–English Website Guide",
    title: "Building a bilingual Arabic–English website: RTL design, SEO and content",
    description: "How to plan and build a bilingual Arabic and English website for Qatar and the GCC: right-to-left design, separate URLs and hreflang for SEO, typography, and content workflow.",
    date: "2026-10-09",
    category: "Web development",
    minutes: 8,
    relatedService: { label: "Website development in Qatar", href: "/website-development-company-qatar" },
    image: { src: "/images/blog-bilingual-laptop.webp", alt: "A man working on a laptop in a cafe", w: 1200, h: 904 },
    relatedPosts: ["how-to-choose-web-design-company-qatar", "seo-in-qatar-how-businesses-get-found", "website-redesign-without-losing-seo"],
    sections: [
      {
        ps: [
          "For many businesses in Qatar and the wider GCC, a website in one language leaves customers out. But a bilingual site is more than a translated copy of the English pages. Arabic reads right to left, uses different typography, and needs its own pages that search engines can find and rank.",
          "This guide covers the decisions that make an Arabic–English website work well: structure, design, SEO and the content workflow that keeps both languages up to date.",
        ],
      },
      {
        h: "Plan the structure first",
        ps: [
          "Each language should have its own URL, so search engines can index both and show the right one to the right person. The most common pattern is a language folder, such as /ar/ for Arabic pages alongside the English pages. It keeps everything on one domain, which helps both languages benefit from the site's authority.",
          "Avoid switching languages with a script on the same URL, or relying on automatic translation widgets. Search engines generally index only one version, and the result often reads poorly to native speakers.",
        ],
      },
      {
        h: "Right-to-left design done properly",
        ps: [
          "Arabic pages need the whole layout mirrored, not just the text aligned to the right:",
        ],
        list: [
          "Navigation, columns and reading order flow from right to left.",
          "Directional icons such as arrows and progress indicators are flipped.",
          "Numbers, product codes, phone numbers and embedded English stay left to right inside Arabic text.",
          "Forms, carousels and step indicators work in the reverse direction.",
        ],
      },
      {
        ps: [
          "Modern CSS makes this much easier with logical properties, which describe spacing as \"start\" and \"end\" rather than \"left\" and \"right\", so one stylesheet serves both directions.",
        ],
      },
      {
        h: "Typography for Arabic",
        ps: [
          "Arabic fonts need careful choice. Many fonts designed for English don't include Arabic at all, and pairing a random Arabic font with your English typeface rarely looks like one brand. Choose a typeface family with good Arabic and Latin designs, or pair fonts deliberately so weight and personality match.",
          "Arabic text often needs slightly larger sizes and more generous line spacing for comfortable reading, especially on phones.",
        ],
      },
      {
        h: "SEO for two languages",
        list: [
          "Separate, indexable URLs for each language version.",
          "hreflang tags that tell search engines which pages are translations of each other.",
          "Titles, descriptions and headings written for how people actually search in each language, not word-for-word translations.",
          "An XML sitemap that includes both languages.",
          "Arabic keyword research: people often search differently in Arabic than the English equivalent suggests.",
        ],
      },
      {
        h: "Content workflow",
        ps: [
          "The hardest part of a bilingual site isn't the build; it's keeping both languages current. Decide who writes and approves Arabic content, how updates flow between languages, and what happens when one language gets ahead of the other.",
          "Use professional translation or, better, transcreation by a native writer who adapts the message rather than translating it literally. Machine translation can help with drafts but needs a native editor before publishing.",
        ],
      },
      {
        h: "Launch in English, add Arabic later?",
        ps: [
          "That's a perfectly good plan, as long as the site is built bilingual-ready from the start: a layout system that mirrors correctly, URL structure planned for a second language, and components that don't assume left-to-right. Then adding Arabic is a content project, not a rebuild.",
        ],
      },
      {
        h: "Build it right from the start",
        ps: [
          "Odysense designs and builds bilingual Arabic and English websites and stores for businesses in Qatar and the GCC, with proper right-to-left layouts, Arabic typography, and the technical SEO that lets both languages rank.",
          "Request a free consultation and we'll plan the structure and the workflow for your bilingual site.",
        ],
      },
    ],
  },
  {
    slug: "website-maintenance-cost-qatar",
    metaTitle: "Website Maintenance in Qatar: Cost & Scope",
    title: "Website maintenance in Qatar: what it covers, what it costs, and what happens without it",
    description:
      "What website maintenance includes for a business site or online store in Qatar, the running costs to budget for, and the problems that start when nobody looks after the site.",
    date: "2026-11-13",
    category: "Web design",
    minutes: 7,
    relatedService: { label: "Website design in Qatar", href: "/website-design-company-in-qatar" },
    image: { src: "/images/svc-software.webp", alt: "A developer in glasses working at a glowing monitor", w: 1200, h: 675 },
    relatedPosts: ["how-much-does-a-website-cost-in-qatar", "website-redesign-without-losing-seo", "store-portal-woocommerce-management"],
    sections: [
      {
        ps: [
          "The short answer: website maintenance in Qatar covers software updates, security, backups, monitoring, domain and certificate renewals, and small content changes. The fixed running costs are modest (a domain is roughly QAR 50–150 a year, and hosting runs from free tiers to QAR 500+ a year for managed plans), while hands-on maintenance is priced by how much the site does and how often it changes.",
          "A site that nobody maintains doesn't fail on day one. It drifts: plugins fall out of date, a renewal email goes to someone who left, a form quietly stops sending leads. This guide covers what good maintenance includes so you can budget for it, whoever does the work.",
        ],
      },
      {
        h: "What maintenance actually includes",
        list: [
          "Software updates: the CMS (for example WordPress), its theme and plugins, or the framework a custom site runs on. Updates close security holes and keep things compatible.",
          "Security: a firewall or security service, malware scanning, strong admin passwords and two-factor login, and removing old user accounts.",
          "Backups: automatic daily or weekly backups stored away from the server, and a restore you have actually tested.",
          "Monitoring: uptime alerts, so you hear about an outage before your customers do, plus a check that contact forms and checkout still work.",
          "Renewals: the domain, the SSL certificate and any paid plugins or licences, all registered to the business rather than to a freelancer's personal account.",
          "Content and small changes: new team members, prices, offers, pages and photos, in English and Arabic if the site is bilingual.",
          "Performance and SEO checks: page speed, broken links, Search Console errors and the sitemap.",
        ],
      },
      {
        h: "The running costs to budget for",
        ps: [
          "Every website has a few fixed costs, whoever maintains it:",
        ],
        list: [
          "Domain name: roughly QAR 50–150 a year, depending on the ending and the registrar.",
          "Hosting: from free tiers on modern platforms to QAR 500+ a year for managed hosting, more for busy stores.",
          "Premium plugins, themes or software licences, if the site uses them.",
          "Business email on your domain, usually billed per user.",
        ],
      },
      {
        ps: [
          "On top of that is the work itself. A brochure site that changes twice a year needs far less attention than an online store with daily orders, payment and shipping integrations and frequent promotions. Ask for a fixed monthly plan with a clear list of what's included, and agree a rate for anything outside it.",
          "For online stores we build, the first year of domain and hosting is included in the build. WooCommerce stores also get Store Portal free for the first year, and its published add-ons cover the ongoing work: automated backups (QAR 80 a month), SEO and performance (QAR 800 a month), and full order and website management (QAR 1,000 a month), each billed annually.",
        ],
      },
      {
        h: "What happens when nobody maintains the site",
        list: [
          "Hacked sites: out-of-date plugins are one of the most common ways small business sites get compromised, and cleaning up costs far more than the updates would have.",
          "Expired domains: if the renewal reminder goes to an old email address, the site and your email can go offline together.",
          "Lost leads: a broken contact form or WhatsApp link fails silently. You only notice when enquiries stop.",
          "Slow pages and falling rankings: images pile up, plugins add weight, and search engines and visitors both lose patience.",
          "No way back: without a recent tested backup, one bad update can cost days of rebuilding.",
        ],
      },
      {
        h: "Do it yourself, freelancer or agency?",
        ps: [
          "If your site is simple and someone on your team is comfortable with updates and backups, doing it in-house is fine, as long as it's on a calendar and not left to memory. A freelancer can work well for small sites; make sure the domain, hosting and admin accounts stay in your name so you're never locked out.",
          "An agency makes sense when the site earns money directly (an online store, a booking system, a lead-generation site) and downtime has a real cost. Ask any provider three questions: what exactly is included each month, how fast they respond when something breaks, and how you'd get everything back if you moved on.",
        ],
      },
      {
        h: "A simple monthly checklist",
        list: [
          "Install updates on a staging copy first, then on the live site.",
          "Confirm last night's backup exists and that it opens.",
          "Send a test enquiry through every form and tap every WhatsApp button.",
          "For stores: place a test order and check the payment, email and stock all update.",
          "Check Google Search Console for errors and the page speed report for slow pages.",
          "Note domain, certificate and licence renewal dates for the next 90 days.",
        ],
      },
      {
        h: "Let us look after it",
        ps: [
          "Odysense designs, builds and maintains websites and online stores for businesses in Qatar and the GCC, in English and Arabic. Book a free consultation and we'll review your current site, flag anything urgent, and quote a fixed monthly plan for keeping it secure, fast and up to date.",
        ],
      },
    ],
  },
  {
    slug: "mobile-app-vs-web-app-qatar",
    metaTitle: "Mobile App or Web App? A Guide for Qatar",
    title: "Mobile app or web app? How businesses in Qatar should decide",
    description:
      "Native mobile app, web app or a well-built website: what each one is good at, what each costs in Qatar, and a simple way to choose the right first step for your business.",
    date: "2026-11-13",
    category: "Mobile apps",
    minutes: 8,
    relatedService: { label: "Mobile app development in Qatar", href: "/mobile-app-development-company-qatar" },
    image: { src: "/images/home-engineering.webp", alt: "A young man typing on a laptop at a dark wooden desk", w: 800, h: 1200 },
    relatedPosts: ["mobile-app-development-cost-qatar", "startup-mvp-development-qatar", "custom-software-development-cost-qatar"],
    sections: [
      {
        ps: [
          "The short answer: build a native mobile app when customers will use it often and you need things only an app does well, such as reliable push notifications, offline use or the camera and location in the background. Build a web app when you need software that works on any device without an install, and a website when people mainly need to find you, trust you and contact you. In Qatar, our mobile apps start at QAR 15,000–20,000, custom software MVPs from QAR 10,000, and websites at QAR 2,000–10,000.",
          "Many businesses ask for an app when what they need first is a fast website or a simple web app. Others put off an app their customers would use every week. Here's how to tell which situation you're in.",
        ],
      },
      {
        h: "Three different things",
        list: [
          "A website tells people who you are and helps them contact you or buy. It's found through Google and opens instantly from a link.",
          "A web app is software in the browser: a booking system, a customer portal, a dashboard, an ordering page. Nothing to install, one version for every device, and updates go live for everyone at once.",
          "A native mobile app is installed from the App Store or Google Play. It lives on the home screen, can send push notifications, works offline and uses the phone's hardware more deeply.",
        ],
      },
      {
        h: "When a native app is worth it",
        list: [
          "Customers will open it often: weekly or daily use, such as ordering, booking, loyalty or tracking.",
          "Push notifications drive the business: order updates, reminders, offers people actually want.",
          "It needs the phone itself: camera-heavy features, location, Bluetooth, health data or offline work in the field.",
          "Being in the app stores matters for your market or your investors.",
        ],
      },
      {
        h: "When a web app or website is the smarter first step",
        list: [
          "People use it occasionally: a quote request, a one-off booking, an account they check now and then. Few will install an app for that.",
          "You need to be found on Google. App pages don't rank like web pages, and most first visits start with a search.",
          "You're still testing the idea. A web app can be changed daily without app store reviews, so you learn faster and spend less.",
          "Your users are staff or business customers on laptops as much as phones.",
        ],
      },
      {
        h: "Costs beyond the build",
        ps: [
          "Apps carry a few costs that websites don't: an Apple Developer Program membership (USD 99 a year) and a one-time Google Play registration fee (USD 25), app store review before each release, and regular updates as Apple and Google release new versions of iOS and Android. Build them into the plan from the start.",
          "A web app avoids store fees and reviews, but it still needs hosting, security and maintenance like any software. Either way, ask for a quote that separates the first build from the monthly running costs.",
        ],
      },
      {
        h: "The middle path: start on the web, add the app",
        ps: [
          "A common, sensible route is to launch a responsive web app first, prove people use it, then build the native app on the same backend. The data, accounts and business logic are reused, so the app becomes a new front end rather than a second project. Modern web apps can also be added to the home screen, and on recent versions of iOS and Android they can send notifications once installed that way.",
          "If you already know customers will use the product every week and notifications are central to it, it's usually better to build the native app from the start.",
        ],
      },
      {
        h: "Questions to answer before you decide",
        list: [
          "How often will a typical customer use it in a month?",
          "Which features need the phone's hardware or must work offline?",
          "How will people find it the first time: search, social, in store, a QR code?",
          "Does it need Arabic and English, and right-to-left layouts?",
          "Who will run it after launch, and what's the budget for updates?",
        ],
      },
      {
        h: "Talk it through with us",
        ps: [
          "Odysense builds websites, web apps and native mobile apps for businesses in Qatar and the GCC, including our own products such as QFlow and WASL, and client apps such as QSeat on the App Store. Book a free consultation and we'll recommend the right first step for your idea, with a fixed quote.",
        ],
      },
    ],
  },
  {
    slug: "website-speed-qatar",
    metaTitle: "Why Is My Website Slow? Speed Fixes for Qatar",
    title: "Why is my website slow? Speed fixes that help Qatar businesses rank and convert",
    description:
      "The usual reasons business websites and online stores in Qatar load slowly on phones, how to measure speed with Google's Core Web Vitals, and the fixes that make the biggest difference.",
    date: "2026-11-13",
    category: "Web development",
    minutes: 7,
    relatedService: { label: "Website development in Qatar", href: "/website-development-company-qatar" },
    image: { src: "/images/about-workspace.webp", alt: "A developer at a white desk with two monitors in a bright studio", w: 1200, h: 670 },
    relatedPosts: ["seo-in-qatar-how-businesses-get-found", "website-redesign-without-losing-seo", "how-much-does-ecommerce-website-cost-qatar"],
    sections: [
      {
        ps: [
          "The short answer: most slow business websites are slowed down by oversized images, too many plugins and third-party scripts, and low-cost hosting. Measure the site with Google's PageSpeed Insights and the Core Web Vitals report in Search Console, fix the biggest problems first (usually images and scripts), and aim for the main content to appear within 2.5 seconds on a phone.",
          "Speed isn't a technical vanity metric. Most visitors in Qatar arrive on a phone, often from Instagram, WhatsApp or a Google search, and a slow page loses them before they see what you offer. Google also uses page experience signals when ranking pages.",
        ],
      },
      {
        h: "How to measure it",
        ps: [
          "Google's Core Web Vitals are the most useful yardstick, because they measure what visitors actually experience. A page is in good shape when it meets these targets:",
        ],
        list: [
          "Largest Contentful Paint (LCP) of 2.5 seconds or less: how long until the main image or heading appears.",
          "Interaction to Next Paint (INP) of 200 milliseconds or less: how quickly the page responds when someone taps.",
          "Cumulative Layout Shift (CLS) of 0.1 or less: how much the page jumps around while loading.",
        ],
      },
      {
        ps: [
          "Run your key pages (home, main service or category pages, product pages and checkout) through PageSpeed Insights and check the mobile results first. Search Console's Core Web Vitals report shows the same measures from real visitors across the whole site.",
        ],
      },
      {
        h: "The usual culprits",
        list: [
          "Huge images: photos uploaded straight from a camera or phone, several megabytes each, shown at a fraction of their size.",
          "Too many plugins and scripts: chat widgets, sliders, tracking pixels, pop-ups and page builders, each adding code to every page.",
          "Cheap or distant hosting: slow servers, no caching and no content delivery network (CDN) close to visitors in the Gulf.",
          "Heavy fonts: several font families and weights loading before the text can show.",
          "Autoplay video and image sliders at the top of the page, which delay the content people came for.",
        ],
      },
      {
        h: "Fixes that make the biggest difference",
        list: [
          "Resize and compress images, serve modern formats such as WebP, and lazy-load anything below the first screen.",
          "Remove plugins and scripts you don't need, and load the rest after the page has appeared.",
          "Use caching and a CDN so pages are served from close to your visitors.",
          "Limit fonts to the weights you use, and let text show while fonts load.",
          "Reserve space for images, banners and embeds so the layout doesn't jump.",
          "For stores, keep product and category pages lean: fewer widgets, smaller galleries, a simple checkout.",
        ],
      },
      {
        h: "Speed sells",
        ps: [
          "When we built Eleganza's online store, mobile pages loaded in 2.1 seconds, every order came through on mobile, and the conversion rate rose 60% after launch. Speed wasn't the only change, but a fast, simple mobile experience was at the centre of it. You can read the full case study on our work page.",
        ],
      },
      {
        h: "Fix it or rebuild it?",
        ps: [
          "If the site is built on a sound foundation, an optimisation pass on images, scripts, caching and hosting often brings it into the green. If it's built on a heavy page builder with dozens of plugins, the speed you can gain is limited, and a rebuild on a modern stack can cost less over time than repeated patching. If you do rebuild, keep your URLs or redirect them properly so you don't lose rankings.",
        ],
      },
      {
        h: "Get a free speed review",
        ps: [
          "Odysense builds fast websites and online stores for businesses in Qatar and the GCC, in English and Arabic. Book a free consultation and we'll review your site's Core Web Vitals, show you what's slowing it down, and tell you honestly whether to optimise or rebuild.",
        ],
      },
    ],
  },
  {
    slug: "cash-on-delivery-online-store-qatar",
    metaTitle: "Cash on Delivery for Online Stores in Qatar",
    title: "Cash on delivery for online stores in Qatar: how to offer it without losing money",
    description:
      "How to set up cash on delivery for an online store in Qatar and the GCC: when it helps sales, how to reduce refused orders, and how to move customers towards online payment over time.",
    date: "2026-11-13",
    category: "E-commerce",
    minutes: 7,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/card-ecommerce.webp", alt: "A woman holding a parcel label marked Return beside a cardboard box", w: 630, h: 900 },
    relatedPosts: ["payment-gateways-qatar-ksa-compared", "whatsapp-order-notifications-ecommerce", "launching-online-fashion-store-gulf-checklist"],
    sections: [
      {
        ps: [
          "The short answer: offer cash on delivery (COD) alongside online payment, not instead of it. COD lowers the barrier for first-time buyers, but refused and unreachable orders cost you shipping both ways. Confirm COD orders before dispatch (WhatsApp works well), set sensible limits, connect your courier so payment status flows back to the store, and give customers a reason to pay online.",
          "Many shoppers in Qatar and the wider Gulf still like to pay when the parcel arrives, especially with a store they haven't bought from before. Done well, COD wins those customers. Done carelessly, it fills your warehouse with returned parcels.",
        ],
      },
      {
        h: "When COD helps, and when it hurts",
        list: [
          "It helps with new customers who don't yet trust your brand with their card details.",
          "It helps in categories where people want to see the product first, such as fashion and gifts.",
          "It hurts when orders are impulsive and easy to refuse at the door.",
          "It hurts with high-value orders, where a refusal ties up stock and cash for days.",
          "It always costs more to run: the courier collects cash, settles it later, and charges for the service and for any returns.",
        ],
      },
      {
        h: "Set it up properly",
        list: [
          "Show COD as one option at checkout, with online payment first.",
          "Set limits: a maximum order value for COD, and COD only to delivery areas your courier covers reliably.",
          "Check your courier's COD fee and settlement timing and build them into your pricing or a small COD charge, shown clearly before checkout.",
          "Connect the courier to your store so tracking and cash collection update the order status automatically. We integrate any courier that offers an API.",
          "Keep a simple rule for repeat refusals, such as online payment only for customers who refused before.",
        ],
      },
      {
        h: "Confirm before you ship",
        ps: [
          "The single most effective step is confirming every COD order before it leaves the warehouse. An automatic WhatsApp message with the order summary and a confirm button weeds out mistakes and second thoughts early, while shipping is still free to cancel. Follow-up messages when the parcel is out for delivery reduce failed deliveries because the customer is expecting it.",
          "With the official WhatsApp Business API, these messages can be sent automatically from your store. WASL, our WhatsApp platform, does this for order confirmations, delivery updates and customer replies in one inbox.",
        ],
      },
      {
        h: "Move customers to online payment over time",
        list: [
          "Make online payment the easiest option: a fast checkout with local cards and wallets your gateway supports.",
          "Offer a small reason to pay online: free delivery above a threshold, or faster dispatch.",
          "Once a customer has received a COD order, invite them to pay online next time.",
          "Watch the numbers each month: COD share, refusal rate and cost per refused order.",
        ],
      },
      {
        h: "Payments in Qatar",
        ps: [
          "For online payments, we've integrated MyFatoorah, Tap Payments, PayTabs, Amazon Payment Services, SADAD and QNB on live stores in Qatar, and we can integrate others on request. Our guide to payment gateways in Qatar and KSA covers how to choose.",
        ],
      },
      {
        h: "Build it in from day one",
        ps: [
          "Odysense builds online stores for Qatar and the GCC with online payments, cash on delivery, courier integration and WhatsApp order updates set up together. Book a free consultation and we'll plan the checkout and delivery flow for your store.",
        ],
      },
    ],
  },
  {
    slug: "qa-domain-rules-october-2026",
    metaTitle: "New .qa Domain Rules (Oct 2026): What Changed",
    title: "Qatar's new .qa domain rules (22 October 2026): what businesses need to know",
    description:
      "From 22 October 2026, registering a .qa domain needs a link to Qatar. What changed, what it means for existing .qa websites and online stores, and the checks to make now.",
    date: "2026-11-13",
    category: "Web development",
    minutes: 7,
    relatedService: { label: "Website development in Qatar", href: "/website-development-company-qatar" },
    image: { src: "/images/home-growth.webp", alt: "Two colleagues reviewing documents and a tablet in warm afternoon light", w: 1200, h: 800 },
    relatedPosts: ["qa-domain-online-store-qatar", "qatar-ecommerce-licence-qar-500-194-activities", "website-maintenance-cost-qatar"],
    sources: [
      { label: "Domain Name Wire — .qa domains get new restrictions (21 Oct 2026)", url: "https://domainnamewire.com/2026/10/21/qa-domains-get-new-restrictions-change-your-nameservers-now/" },
      { label: "AEserver — Qatar .qa domain rules changing 22 October 2026", url: "https://www.aeserver.com/qatar-qa-domain-policy-changes-2026/" },
      { label: "Domgate — October 2026 in country domains: what changed", url: "https://domgate.com/news/october-2026-country-domains-round-up" },
      { label: "Unitech — New .qa domain policy 2026: documents for new and existing holders", url: "https://www.unitech.qa/announcements/164" },
      { label: "Abou Naja — Qatar's new .qa domain rules: why a Qatar trademark now matters", url: "https://abounaja.com/news/qatars-new-qa-domain-rules-why-a-qatar-trademark-now-matters-for-brand-protection" },
    ],
    sections: [
      {
        ps: [
          "The short answer: since 22 October 2026, a new .qa domain can only be registered by someone with a connection to Qatar. Registrars report that individuals need a Qatar ID or eligible residency document, and businesses need a Qatari commercial registration or trade licence, or a trademark registered in Qatar. Existing .qa domains are not cancelled and keep renewing, but changes to them can trigger the new eligibility check, so make sure your details and documents are in order before you change anything.",
          "The change matters to every business in Qatar with a .qa website or email, and to online sellers who need a .qa or .com.qa domain under the new e-commerce licence. Here's what registrars have reported, what's still unclear, and what to do now.",
          "Odysense builds websites and online stores; we're not a domain registry or a law firm. The registry hadn't published its full updated guidelines when several of the notices below were written, so confirm the details with your registrar or the Qatar Domains Registry before acting.",
        ],
      },
      {
        h: "What changed on 22 October 2026",
        ps: [
          "The Qatar Domains Registry, operated by Qatar's Communications Regulatory Authority (CRA), moved to a new technical platform and a new set of domain policies on 22 October 2026. Registrar notices describe these main changes:",
        ],
        list: [
          "Eligibility for .qa: a second-level .qa domain (yourname.qa) can no longer be registered by anyone, anywhere. You need a connection to Qatar.",
          "Individuals: a valid Qatar ID (QID) or an eligible Qatar residency document.",
          "Businesses: a valid Qatari commercial registration (CR) or applicable trade licence, or a trademark registered in Qatar.",
          "No reselling: the new policy prohibits selling, renting or leasing a second-level .qa domain.",
          ".com.qa: this ending already required a Qatari entity or a Qatari trademark, and new .qa names now follow similar rules.",
        ],
      },
      {
        h: "What it means for existing .qa domains",
        ps: [
          "Registrars agree that existing .qa domains were not cancelled on 22 October and that renewals continue. The catch is in changes: according to registrar notices, changing a domain's registration details brings the new eligibility requirements into play. Domain Name Wire reported that changing nameservers is one of those triggers, while changing individual DNS records such as A or CNAME records at your DNS host is not.",
          "Some registrars are also asking existing holders to provide eligibility documents now, so they're ready when the registry checks. If your registrar has asked, don't ignore the email.",
        ],
      },
      {
        h: "What's still unclear",
        list: [
          "Whether, and how, companies based outside Qatar can register .qa names. Reports differ; a trademark registered in Qatar is the route most often mentioned.",
          "The exact documents each registrar will accept, and how long checks take.",
          "Transfer and renewal details: at least one registrar reports a 60-day transfer lock on newly registered or transferred domains, and terms of up to 10 years.",
          "Availability: some registrars paused new .qa registrations and transfers around the switchover. Check with yours before you plan a launch date around a new domain.",
        ],
      },
      {
        h: "What to do now",
        list: [
          "Check who the domain is registered to. It should be your business, with your current CR or trade licence, not a former employee, freelancer or agency.",
          "Have your documents ready: CR or trade licence for a company, QID for an individual, or your Qatar trademark registration.",
          "Talk to your registrar before changing nameservers, moving hosting providers or transferring the domain, so a routine change doesn't stall on an eligibility check.",
          "Keep renewals on auto-renew with a payment method that works. A domain that lapses would have to be registered again under the new rules, and someone else could take it.",
          "Planning a new brand or store? Confirm the .qa name is available and that you're eligible before you print packaging or launch campaigns.",
          "Selling online under the e-commerce licence? The licence requires a .qa or .com.qa domain through one of the eight CRA-approved providers, so sort the domain early.",
        ],
      },
      {
        h: "If you're moving your site to a .qa domain",
        ps: [
          "Moving an existing website or store from .com to .qa is routine when it's planned: one-to-one 301 redirects, an updated sitemap and canonical tags, and Google Search Console told about the move. Our guide to setting up a .qa domain for an online store walks through the steps so you keep your search rankings.",
        ],
      },
      {
        h: "We can help with the website side",
        ps: [
          "Odysense builds and maintains websites and online stores for businesses in Qatar and the GCC, and we plan domain moves so rankings, email and payments keep working. Book a free consultation and we'll check your setup and plan any move with you and your registrar.",
        ],
      },
    ],
  },
  {
    slug: "conference-booth-gamification-qatar",
    metaTitle: "Booth Games at a Conference: What We Learned",
    title: "Turning a health conference booth into a live game: what we learned running the MoPH challenge",
    description:
      "How we built and ran the Medical Waste Segregation Challenge for the Ministry of Public Health at a conference in Qatar: three short games, phones as controllers, a live leaderboard, and lessons for any event booth.",
    date: "2026-11-13",
    category: "Events & gamification",
    minutes: 7,
    relatedService: { label: "Gamification & brand activations", href: "/gamification-brand-activation-qatar" },
    image: { src: "/images/card-gamification-team.webp", alt: "A team gathered around a table while a colleague explains a plan", w: 600, h: 800 },
    relatedPosts: ["event-gamification-ideas-qatar", "live-quiz-polls-qa-gcc-events"],
    sections: [
      {
        ps: [
          "The short answer: a booth game works when it teaches one clear thing in a minute or two, lets people play on their own phone with no app, and puts the scores on a big screen so the room joins in. That's how we approached the Medical Waste Segregation Challenge, which we built and ran for Qatar's Ministry of Public Health (MoPH) at its medical waste management conference on 12 November 2026.",
          "Conference booths compete for a few minutes of attention between sessions. A game earns those minutes if it's quick to start, easy to understand and fun to win. Here's what we built, how the day went, and what we'd tell anyone planning an activation.",
        ],
      },
      {
        h: "The brief",
        ps: [
          "MoPH wanted conference visitors to remember how healthcare waste should be segregated: which container colour, which label and which hazard symbol go with each type of waste. The rules already existed on two MoPH posters. Our job was to turn them into something people would choose to play, without changing a word of the guidance.",
          "That shaped the first rule of the build: every item, colour, label and rule in the games comes from those two posters, and nothing else.",
        ],
      },
      {
        h: "What we built",
        list: [
          "Bin Rush: a medical waste item appears and players tap the right bin before the timer runs out, with lives, streaks and faster items as they go.",
          "Code Breaker: quick questions on container colours, label wording, hazard symbols and segregation rules, scored for accuracy and speed.",
          "Symbol Match: a card-flip game pairing hazard symbols and characteristics with their waste category.",
          "A booth kiosk with a leaderboard and a full-screen leaderboard for a second screen.",
          "Live multiplayer: the host starts a round, attendees scan a QR code and play the same round on their phones, and a big-screen leaderboard updates as they play.",
          "An admin panel to adjust timings, lives and question types, edit the content, and export scores as a CSV on the day.",
        ],
      },
      {
        h: "On the day",
        ps: [
          "The games ran at the booth kiosk and in live rounds on the big screen. On the conference day, attendees joined live multiplayer rooms 35 times from their phones across 10 rooms. Kiosk scores stay on the booth device, so they're counted separately from the live rounds.",
        ],
      },
      {
        h: "What we learned",
        list: [
          "Keep it short. A Bin Rush round lasts 60 seconds, so people can play between sessions and come back to beat their score.",
          "Let the client own the content. Building only from MoPH's posters means every answer matches the official guidance, and the admin panel lets the team adjust content without a developer.",
          "Phones beat queues. A QR code puts the game in everyone's hand at once, instead of one person at a time on a tablet.",
          "The leaderboard is the hook. Names on a big screen turn a quiz into a competition the whole room watches.",
          "Plan for the venue. The booth games kept scores on the kiosk itself, so they didn't depend on the venue network, while the live rounds ran through our server.",
          "Make the result useful afterwards. Scores export as a CSV, and the participation numbers come from the live game's own records.",
        ],
      },
      {
        h: "Using the same approach at your event",
        ps: [
          "The format works well beyond health: product knowledge at a launch, safety rules for staff, brand trivia at a mall activation, or a sponsor challenge at a sports event. The ingredients stay the same: a short game built on your own content, phones as controllers, a live leaderboard, and consented sign-ups where you want leads.",
        ],
      },
      {
        h: "Plan your activation with us",
        ps: [
          "Odysense designs, builds and runs games and live audience engagement for events in Qatar and the GCC. Read the full MoPH case study on our work page, try the demos on our gamification page, or book a free consultation and we'll suggest a format for your event with a fixed quote.",
        ],
      },
    ],
  },
  {
    slug: "restaurant-website-design-qatar",
    metaTitle: "Restaurant Website Design in Qatar: Guide",
    title: "Restaurant website design in Qatar: what to include so guests book, order and find you",
    description:
      "What a restaurant or café website in Doha needs in 2026: a menu that works on phones, ordering and reservations, Arabic and English, Google Maps and WhatsApp, and what it costs.",
    date: "2026-12-15",
    category: "Web design",
    minutes: 7,
    relatedService: { label: "Website design in Qatar", href: "/website-design-company-in-qatar" },
    image: { src: "/images/qflow-cafe.webp", alt: "A guest ordering from her phone at a cafe table", w: 900, h: 1200 },
    relatedPosts: ["qr-code-ordering-restaurants-qatar", "restaurant-delivery-aggregators-one-screen", "google-business-profile-qatar"],
    sections: [
      {
        ps: [
          "The short answer: a restaurant website in Qatar should load fast on a phone and show five things within a tap: the menu as real text (not a PDF), your location on Google Maps, opening hours, a WhatsApp or call button, and a way to order or book. Build it in Arabic and English, keep it in step with your Google Business Profile, and it becomes your best-converting marketing channel. A professionally designed restaurant site in Qatar typically costs QAR 2,000–10,000 depending on pages and features.",
          "Most guests find a restaurant on Google Maps, Instagram or a delivery app, then check the website before deciding. That visit lasts seconds, on a phone, often in the car. Here's what the site needs to win it.",
        ],
      },
      {
        h: "The five things every restaurant site needs",
        list: [
          "A real menu: dishes, short descriptions and prices as text on the page, with photos for the signature items. PDF menus are slow on phones, hard to read and invisible to search engines.",
          "Location and directions: an embedded map, the area name people actually use, parking notes, and one tap to open Google Maps.",
          "Opening hours, kept current: including Ramadan and public holiday hours, which are exactly when guests check.",
          "One-tap contact: a WhatsApp button and a call button, visible on every page.",
          "A clear next step: book a table, order for pickup or delivery, or both.",
        ],
      },
      {
        h: "Ordering: your own, the apps, or both",
        ps: [
          "Delivery apps bring reach, but every order pays a commission and the customer relationship stays with the app. Many restaurants keep the apps for discovery and add their own ordering for regulars: pickup and delivery through the website, and QR ordering at the table.",
          "QFlow, our restaurant platform, covers that side: QR ordering and bill splitting at the table, a POS and kitchen display, and Talabat, Snoonu, Rafeeq and Keeta orders brought into one screen. The website then links straight to your own ordering instead of sending every guest to an app.",
        ],
      },
      {
        h: "Reservations that guests actually use",
        ps: [
          "If you take bookings, make it possible in under a minute: date, time, party size, name and mobile number, with a confirmation on WhatsApp or SMS. For busy venues, a table-booking app can go further; QSeat, a client app we built, lets diners pick their table on a live floor plan and check in with a QR code.",
        ],
      },
      {
        h: "Arabic and English, done properly",
        ps: [
          "Guests in Qatar search in both languages. A bilingual site needs its own Arabic pages with a proper right-to-left layout, dish names that read naturally in each language, and both versions linked so Google shows the right one. Machine-translated menus read badly to native speakers; it's worth having a native writer check them.",
        ],
      },
      {
        h: "Get found on Google and Maps",
        list: [
          "Keep your name, address, phone and hours identical on the website and your Google Business Profile.",
          "Add restaurant structured data (cuisine, address, hours, menu link) so search engines understand the page.",
          "Write a short page for each branch if you have more than one, with its own map and hours.",
          "Ask happy guests for Google reviews, and reply to them.",
          "Use real photos of your food and space. Stock images make a restaurant look like everywhere else.",
        ],
      },
      {
        h: "Mistakes we see often",
        list: [
          "A homepage video or slideshow that takes seconds to load before the menu appears.",
          "Prices missing or out of date, which sends guests to the delivery app instead.",
          "An Instagram feed embedded at the top, pushing the menu and contact details down.",
          "No way to contact the restaurant without scrolling to the footer.",
        ],
      },
      {
        h: "Build it with us",
        ps: [
          "Odysense designs bilingual restaurant and café websites in Qatar, with ordering, reservations and WhatsApp built in, and QFlow for the operation behind them. Book a free consultation and we'll show you what your site needs and quote it as a fixed price.",
        ],
      },
    ],
  },
  {
    slug: "arabic-seo-qatar",
    metaTitle: "Arabic SEO in Qatar: How to Rank in Arabic",
    title: "Arabic SEO in Qatar: how to rank when your customers search in Arabic",
    description:
      "How to get an Arabic website or the Arabic pages of a bilingual site ranking in Qatar and the GCC: structure, hreflang, Arabic keyword research, content and local signals.",
    date: "2026-12-15",
    category: "SEO",
    minutes: 8,
    relatedService: { label: "SEO services in Qatar", href: "/digital-marketing-agency-qatar/seo-services-qatar" },
    image: { src: "/images/svc-marketing.webp", alt: "A woman reviewing a wall of sticky notes and charts", w: 1200, h: 675 },
    relatedPosts: ["bilingual-arabic-english-website-guide", "seo-in-qatar-how-businesses-get-found", "google-business-profile-qatar"],
    sections: [
      {
        ps: [
          "The short answer: to rank in Arabic in Qatar you need real Arabic pages on their own URLs, linked to their English versions with hreflang, written by a native speaker around the words people actually type, and backed by the same local signals as your English site: a complete Google Business Profile, consistent contact details and links from Qatari and Gulf sites. Translating your English pages word for word, or relying on a translation widget, rarely ranks.",
          "Arabic search in the Gulf is less crowded than English for many business terms, so well-built Arabic pages can earn visibility faster. Here's how to do it properly.",
        ],
      },
      {
        h: "Give Arabic its own pages",
        list: [
          "Separate URLs for each language, for example /ar/ followed by the same path as the English page.",
          "hreflang tags on both versions pointing to each other, plus an x-default, so Google shows Arabic searchers the Arabic page.",
          "A right-to-left layout, Arabic titles and meta descriptions, and Arabic headings, not just Arabic body text.",
          "Both languages listed in your XML sitemap.",
          "A visible language switch on every page that goes to the same page in the other language, not to the homepage.",
        ],
      },
      {
        h: "Research Arabic keywords, don't translate them",
        ps: [
          "People rarely search in Arabic with the exact words a translator would choose. They mix formal Arabic and Gulf phrasing, use English brand and platform names, and spell the same word in different ways (for example with or without hamza, or ة written as ه). A few practical rules:",
        ],
        list: [
          "Start from how customers talk on WhatsApp and the phone, then check those phrases in Google's suggestions and in Search Console.",
          "Keep platform and product names in Latin script where people search that way: WooCommerce, Shopify, WhatsApp.",
          "Cover the common variants naturally in the text instead of forcing one spelling everywhere.",
          "Expect different winners: a service people search for in English may have a different Arabic phrase with more demand.",
        ],
      },
      {
        h: "Write for Arabic readers",
        ps: [
          "Arabic pages rank and convert when they read as if they were written in Arabic first. Use a native writer or editor, keep sentences clear, answer the question in the first lines, and adapt examples, prices and calls to action to the audience. Machine translation can help with a first draft but needs a native edit before it goes live.",
        ],
      },
      {
        h: "Local signals count in Arabic too",
        list: [
          "Add your Arabic business name and description to your Google Business Profile.",
          "Keep the name, address and phone identical across the Arabic site, the English site and directories.",
          "Earn links and mentions from Qatari and Gulf sites: partners, associations, clients and local press.",
          "Collect Google reviews; reviews written in Arabic help Arabic-speaking customers decide.",
        ],
      },
      {
        h: "Measure the Arabic site separately",
        ps: [
          "In Google Search Console, filter performance by pages that contain /ar/ to see which Arabic queries bring impressions and clicks, and which pages sit just off the first page. Those are usually the quickest wins: improve the title, expand the answer and link to the page from related Arabic articles.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Arabic and English on the same URL, switched with a script, so Google indexes only one.",
          "Arabic body text under English titles and headings.",
          "Images with English text and no Arabic alternative.",
          "Forms, error messages and buttons left in English on Arabic pages.",
        ],
      },
      {
        h: "Rank in both languages with us",
        ps: [
          "Odysense builds bilingual Arabic and English websites for businesses in Qatar and the GCC, and runs SEO in both languages. SEO is quoted per project, so request a callback and we'll review where your Arabic pages stand and what it would take to grow them.",
        ],
      },
    ],
  },
  {
    slug: "choose-software-development-company-qatar",
    metaTitle: "Choosing a Software Development Company in Qatar",
    title: "How to choose a software development company in Qatar: questions to ask before you sign",
    description:
      "A practical checklist for choosing a software or app development partner in Qatar: proof of delivery, who owns the code, how scope and budget work, support, security and red flags.",
    date: "2026-12-15",
    category: "Software",
    minutes: 8,
    relatedService: { label: "Software development in Qatar", href: "/software-development-company-qatar" },
    image: { src: "/images/blog-agency-meeting.webp", alt: "A team discussing a website project around a laptop", w: 1200, h: 840 },
    relatedPosts: ["custom-software-development-cost-qatar", "startup-mvp-development-qatar", "how-to-choose-web-design-company-qatar"],
    sections: [
      {
        ps: [
          "The short answer: choose a software company in Qatar that can show you products it has shipped and still runs, uses an in-house team, puts code ownership and accounts in your name in the contract, starts with a short discovery phase that fixes the scope and price of a first version, and commits to support after launch. At Odysense, custom software MVPs start from QAR 10,000, and we quote a fixed price once the scope is clear.",
          "Most software projects that go wrong do so for reasons you can spot before signing: vague scope, unclear ownership, no plan for after launch. These questions help you find them.",
        ],
      },
      {
        h: "1. Can they show working software?",
        ps: [
          "Ask for live products, not mock-ups: apps you can download, portals you can log into on a demo account, systems with real users. Ask what the company built itself and what it outsourced, and who on the team will actually work on your project. A company that builds and runs its own products has to keep them working every day, which is a useful sign.",
        ],
      },
      {
        h: "2. Who owns the code and the accounts?",
        list: [
          "The source code and intellectual property should transfer to you on payment, in writing.",
          "The code repository, cloud hosting, domain, app store accounts and third-party services should be in your company's name, with the developer added as a user.",
          "Ask how you'd take the project to another team if you ever needed to, and what documentation you'd receive.",
        ],
      },
      {
        h: "3. How are scope and price set?",
        ps: [
          "A good partner starts with discovery: understanding the users, the workflow and the must-have features, then agreeing a first version small enough to launch and learn from. That first version should have a fixed price and a feature list both sides sign. Be cautious of open-ended hourly estimates for a whole product, or a price given before anyone has asked how your business works.",
        ],
      },
      {
        h: "4. How will you work together?",
        list: [
          "How often you'll see working software (weekly or fortnightly demos beat a big reveal at the end).",
          "Who your day-to-day contact is, and whether they can discuss the business, not just the code.",
          "Whether the team works in Arabic and English, if your users or staff need both.",
          "How changes to the scope are priced and approved.",
        ],
      },
      {
        h: "5. What happens after launch?",
        ps: [
          "Software needs updates, security fixes, monitoring and small improvements. Ask for the support terms before you sign: response times, what's included each month, and the rate for new features. If the system handles customer data, ask how it's stored, backed up and protected, and check with your own advisers whether Qatar's personal data protection law or your sector's rules apply.",
        ],
      },
      {
        h: "Red flags",
        list: [
          "No live examples, only designs or screenshots.",
          "Reluctance to put code ownership in the contract.",
          "Accounts registered in the developer's name.",
          "A full-product price with no discovery or written scope.",
          "No answer on support after launch.",
        ],
      },
      {
        h: "Talk to a team that ships",
        ps: [
          "Odysense is a software company at Qatar Science & Technology Park. We build our own products, including WASL, QFlow and Store Portal, and client platforms such as QSeat, live on the App Store. Book a free consultation and we'll scope your first version with a fixed quote.",
        ],
      },
    ],
  },
  {
    slug: "ios-app-development-qatar",
    metaTitle: "iOS App Development in Qatar: Launch Guide",
    title: "iOS app development in Qatar: what it takes to launch on the App Store",
    description:
      "Planning an iPhone app in Qatar? What it costs, the Apple accounts and documents you'll need, App Store review and privacy requirements, Arabic support, and how to plan the launch.",
    date: "2026-12-15",
    category: "Mobile apps",
    minutes: 8,
    relatedService: { label: "Mobile app development in Qatar", href: "/mobile-app-development-company-qatar" },
    image: { src: "/images/svc-webdev.webp", alt: "A developer working on a laptop in a bright office", w: 1200, h: 675 },
    relatedPosts: ["mobile-app-development-cost-qatar", "mobile-app-vs-web-app-qatar", "startup-mvp-development-qatar"],
    sections: [
      {
        ps: [
          "The short answer: launching an iPhone app from Qatar takes a clear first version, an Apple Developer Program membership in your company's name (USD 99 a year; organisations also need a D-U-N-S number), an app that meets Apple's review and privacy rules, and a launch plan. At Odysense, mobile apps start at QAR 15,000–20,000 for a first version, and we handle the build, testing and App Store submission with you.",
          "Many Qatar businesses want an iPhone app because their customers carry iPhones. Here's what the path from idea to App Store looks like, and where projects usually lose time.",
        ],
      },
      {
        h: "Start with the first version",
        ps: [
          "Decide the few things the app must do well at launch: booking, ordering, tracking, loyalty, or a service your customers use every week. Everything else goes on a list for later versions. A focused first version reaches the App Store sooner, costs less and tells you what users actually want. If customers would only use it occasionally, compare it with a web app first; our guide to mobile app or web app covers that choice.",
        ],
      },
      {
        h: "The Apple account: set it up early",
        list: [
          "Enrol in the Apple Developer Program as an organisation, in your company's name, so the app is published under your brand.",
          "Organisations need a D-U-N-S number, a free business identifier that Apple uses to verify the company. Getting one can take time, so start early.",
          "Add your developer as a team member rather than publishing under their personal account.",
          "Plan for the annual USD 99 membership in your running costs.",
        ],
      },
      {
        h: "What Apple checks before approving",
        list: [
          "The app must work reliably, with no placeholder content or broken links.",
          "Privacy details: you declare what data the app collects in its App Store privacy section, and the app needs a privacy policy.",
          "If users can create an account in the app, they must also be able to delete it from inside the app.",
          "Login, payments and permissions (camera, location, notifications) must follow Apple's guidelines.",
        ],
      },
      {
        ps: [
          "We test with real users through TestFlight, Apple's beta testing service, before submitting, which catches most problems before Apple's reviewers see them.",
        ],
      },
      {
        h: "Arabic and English from day one",
        ps: [
          "iOS supports right-to-left layouts well when the app is designed for them from the start: mirrored navigation, Arabic typography, and numbers and English names that stay left to right inside Arabic text. Prepare your App Store listing in both languages too, with screenshots for each.",
        ],
      },
      {
        h: "Costs beyond the build",
        list: [
          "The Apple Developer Program membership.",
          "Hosting and the backend: the servers, database and admin panel the app talks to.",
          "Updates for each new iOS version and for new devices.",
          "Support and small improvements after launch.",
          "An Android version, if your customers use both; building on a shared backend keeps the second app cheaper.",
        ],
      },
      {
        h: "A launch that gets downloads",
        ps: [
          "Publishing the app is the start, not the finish. Tell existing customers in store, on WhatsApp and on social media, put a QR code to the App Store where people already meet your brand, and ask early users for ratings. A short, clear App Store description and good screenshots matter as much as the app itself for first impressions.",
        ],
      },
      {
        h: "Build your iPhone app with us",
        ps: [
          "Odysense builds iOS and Android apps for businesses in Qatar and the GCC. QSeat, a restaurant booking platform we built with its iOS app, venue portal and admin, is live on the App Store. Book a free consultation and we'll plan your first version with a fixed quote.",
        ],
      },
    ],
  },
  {
    slug: "payment-gateway-approval-qatar",
    metaTitle: "Payment Gateway Approval in Qatar: Checklist",
    title: "Getting a payment gateway approved in Qatar: documents, website checks and timing",
    description:
      "What payment gateways in Qatar typically ask for before they approve an online store: trade licence and documents, website pages and policies, and the steps from application to live payments.",
    date: "2026-12-15",
    category: "E-commerce",
    minutes: 7,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/card-branding.webp", alt: "Stacked documents and a pen on a beige desk", w: 675, h: 900 },
    relatedPosts: ["payment-gateways-qatar-ksa-compared", "qatar-ecommerce-licence-qar-500-194-activities", "cash-on-delivery-online-store-qatar"],
    sections: [
      {
        ps: [
          "The short answer: before a payment gateway in Qatar switches on live card payments, it typically reviews your business documents (commercial registration or trade licence, owners' IDs and a business bank account) and your website, which needs clear prices, contact details and terms, privacy, refund and delivery policies. Start the application while the store is being built, because approval paperwork is the most common launch delay we see.",
          "Each gateway sets its own requirements and they change, so treat this as a checklist to prepare, and confirm the exact list with the gateway you choose. Odysense builds and integrates the store; we're not a bank or a law firm.",
        ],
      },
      {
        h: "Documents gateways usually ask for",
        list: [
          "A valid commercial registration (CR) or trade licence covering the activity you'll sell online. If you sell under Qatar's e-commerce licence, have it ready.",
          "IDs of the owners and authorised signatories (QID or passport).",
          "A business bank account in the company's name, often with a bank letter or IBAN certificate, for settlements.",
          "A description of what you sell, expected monthly volume and average order value.",
          "For some business types, extra licences or approvals related to the products.",
        ],
      },
      {
        h: "What they check on your website",
        list: [
          "The website is live on your own domain, with SSL (https).",
          "Products or services are clearly described, with prices in QAR.",
          "Contact details: business name, address, phone and email.",
          "Terms and conditions, a privacy policy, and refund, return and cancellation policies.",
          "Delivery or fulfilment information: areas, timing and costs.",
          "The business name on the website matches the name on your documents.",
        ],
      },
      {
        h: "From application to live payments",
        list: [
          "Choose the gateway based on the payment methods your customers use, settlement timing, fees and how well it integrates with your platform.",
          "Apply and submit the documents; the gateway reviews the business and the website.",
          "Integrate in test mode while the review runs, and test successful, failed and refunded payments.",
          "Receive live credentials once approved, switch the store to live mode, and place a real low-value order.",
          "Check that the order, the payment status and the settlement all match.",
        ],
      },
      {
        h: "Avoiding delays",
        list: [
          "Start the application as soon as the business documents and the bank account are ready.",
          "Publish the policy pages early, even while the shop is still being built.",
          "Make sure the business name, activity and website domain are consistent everywhere.",
          "Answer the gateway's follow-up questions quickly; most delays are waiting for a reply.",
        ],
      },
      {
        h: "Gateways we've integrated in Qatar",
        ps: [
          "On live stores in Qatar we've integrated MyFatoorah, Tap Payments, PayTabs, Amazon Payment Services, SADAD and QNB, and we can integrate others on request. Many stores also offer cash on delivery alongside online payment; our guide to cash on delivery covers how to do that without losing money.",
        ],
      },
      {
        h: "Launch with payments ready",
        ps: [
          "Odysense builds online stores in Qatar with the policy pages, payment integration and testing that gateway approval needs, and we help you through the onboarding questions. Online stores start at QAR 8,000–10,000, including a year of domain and hosting. Book a free consultation to plan yours.",
        ],
      },
    ],
  },
  {
    slug: "magento-migration-qatar",
    metaTitle: "Moving Off Magento: Store Migration in Qatar",
    title: "Moving your Qatar store off Magento: migrating to WooCommerce or Shopify without losing sales",
    description:
      "When it makes sense for a Qatar or GCC store to leave Magento, how to choose between WooCommerce and Shopify, and how to migrate products, customers, orders and SEO safely.",
    date: "2026-12-15",
    category: "E-commerce",
    minutes: 8,
    relatedService: { label: "E-commerce development in Qatar", href: "/ecommerce-development-company-qatar" },
    image: { src: "/images/svc-webdesign.webp", alt: "Two colleagues standing in a bright design studio", w: 904, h: 508 },
    relatedPosts: ["shopify-vs-woocommerce-vs-custom-gcc", "website-redesign-without-losing-seo", "store-portal-woocommerce-management"],
    sections: [
      {
        ps: [
          "The short answer: if your Magento store is costly to host and maintain, still runs on Magento 1 (which reached end of life in June 2020), or needs a developer for every change, moving to WooCommerce or Shopify usually lowers running costs and gives your team control. A safe migration moves products, customers and order history, redirects every old URL to its new equivalent, and reconnects payments and shipping before the switch. Odysense migrates stores from any platform to any platform, either by extracting data from the storefront or with our own backend migration scripts.",
          "Magento is powerful, but many small and mid-sized Gulf stores use a fraction of what it can do and pay for all of it in hosting, updates and developer time. Here's how to decide and how to move.",
        ],
      },
      {
        h: "Signs it's time to move",
        list: [
          "The store still runs on Magento 1, which no longer receives official security updates.",
          "Hosting and maintenance cost more each year, and small changes need a specialist developer.",
          "Updates and extensions are delayed because they might break something.",
          "Pages are slow on mobile and the checkout feels dated.",
          "Your team can't add products, offers or pages without help.",
        ],
      },
      {
        h: "WooCommerce or Shopify?",
        list: [
          "WooCommerce: you own the platform and the data, there's no platform subscription, and it can be customised deeply; it needs good hosting and maintenance. Store Portal, our WooCommerce operations portal, comes free for the first year with our builds.",
          "Shopify: a hosted platform with predictable monthly fees, little technical upkeep and a large app store; plan, app and transaction fees add up, and checkout customisation is more limited.",
          "Either way, check that your payment gateway, couriers and Arabic requirements are supported before you choose.",
        ],
      },
      {
        h: "What gets migrated",
        list: [
          "Products: names, descriptions, prices, variants, stock, images and categories.",
          "Customers: names, emails, phone numbers and addresses. Passwords usually can't be carried across between platforms, so customers set a new one with a reset email.",
          "Orders: order history, so customers and your team can still see past purchases.",
          "Content: pages, blog posts and policies.",
          "SEO: page titles, descriptions and URLs, with redirects for any that change.",
        ],
      },
      {
        h: "Protect your search rankings",
        ps: [
          "List every URL on the old store, especially products and categories that bring traffic, and map each one to its new address. Set up one-to-one permanent 301 redirects, keep titles and descriptions for pages that rank, submit the new sitemap in Google Search Console, and watch for 404 errors in the weeks after launch. Our guide to redesigning a website without losing SEO covers this in detail.",
        ],
      },
      {
        h: "A migration plan that avoids lost sales",
        list: [
          "Build and test the new store alongside the old one, with a copy of the real data.",
          "Reconnect the payment gateway and couriers, and test full orders, refunds and delivery updates.",
          "Freeze changes on the old store briefly, run a final data sync, then switch the domain.",
          "Keep the old store's data accessible for a while in case anything needs checking.",
          "Tell customers about the new store and the password reset in advance.",
        ],
      },
      {
        h: "Plan your migration with us",
        ps: [
          "Odysense builds and migrates WooCommerce, Shopify and custom stores for businesses in Qatar and the GCC. A launch-ready store starts at QAR 8,000–10,000; migrations are quoted after we review your catalogue, data and integrations. Book a free consultation and we'll map out the move.",
        ],
      },
    ],
  },
];

/** Newest first; among posts with the same date, the one added later comes first. */
export function postsNewestFirst() {
  return posts
    .map((p, i) => ({ p, i }))
    .sort((a, b) => b.p.date.localeCompare(a.p.date) || b.i - a.i)
    .map(({ p }) => p);
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
