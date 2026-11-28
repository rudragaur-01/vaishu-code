/*
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE CONTENT LIVES IN THIS ONE FILE.
 *
 *  • Change text, phone numbers, products, prices here.
 *  • Images live in /public/images. Put a new photo there and
 *    change the path below (e.g. "/images/my-photo.jpg").
 *  • Lines marked  SAMPLE  are placeholder values — confirm or
 *    replace them before going live.
 * ─────────────────────────────────────────────────────────────
 */

/* ── Site settings ─────────────────────────────────────────── */

export const settings = {
  // Show "from ₹x / pc" on products. Set to false to hide all prices.
  showPrices: true,
  currency: "₹",
};

/* ── Photo library ─────────────────────────────────────────── */
// Photos live in /public/images/gallery (image-2 … image-15).
// "alt" describes the photo for screen readers and Google.
// Use them below as gallery[11].src etc.
// To add a photo: put it in /public/images/gallery and add a line here.

export const gallery = {
  2: { src: "/images/gallery/image-2.jpg", alt: "Kraft corrugated shipping box with a pink printed brand name and branded tape" },
  3: { src: "/images/gallery/image-3.jpg", alt: "Woman in sunglasses eating a cookie from a red printed paper cookie cup" },
  4: { src: "/images/gallery/image-4.jpg", alt: "Printed product carton with a checkerboard pattern held up against a blue sky" },
  6: { src: "/images/gallery/image-6.jpg", alt: "Bottle of matcha drink with a custom printed green and pink label" },
  8: { src: "/images/gallery/image-8.jpg", alt: "Two printed stand-up pouches of roasted makhana in a wicker picnic basket" },
  9: { src: "/images/gallery/image-9.jpg", alt: "Hands holding colourful printed drink cans with cartoon fruit characters" },
  10: { src: "/images/gallery/image-10.jpg", alt: "Purple printed paper food-delivery bag held up in one hand" },
  11: { src: "/images/gallery/image-11.jpg", alt: "Takeaway coffee cup with a black and kraft printed sleeve on a café counter" },
  12: { src: "/images/gallery/image-12.jpg", alt: "Two friends holding pink and blue printed cookie cups filled with cookies" },
  13: { src: "/images/gallery/image-13.jpg", alt: "Pink printed paper cup overflowing with chocolate chip cookies" },
  14: { src: "/images/gallery/image-14.jpg", alt: "Orange printed tote bag with a cream flower logo carried over the shoulder" },
  15: { src: "/images/gallery/image-15.jpg", alt: "Open pink printed cookie box with a cartoon character, holding six cookies" },
};

/* ── Brand & contact ───────────────────────────────────────── */

export const brand = {
  name: "Vaishu Enterprises",
  logo: "/images/logo.png", // crest with lions (wide)
  logoIcon: "/images/logo-icon.png", // square shield, used as the browser tab icon
  logoGold: "/images/logo-gold.png", // transparent gold crest, for dark backgrounds
  tagline: "Premium Packaging Solutions",
  promise: "Custom • Sustainable • Luxurious",
  description:
    "Custom printed coffee cups, PET glasses, food boxes, cookie jars, sweet boxes and branded packaging for cafés, bakeries and brands across India.",
};

export const contact = {
  phone: "+91 96109 89789",
  whatsapp: "919610989789", // country code + number, digits only
  email: "hello@vaishuenterprises.com", // SAMPLE
  address: ["Your workshop address", "City, State – PIN", "India"], // SAMPLE
  hours: "Mon – Sat, 10am – 7pm", // SAMPLE
  instagram: "https://www.instagram.com/vaishu_packers/",
  instagramHandle: "@vaishu_packers",
  mapLink: "https://maps.google.com/?q=Vaishu+Enterprises", // SAMPLE
};

// Short promises shown in the top bar and hero
export const usps = ["Low MOQ", "Free design support", "Pan-India delivery"];

/* ── Navigation ────────────────────────────────────────────── */

export const nav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Customisation", href: "/services" },
  { label: "Our work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ── Home page ─────────────────────────────────────────────── */

export const home = {
  hero: {
    title: "First impressions matter. Make them unforgettable.",
    text: "Custom printed cups, food boxes, cookie jars and sweet boxes for cafés, bakeries and brands across India.",
    primaryCta: { label: "Shop packaging", href: "/products" },
    // Three photos in the hero collage: one large, two small
    images: [gallery[11], gallery[15], gallery[10]],
    badges: ["MOQ from 1,000 pcs", "Your logo, your colours"], // SAMPLE MOQ
  },

  // SAMPLE — brands seen in our Instagram reels. Confirm you may list them.
  clientsTitle: "Packaging for brands people love",
  clients: [
    "The Black Coffee Café",
    "Maison Commons",
    "Blue Tokai",
    "Haldiram's",
    "Araba Coffee",
    "Theos",
    "Dakshin Bhoj",
    "Whisk Swirl",
    "Harajuku",
    "Bistro 37",
  ],

  categoriesTitle: "Shop by category",
  categoriesText: "Ready-to-customise packaging for every kind of food and retail business.",

  customiseTitle: "Customise everything",
  customiseText:
    "Pick a product, then make it yours. We handle design, printing and finishing in-house.",
  customise: [
    { icon: "print", title: "Your print", text: "Logo, full-colour artwork or a single brand colour." },
    { icon: "size", title: "Any size", text: "Boxes and trays cut to fit your product exactly." },
    { icon: "leaf", title: "Eco materials", text: "Kraft board, food-grade paper and recyclable PET." },
    { icon: "spark", title: "Premium finish", text: "Foil, matte or gloss lamination, windows and embossing." },
    { icon: "shape", title: "Special shapes", text: "Boat trays, U-shape glasses, dome lids and cup carriers." },
    { icon: "pen", title: "Free design help", text: "No designer? Our team creates the artwork for you." },
  ],

  bestsellersTitle: "Bestsellers",
  bestsellersText: "Our most-ordered packaging this season.",

  stats: [
    { value: "500+", label: "brands served" }, // SAMPLE
    { value: "50L+", label: "pieces delivered" }, // SAMPLE
    { value: "3.5K+", label: "Instagram followers" },
    { value: "24 hrs", label: "quote turnaround" }, // SAMPLE
  ],

  industriesTitle: "Who we pack for",
  industries: [
    { icon: "cup", name: "Cafés & coffee bars", image: gallery[11].src },
    { icon: "cake", name: "Bakeries & cookie brands", image: gallery[3].src },
    { icon: "bowl", name: "Restaurants & cloud kitchens", image: gallery[10].src },
    { icon: "gift", name: "Sweet shops & gifting", image: gallery[15].src },
    { icon: "box", name: "FMCG & snack brands", image: gallery[8].src },
    { icon: "bag", name: "Retail & D2C brands", image: gallery[14].src },
  ],

  processTitle: "How ordering works",
  processText: "From your first message to boxes at your door — usually in under three weeks.",
  process: [
    { icon: "list", title: "Choose a product", text: "Browse the shop or send us a photo of what you need.", image: gallery[13].src },
    { icon: "pen", title: "Share your design", text: "Send your logo, or let our team design it for free.", image: "/images/work/printing.jpg" },
    { icon: "check", title: "Approve the sample", text: "See a digital proof or physical sample before we print.", image: "/images/work/box-making.jpg" },
    { icon: "truck", title: "Delivered to you", text: "Printed, packed and shipped anywhere in India.", image: gallery[2].src },
  ],

  // Image shown beside the "Customise everything" cards
  customiseImage: gallery[4],
  customiseBadge: "100% made to your brand",

  designPromo: {
    title: "No design? We've got you.",
    text: "Most of our clients start with just a logo — or nothing at all. Our in-house designers turn your idea into print-ready packaging that looks like one brand across every cup, box and jar.",
    images: ["/images/work/printing.jpg", "/images/work/chocolate-wrapper.jpg", "/images/work/cookie-box-pink.jpg"],
    badge: "Free design on bulk orders",
    // What clients get from the design team
    points: [
      { icon: "pen", title: "Logo & label design", text: "A fresh logo or a cleaned-up version of yours." },
      { icon: "print", title: "Packaging artwork", text: "Print-ready files for cups, boxes, jars and bags." },
      { icon: "box", title: "3D mockups", text: "See your packaging before a single piece is printed." },
      { icon: "spark", title: "One brand look", text: "Colours and patterns that match across every item." },
    ],
    cta: { label: "Explore design & branding", href: "/services" },
    whatsappText: "Hi, I'd like help designing my packaging. Here is my logo:",
  },

  instagramTitle: "Fresh from our workshop",
  instagramText: "New packaging every week on Instagram — tap any post to watch the reel.",
  instagramPosts: [
    { src: "/images/work/cafe-tray.jpg", caption: "Garlic bread box · Maison Commons" },
    { src: "/images/work/cookie-box-orange.jpg", caption: "Cookie Heaven box · Haldiram's" },
    { src: "/images/work/u-glass.jpg", caption: "U-shape glass · Maison Commons" },
    { src: "/images/work/chocolate-wrapper.jpg", caption: "Chocolate wrapper · Blue Tokai" },
    { src: "/images/work/dosa-box.jpg", caption: "Dosa box with insert" },
    { src: "/images/work/cookie-box-pink.jpg", caption: "Oatmeal cookie box" },
    { src: "/images/work/meal-box.jpg", caption: "Rajma chawal meal box" },
    { src: "/images/work/cup-holder.jpg", caption: "Cup carrier · Araba Coffee" },
  ],

  testimonialsTitle: "Loved by our clients",
  testimonialsText: "Cafés, bakeries and brands that trust us with their first impression.",
  // SAMPLE — replace with real client quotes
  testimonials: [
    {
      quote: "Our cups and boat trays look exactly like our brand. Customers post them on Instagram every day.",
      name: "Café owner",
      role: "Specialty coffee café",
    },
    {
      quote: "They designed our cookie jar labels from scratch and delivered in under two weeks.",
      name: "Founder",
      role: "Homegrown cookie brand",
    },
    {
      quote: "Low minimums meant we could start small. Now we order every month.",
      name: "Partner",
      role: "Cloud kitchen",
    },
    {
      quote: "The dosa boxes with cup inserts solved our delivery spills completely. Great finish too.",
      name: "Manager",
      role: "South Indian restaurant",
    },
    {
      quote: "Quick replies on WhatsApp, clear pricing and the sample matched the final print.",
      name: "Owner",
      role: "Dessert & shakes bar",
    },
    {
      quote: "Our Diwali sweet boxes got more compliments than the sweets. Already booked for next year.",
      name: "Founder",
      role: "Mithai brand",
    },
  ],

  cta: {
    title: "Get a free quote in 24 hours",
    text: "Tell us what you need packed and how many. We'll reply with options, samples and pricing.",
    buttonLabel: "Request a quote",
    buttonHref: "/contact",
  },
};

/* ── Product categories ────────────────────────────────────── */

export const categories = [
  {
    slug: "cafe",
    name: "Cups & glasses",
    summary: "Coffee cups, PET glasses, dome cups and cup carriers.",
    image: gallery[11].src,
  },
  {
    slug: "food",
    name: "Food boxes & bags",
    summary: "Boat trays, snack and meal boxes, pizza boxes and delivery bags.",
    image: gallery[10].src,
  },
  {
    slug: "bakery",
    name: "Bakery & sweets",
    summary: "Cookie boxes and cups, PET jars, sweet boxes and wrappers.",
    image: gallery[12].src,
  },
  {
    slug: "cartons",
    name: "Cartons, pouches & labels",
    summary: "Printed cartons, stand-up pouches and labels for FMCG and D2C brands.",
    image: gallery[8].src,
  },
  {
    slug: "gifting",
    name: "Gift boxes & bags",
    summary: "Rigid gift boxes, shipping boxes, tote and paper bags.",
    image: gallery[14].src,
  },
];

/* ── Products ──────────────────────────────────────────────── */
// "category" must match a category slug above.
// "slug" becomes the page address: /products/<slug>
// "price" is the starting price per piece in rupees (SAMPLE values).
// "moq" is the minimum order quantity in pieces.
// "badge" is optional: "Bestseller", "New", etc.

export const products = [
  {
    slug: "custom-coffee-cups",
    name: "Custom printed coffee cups",
    category: "cafe",
    badge: "Bestseller",
    summary: "Single and double-wall paper cups printed with your café branding.",
    description:
      "Food-grade paper cups for hot drinks, printed edge-to-edge with your logo and colours. Matching lids available in black and white.",
    image: gallery[11].src,
    gallery: ["/images/work/coffee-cup-black.jpg", "/images/coffee-cup.jpg"],
    price: 4.5, // SAMPLE
    moq: 2000,
    specs: {
      Material: "Food-grade paperboard",
      Sizes: "150ml, 250ml, 350ml, 450ml",
      Wall: "Single or double wall",
      Printing: "Full colour, up to 6 colours",
      Lids: "Black or white sipper lids",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Ripple wall", "Matching sleeves", "Plastic-free aqueous coating"],
  },
  {
    slug: "printed-pet-glass",
    name: "Printed PET glasses",
    category: "cafe",
    badge: "Popular",
    summary: "Crystal-clear cold coffee and shake glasses with your logo.",
    description:
      "Clear PET glasses for cold coffee, shakes and mocktails, printed with your brand. Pair with flat or dome lids.",
    image: "/images/work/printed-glass.jpg",
    gallery: ["/images/work/u-glass.jpg", "/images/work/dome-cup.jpg"],
    price: 6, // SAMPLE
    moq: 2000,
    specs: {
      Material: "Food-grade PET",
      Sizes: "300ml, 400ml, 500ml",
      Printing: "1–4 colour logo print",
      Lids: "Flat, dome or sipper",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Dome lid with hole", "Frosted finish", "Straw slot lids"],
  },
  {
    slug: "u-shape-glass",
    name: "U-shape glass",
    category: "cafe",
    badge: "New",
    summary: "A rounded U-shape glass that makes cold drinks look premium.",
    description:
      "A wide, rounded PET glass popular for iced lattes and bubble tea. Your logo printed on the front makes every drink photo-ready.",
    image: "/images/work/u-glass.jpg",
    gallery: ["/images/work/printed-glass.jpg", "/images/work/dome-cup.jpg"],
    price: 7, // SAMPLE
    moq: 2000,
    specs: {
      Material: "Food-grade PET",
      Sizes: "360ml, 500ml",
      Printing: "1–2 colour logo",
      Lids: "Flat or dome",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Dome lid", "Custom straw", "Matching carry bag"],
  },
  {
    slug: "cup-carrier",
    name: "Kraft cup carrier",
    category: "cafe",
    summary: "Single-cup kraft carrier with a handle, printed with your logo.",
    description:
      "A sturdy kraft carrier that holds a cup securely for takeaway. Folds flat for storage and pops open in seconds.",
    image: "/images/work/cup-holder.jpg",
    gallery: ["/images/work/coffee-cup-black.jpg", "/images/paper-bag.jpg"],
    price: 9, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Kraft board",
      Holds: "1, 2 or 4 cups",
      Printing: "1–2 colour",
      "Lead time": "10–12 working days", // SAMPLE
    },
    options: ["2-cup and 4-cup versions", "White board option"],
  },
  {
    slug: "dome-lid-cups",
    name: "Dome lid dessert cups",
    category: "cafe",
    summary: "Clear cups with dome lids for desserts, cookies and shakes.",
    description:
      "Clear PET cups with a high dome lid — perfect for cookie cups, chocolate desserts and loaded shakes. Add a printed sleeve or sticker for branding.",
    image: "/images/work/dome-cup.jpg",
    gallery: ["/images/work/printed-glass.jpg", "/images/work/u-glass.jpg"],
    price: 6.5, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade PET",
      Sizes: "250ml, 350ml, 500ml",
      Branding: "Printed cup or sticker",
      "Lead time": "10–12 working days", // SAMPLE
    },
    options: ["Printed sticker seal", "Spoon slot lid"],
  },
  {
    slug: "branded-bowls",
    name: "Printed paper cups & tubs",
    category: "bakery",
    badge: "New",
    summary: "Paper cups and tubs for cookies, ice cream and desserts, printed with your brand.",
    description:
      "Food-grade paper cups and tubs that turn cookies, ice cream and desserts into a shareable, photo-ready treat. Printed all over with your brand.",
    image: gallery[13].src,
    gallery: [gallery[12].src, "/images/work/glass-bowl.jpg"],
    price: 8, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade paperboard",
      Sizes: "100ml to 750ml",
      Printing: "1–4 colour",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Paper or PET lids", "Matching glasses"],
  },
  {
    slug: "boat-tray",
    name: "Customised boat tray",
    category: "food",
    badge: "Popular",
    summary: "Open serving trays for fries, chaat, momos and street food.",
    description:
      "Grease-resistant boat trays printed with your brand on the sides. Great for dine-in and quick takeaway.",
    image: "/images/work/boat-tray.jpg",
    gallery: ["/images/work/cafe-tray.jpg", "/images/work/snack-box.jpg"],
    price: 5, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade board, grease-resistant",
      Sizes: "Small, medium, large",
      Printing: "Full colour",
      "Lead time": "10–12 working days", // SAMPLE
    },
    options: ["Kraft or white board", "Inside print"],
  },
  {
    slug: "snack-box",
    name: "Printed snack box",
    category: "food",
    summary: "Full-colour snack and sandwich boxes that stand out on delivery.",
    description:
      "Tuck-lock snack boxes printed edge-to-edge. Used for sandwiches, wraps, garlic bread and combos.",
    image: "/images/work/snack-box.jpg",
    gallery: ["/images/work/cafe-tray.jpg", "/images/work/boat-tray.jpg"],
    price: 12, // SAMPLE
    moq: 1000,
    specs: {
      Material: "300–350 GSM food-grade board",
      Sizes: "Made to your item",
      Printing: "Full colour, matte or gloss",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Window cut-out", "Grease-proof lining"],
  },
  {
    slug: "garlic-bread-box",
    name: "Garlic bread & sandwich box",
    category: "food",
    summary: "Long food boxes for garlic bread, subs and wraps.",
    description:
      "A long tray-and-sleeve box that keeps bread warm and looks great when opened. Printed on the outside and the sleeve.",
    image: "/images/work/cafe-tray.jpg",
    gallery: ["/images/work/boat-tray.jpg", "/images/bread-box.jpg"],
    price: 10, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade board",
      Sizes: "Made to order",
      Printing: "Full colour",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Sleeve or tuck lid", "Vent holes"],
  },
  {
    slug: "meal-box",
    name: "Printed meal box",
    category: "food",
    summary: "Rice, biryani and thali boxes printed with your menu artwork.",
    description:
      "Sturdy meal boxes for rice bowls, biryani and combos. Bright food photography printed on the box sells the meal before it's opened.",
    image: "/images/work/meal-box.jpg",
    gallery: ["/images/work/ready-meal-box.jpg", "/images/takeout-containers.jpg"],
    price: 14, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade board",
      Sizes: "Single, combo, family",
      Printing: "Full colour",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Leak-resistant lining", "Handle option"],
  },
  {
    slug: "dosa-box",
    name: "Dosa box",
    category: "food",
    summary: "Long boxes with inserts that hold dosa, chutney and sambar cups.",
    description:
      "A long box with a die-cut insert that holds chutney and sambar cups upright during delivery.",
    image: "/images/work/dosa-box.jpg",
    gallery: ["/images/work/meal-box.jpg", "/images/work/snack-box.jpg"],
    price: 11, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade board",
      Insert: "Die-cut holder for 2–3 cups",
      Printing: "Full colour",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Custom cup sizes", "Inside print"],
  },
  {
    slug: "pizza-box",
    name: "Custom pizza box",
    category: "food",
    summary: "Corrugated pizza boxes printed with your brand.",
    description:
      "Strong corrugated pizza boxes that keep pizza hot and crisp. Printed in 1–2 colours or full colour.",
    image: "/images/bread-box.jpg",
    gallery: ["/images/kraft-box.jpg", "/images/takeout-containers.jpg"],
    price: 15, // SAMPLE
    moq: 1000,
    specs: {
      Material: "E-flute corrugated board",
      Sizes: '7", 9", 10", 12"',
      Printing: "1–2 colour or full colour",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Kraft or white", "Vent holes"],
  },
  {
    slug: "cookie-box",
    name: "Premium cookie box",
    category: "bakery",
    badge: "Bestseller",
    summary: "Printed boxes for cookies, biscuits and bakery gifting.",
    description:
      "Tall, printed cookie boxes with illustrated artwork. Ideal for retail shelves and gifting.",
    image: gallery[15].src,
    gallery: ["/images/work/cookie-box-pink.jpg", "/images/work/cookie-box-orange.jpg"],
    price: 18, // SAMPLE
    moq: 1000,
    specs: {
      Material: "350 GSM SBS board",
      Sizes: "Made to order",
      Printing: "Full colour + foil",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Window", "Foil logo", "Hanging tab"],
  },
  {
    slug: "pet-jars",
    name: "PET jars with labels",
    category: "bakery",
    summary: "Clear jars for cookies, chips and dry snacks with printed labels.",
    description:
      "Food-grade PET jars with screw lids and your printed label. Show off your product and keep it fresh.",
    image: "/images/work/cookie-jar.jpg",
    gallery: ["/images/work/cookie-box-pink.jpg", "/images/work/cookie-box-orange.jpg"],
    price: 22, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade PET",
      Sizes: "250g, 500g, 1kg",
      Lids: "Coloured screw caps",
      Labels: "Printed paper or vinyl labels",
      "Lead time": "10–12 working days", // SAMPLE
    },
    options: ["Coloured lids", "Tamper seal", "Lid stickers"],
  },
  {
    slug: "premium-sweet-box",
    name: "Premium sweet box",
    category: "bakery",
    summary: "Festive mithai and dry-fruit boxes with foil detailing.",
    description:
      "Rigid and folding sweet boxes with traditional patterns, foil stamping and ribbon. Made for festivals and weddings.",
    image: "/images/floral-boxes.jpg",
    gallery: ["/images/rigid-black-gold.jpg", "/images/gift-pink-ribbon.jpg"],
    price: 25, // SAMPLE
    moq: 500,
    specs: {
      Material: "Rigid or folding board",
      Sizes: "250g, 500g, 1kg",
      Printing: "Full colour + gold foil",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Butter paper inserts", "Ribbon", "Window"],
  },
  {
    slug: "chocolate-wrapper",
    name: "Custom chocolate wrapper",
    category: "bakery",
    summary: "Printed wrappers and sleeves for chocolate bars.",
    description:
      "Patterned paper wrappers and sleeves for chocolate bars, with foil inner wraps available.",
    image: "/images/work/chocolate-wrapper.jpg",
    gallery: ["/images/work/cookie-box-pink.jpg", "/images/floral-boxes.jpg"],
    price: 3, // SAMPLE
    moq: 2000,
    specs: {
      Material: "Art paper or kraft",
      Sizes: "Made to bar size",
      Printing: "Full colour",
      "Lead time": "8–10 working days", // SAMPLE
    },
    options: ["Foil inner wrap", "Sleeve style"],
  },
  {
    slug: "product-cartons",
    name: "Printed product cartons",
    category: "cartons",
    summary: "Shelf-ready cartons for ready-to-eat meals, snacks and FMCG.",
    description:
      "Full-colour folding cartons with food photography, nutrition panels and barcodes laid out correctly.",
    image: "/images/work/ready-meal-box.jpg",
    gallery: ["/images/work/cookie-box-orange.jpg", "/images/colour-boxes.jpg"],
    price: 9, // SAMPLE
    moq: 2000,
    specs: {
      Material: "300–400 GSM SBS board",
      Sizes: "Made to order",
      Printing: "Offset CMYK + Pantone",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["FSSAI panel layout help", "Spot UV", "Window"],
  },
  {
    slug: "custom-printed-boxes",
    name: "Custom printed boxes",
    category: "cartons",
    badge: "New",
    summary: "Any box, any size — designed and made for your product.",
    description:
      "Tell us what you're packing and we'll design the dieline, print your artwork and make the box. Used for cookies, spices, cosmetics, gifts and more.",
    image: gallery[4].src,
    gallery: [gallery[2].src, "/images/work/box-making.jpg"],
    price: 12, // SAMPLE
    moq: 1000,
    specs: {
      Material: "SBS, kraft or rigid board",
      Sizes: "Made to your product",
      Printing: "Full colour + Pantone",
      Finishes: "Foil, lamination, window, emboss",
      "Lead time": "12–15 working days", // SAMPLE
    },
    options: ["Free dieline design", "Inserts & partitions", "Sample before production"],
  },
  {
    slug: "printed-pouches",
    name: "Printed stand-up pouches",
    category: "cartons",
    badge: "Bestseller",
    summary: "Zip-lock pouches for snacks, makhana, seeds, tea and spices.",
    description:
      "Stand-up pouches with a zip lock and tear notch, printed edge-to-edge in bright colours. Food-safe layers keep snacks crisp and fresh on the shelf.",
    image: gallery[8].src,
    gallery: [gallery[4].src, gallery[6].src],
    price: 7, // SAMPLE
    moq: 2000,
    specs: {
      Material: "Food-grade laminated film or kraft",
      Sizes: "50g to 1kg",
      Printing: "Full colour, matte or gloss",
      Closure: "Zip lock, tear notch, hang hole",
      "Lead time": "15–18 working days", // SAMPLE
    },
    options: ["Clear window", "Kraft paper finish", "Matte + spot gloss"],
  },
  {
    slug: "custom-labels",
    name: "Custom labels & stickers",
    category: "cartons",
    badge: "New",
    summary: "Printed labels for bottles, jars, cans and boxes.",
    description:
      "Waterproof and paper labels for bottles, PET jars, cans and boxes. Supplied on rolls for fast hand or machine labelling.",
    image: gallery[6].src,
    gallery: [gallery[9].src, "/images/work/cookie-jar.jpg"],
    price: 1.5, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Paper, vinyl or transparent BOPP",
      Sizes: "Any shape, die-cut",
      Printing: "Full colour",
      Finishes: "Matte, gloss, foil",
      "Lead time": "7–10 working days", // SAMPLE
    },
    options: ["Waterproof vinyl", "Gold foil", "Supplied on rolls"],
  },
  {
    slug: "food-delivery-bags",
    name: "Printed food delivery bags",
    category: "food",
    badge: "Bestseller",
    summary: "Sturdy paper bags for takeaway and delivery orders.",
    description:
      "Flat-bottom paper bags printed all over with your pattern and logo. Strong enough for meal boxes and drinks, and they turn every delivery into an advert.",
    image: gallery[10].src,
    gallery: [gallery[14].src, "/images/paper-bag.jpg"],
    price: 10, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Food-grade kraft or white paper",
      Sizes: "Small, medium, large",
      Printing: "1–4 colour or full print",
      Handles: "No handle, flat or twisted",
      "Lead time": "10–15 working days", // SAMPLE
    },
    options: ["Grease-resistant", "Sticker seal", "Window"],
  },
  {
    slug: "shipping-boxes",
    name: "Printed shipping boxes",
    category: "gifting",
    summary: "Corrugated boxes with your brand for e-commerce and gifting.",
    description:
      "Strong corrugated shipping boxes printed with your logo and pattern, plus branded tape to match. Built to survive courier handling.",
    image: gallery[2].src,
    gallery: [gallery[4].src, "/images/kraft-box.jpg"],
    price: 22, // SAMPLE
    moq: 500,
    specs: {
      Material: "3-ply or 5-ply corrugated board",
      Sizes: "Made to order",
      Printing: "1–2 colour flexo or full colour",
      "Lead time": "10–15 working days", // SAMPLE
    },
    options: ["Branded tape", "Inside print", "Tear strip"],
  },
  {
    slug: "rigid-gift-box",
    name: "Rigid gift box",
    category: "gifting",
    summary: "Magnetic and lid-and-base gift boxes for premium products.",
    description:
      "Rigid boxes wrapped in printed or textured paper with gold foil. For corporate gifts, hampers and luxury products.",
    image: "/images/rigid-black-gold.jpg",
    gallery: ["/images/rigid-blue-gold.jpg", "/images/gift-box-bow.jpg"],
    price: 85, // SAMPLE
    moq: 200,
    specs: {
      Material: "2mm greyboard with paper wrap",
      Sizes: "Made to order",
      Finish: "Foil, emboss, soft-touch",
      "Lead time": "15–18 working days", // SAMPLE
    },
    options: ["Magnetic flap", "Foam insert", "Ribbon pull"],
  },
  {
    slug: "paper-bags",
    name: "Printed paper & tote bags",
    category: "gifting",
    summary: "Kraft, art-paper and cotton tote bags with your logo.",
    description:
      "Strong carry bags with twisted or rope handles. Kraft for cafés and bakeries, laminated for boutiques.",
    image: gallery[14].src,
    gallery: ["/images/shopping-bags.jpg", "/images/paper-bag.jpg"],
    price: 12, // SAMPLE
    moq: 1000,
    specs: {
      Material: "Kraft, art paper or cotton canvas",
      Sizes: "Small to extra-large",
      Printing: "1–4 colour",
      "Lead time": "10–15 working days", // SAMPLE
    },
    options: ["Rope handles", "Lamination", "Food-safe kraft"],
  },
];

/* ── Services / customisation page ─────────────────────────── */

export const services = {
  title: "Customisation & services",
  text: "From a single logo print to a full packaging identity — design, printing and box-making all happen under one roof.",
  list: [
    {
      title: "Branding & packaging design",
      text: "Our designers create logos, labels and packaging artwork that work across every cup, box and bag.",
      points: ["Logo & label design", "Packaging artwork", "Free design with bulk orders"],
      image: "/images/work/printing.jpg",
    },
    {
      title: "Custom box making",
      text: "Boxes, trays and cartons cut and folded to fit your product exactly.",
      points: ["Made-to-size dielines", "Inserts and partitions", "Sampling before production"],
      image: "/images/work/box-making.jpg",
    },
    {
      title: "Printing on cups, glasses & bowls",
      text: "Logo and full-colour printing on paper cups, PET glasses and bowls.",
      points: ["Paper cups — MOQ 2,000", "PET glasses — MOQ 2,000", "Bowls & glasses — MOQ 1,000"],
      image: "/images/work/coffee-cup-black.jpg",
    },
    {
      title: "Imported & bulk packaging supply",
      text: "Quality raw material and ready packaging stocked for repeat orders and fast dispatch.",
      points: ["Imported paper rolls", "Stock-holding for regular clients", "Pan-India delivery"],
      image: "/images/work/factory-rolls.jpg",
    },
  ],
  finishesTitle: "Finishes & add-ons",
  finishes: [
    { name: "Gold & silver foil", text: "Metallic logos that catch the light." },
    { name: "Matte & gloss lamination", text: "Protects print and adds a premium feel." },
    { name: "Embossing", text: "Raised logos you can feel." },
    { name: "Window patching", text: "Show the product inside." },
    { name: "Grease-proof lining", text: "For oily and hot food." },
    { name: "Custom inserts", text: "Hold jars, cups and sweets in place." },
  ],
};

/* ── Our work (portfolio) ──────────────────────────────────── */
// Real projects from our Instagram. Replace with high-resolution photos.

export const work = [
  { title: "Snack box", client: "The Black Coffee Café", image: "/images/work/snack-box.jpg", tags: ["Food box", "Full colour"] },
  { title: "Cafe tray box", client: "Maison Commons", image: "/images/work/cafe-tray.jpg", tags: ["Food box"] },
  { title: "Coffee cups", client: "The Black Coffee Café", image: "/images/work/coffee-cup-black.jpg", tags: ["Cups"] },
  { title: "Cup carrier", client: "Araba Coffee", image: "/images/work/cup-holder.jpg", tags: ["Kraft"] },
  { title: "Cookie jars", client: "Theos", image: "/images/work/cookie-jar.jpg", tags: ["PET jar", "Labels"] },
  { title: "Boat tray", client: "Maison Commons", image: "/images/work/boat-tray.jpg", tags: ["Tray"] },
  { title: "Chocolate wrapper", client: "Blue Tokai", image: "/images/work/chocolate-wrapper.jpg", tags: ["Wrapper"] },
  { title: "U-shape glass", client: "Maison Commons", image: "/images/work/u-glass.jpg", tags: ["PET glass"] },
  { title: "Cookie box", client: "Haldiram's", image: "/images/work/cookie-box-orange.jpg", tags: ["Carton"] },
  { title: "Oatmeal cookie box", client: "Bakery brand", image: "/images/work/cookie-box-pink.jpg", tags: ["Carton", "Illustration"] },
  { title: "Dosa box", client: "Dakshin Bhoj", image: "/images/work/dosa-box.jpg", tags: ["Food box", "Insert"] },
  { title: "Ready meal cartons", client: "Haldiram's", image: "/images/work/ready-meal-box.jpg", tags: ["Carton"] },
  { title: "Meal box", client: "Café brand", image: "/images/work/meal-box.jpg", tags: ["Food box"] },
  { title: "Branded bowls", client: "Harajuku", image: "/images/work/glass-bowl.jpg", tags: ["Bowls"] },
];

/* ── About page ────────────────────────────────────────────── */

export const about = {
  title: "Packaging that makes your brand unforgettable",
  intro:
    "Vaishu Enterprises designs and manufactures custom packaging for cafés, bakeries, restaurants and FMCG brands. From printed coffee cups to cookie jars and meal boxes, we help businesses make a great first impression.", // SAMPLE
  image: "/images/work/box-making.jpg",
  story: [
    "First impressions matter. The cup in your customer's hand and the box on their table say something about your brand before they taste a thing.", // SAMPLE
    "We started by making boxes for local food businesses and today pack for cafés, cookie brands and well-known FMCG names. Our team handles design, printing and box-making in-house, so every order is checked by the people who made it.", // SAMPLE
    "We keep minimum orders low so new brands can start small, and we suggest eco-friendly materials wherever they work.", // SAMPLE
  ],
  values: [
    { title: "Custom", text: "Every product is printed and sized for your brand." },
    { title: "Sustainable", text: "Kraft, food-grade paper and recyclable PET." },
    { title: "Luxurious", text: "Foil, lamination and finishes that feel premium." },
  ],
  gallery: ["/images/work/factory-rolls.jpg", "/images/work/printing.jpg", "/images/work/box-making.jpg"],
};

/* ── Contact page ──────────────────────────────────────────── */

export const contactPage = {
  title: "Get a free quote",
  text: "Tell us what you need and we'll reply within 24 hours with options, samples and pricing.",
  formNote: "Sending opens WhatsApp with your details filled in.",
  quantities: ["1,000 – 2,000", "2,000 – 5,000", "5,000 – 10,000", "10,000+", "Not sure yet"],
  faqsTitle: "Common questions",
  // SAMPLE — adjust to your real policies
  faqs: [
    { q: "What is your minimum order?", a: "Most products start at 1,000 pieces. Printed cups and PET glasses start at 2,000. Each product page shows its minimum." },
    { q: "Can you design the packaging for us?", a: "Yes. Our design team creates artwork for free on bulk orders. Send your logo and we'll do the rest." },
    { q: "Do you deliver across India?", a: "Yes, we ship pan-India. Delivery cost depends on order size and location." },
    { q: "Can I see a sample first?", a: "We share a digital proof for every order and physical samples for most products." },
    { q: "Can I pay online?", a: "Online payment is coming soon. For now we confirm orders on WhatsApp or phone." },
  ],
};

/* ── Enquiry list (cart) page ──────────────────────────────── */

export const enquiryPage = {
  title: "Your enquiry list",
  text: "Add the products you need, set quantities, and send the list to us on WhatsApp for a final quote.",
  empty: "Your list is empty. Browse the shop and add products to get a combined quote.",
  note: "Prices shown are starting prices. Final price depends on size, print and quantity. Online payment coming soon.",
};

/* ── Footer ────────────────────────────────────────────────── */

export const footer = {
  text: "Premium packaging solutions — custom, sustainable and luxurious. First impressions matter. Make them unforgettable.",
  copyright: `© ${new Date().getFullYear()} Vaishu Enterprises. All rights reserved.`,
};

/* ── Helpers (no need to edit) ─────────────────────────────── */

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const productsIn = (slug) => products.filter((p) => p.category === slug);
export const bestsellers = () => products.filter((p) => p.badge === "Bestseller");
export const formatPrice = (n) =>
  `${settings.currency}${Number.isInteger(n) ? n : n.toFixed(2)}`;
export const formatQty = (n) => n.toLocaleString("en-IN");
export const telLink = () => `tel:${contact.phone.replace(/\s/g, "")}`;
export const whatsappLink = (message = "") =>
  `https://wa.me/${contact.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
