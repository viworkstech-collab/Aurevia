export const categories = [
  { name: "Electronics", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80" },
  { name: "Fashion", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80" },
  { name: "Home & Living", image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80" },
  { name: "Beauty & Wellness", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80" },
  { name: "Books", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80" },
];

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=82`;

export const products = [
  ["aurora-noise-canceling-headphones", "Aurora Noise-Canceling Headphones", "Electronics", 249, 15, 4.8, 642, 22, "Immersive wireless audio with adaptive silence, soft memory foam, and 42-hour battery life.", ["Bluetooth 5.3", "Active noise cancellation", "USB-C fast charge"], [img("photo-1505740420928-5e560c06d30e")]],
  ["luma-smart-watch", "Luma Smart Watch", "Electronics", 189, 10, 4.7, 388, 35, "A refined health and productivity watch with an aluminum case and always-on display.", ["AMOLED display", "Heart and sleep tracking", "Water resistant"], [img("photo-1523275335684-37898b6baf30")]],
  ["halo-desk-lamp", "Halo Desk Lamp", "Electronics", 96, 12, 4.6, 214, 18, "Architectural LED lamp with touch dimming and a gentle wireless charging base.", ["Three light modes", "Qi wireless charging", "Foldable arm"], [img("photo-1507473885765-e6ed057f782c")]],
  ["mini-projector-air", "Mini Projector Air", "Electronics", 319, 18, 4.5, 176, 12, "Portable cinema projector for crisp nights, presentations, and weekend streaming.", ["1080p projection", "Built-in speaker", "HDMI and wireless cast"], [img("photo-1601944179066-29786cb9d32a")]],
  ["linen-relaxed-shirt", "Linen Relaxed Shirt", "Fashion", 74, 20, 4.8, 309, 48, "Breathable premium linen shirt cut for effortless daily polish.", ["European flax linen", "Relaxed fit", "Machine washable"], [img("photo-1520975682031-a6d10b3486dc")]],
  ["tailored-wool-blazer", "Tailored Wool Blazer", "Fashion", 228, 14, 4.7, 132, 15, "A soft-structured blazer that moves from workday meetings to evening dinners.", ["Italian wool blend", "Half-lined", "Interior pockets"], [img("photo-1593032465175-481ac7f401f0")]],
  ["cloud-knit-set", "Cloud Knit Lounge Set", "Fashion", 118, 16, 4.6, 255, 29, "Matching knit pieces with a plush handfeel and quietly elevated silhouette.", ["Ribbed knit", "Elastic waistband", "Two-piece set"], [img("photo-1506629905607-d405d7d3b0d2")]],
  ["studio-canvas-sneaker", "Studio Canvas Sneaker", "Fashion", 89, 8, 4.5, 496, 64, "Low-profile canvas sneakers with cushioned soles and tonal details.", ["Organic canvas", "Removable insole", "Rubber outsole"], [img("photo-1549298916-b41d501d3772")]],
  ["serene-ceramic-vase", "Serene Ceramic Vase", "Home & Living", 58, 12, 4.9, 184, 37, "Hand-finished stoneware vase with a sculptural matte glaze.", ["Stoneware ceramic", "Watertight", "Hand-glazed finish"], [img("photo-1612196808214-b40b0e30e3a2")]],
  ["woven-throw-blanket", "Woven Throw Blanket", "Home & Living", 92, 18, 4.8, 273, 41, "Textured cotton throw that adds soft warmth to sofas, beds, and reading chairs.", ["100% cotton", "Fringed edge", "140 x 180 cm"], [img("photo-1583847268964-b28dc8f51f92")]],
  ["aroma-stone-diffuser", "Aroma Stone Diffuser", "Home & Living", 79, 10, 4.6, 221, 23, "Minimal ultrasonic diffuser with a ceramic-inspired finish and soft ambient light.", ["Ultrasonic mist", "Auto shut-off", "Seven-hour runtime"], [img("photo-1608571423902-eed4a5ad8108")]],
  ["modular-entry-organizer", "Modular Entry Organizer", "Home & Living", 134, 9, 4.5, 97, 16, "Wall-mounted organizer for keys, mail, sunglasses, and everyday exits.", ["Oak veneer", "Magnetic key rail", "Hidden mounting"], [img("photo-1513519245088-0e12902e5a38")]],
  ["botanical-face-serum", "Botanical Face Serum", "Beauty & Wellness", 48, 15, 4.8, 532, 50, "A lightweight serum with botanicals for a hydrated, even-looking glow.", ["Niacinamide", "Hyaluronic acid", "Fragrance free"], [img("photo-1620916566398-39f1143ab7be")]],
  ["mineral-bath-soak", "Mineral Bath Soak", "Beauty & Wellness", 34, 6, 4.7, 206, 60, "Restorative mineral soak with lavender and magnesium for evening wind-downs.", ["Magnesium flakes", "Lavender oil", "Reusable glass jar"], [img("photo-1540555700478-4be289fbecef")]],
  ["daily-spa-towel-set", "Daily Spa Towel Set", "Beauty & Wellness", 68, 11, 4.6, 348, 44, "Plush, quick-dry towels that bring boutique-hotel calm to daily routines.", ["Six-piece set", "Long-staple cotton", "Low-lint weave"], [img("photo-1582735689369-4fe89db7114c")]],
  ["ritual-candle-trio", "Ritual Candle Trio", "Beauty & Wellness", 62, 20, 4.9, 401, 31, "Three clean-burning candles with layered scents for morning, noon, and night.", ["Soy coconut wax", "Cotton wick", "45-hour burn each"], [img("photo-1602874801006-e26f95207005")]],
  ["designing-calm-spaces", "Designing Calm Spaces", "Books", 32, 5, 4.6, 86, 70, "A visual guide to creating functional, peaceful homes with fewer, better things.", ["Hardcover", "224 pages", "Full-color photography"], [img("photo-1544947950-fa07a98d237f")]],
  ["modern-founder-notebook", "Modern Founder Notebook", "Books", 24, 0, 4.7, 118, 90, "A guided notebook for goals, experiments, habits, and clearer weekly planning.", ["Lay-flat binding", "120 gsm paper", "Undated planner"], [img("photo-1517842645767-c639042777db")]],
  ["the-art-of-less", "The Art of Less", "Books", 28, 8, 4.8, 199, 63, "Essays and practical systems for living beautifully with intention.", ["Paperback", "Minimalist living", "Reader exercises"], [img("photo-1519682337058-a94d519337bc")]],
  ["startup-style-manual", "Startup Style Manual", "Books", 36, 12, 4.5, 74, 33, "Brand, interface, and culture lessons from beloved modern companies.", ["Case studies", "Design systems", "312 pages"], [img("photo-1495446815901-a7297e633e8d")]],
  ["nova-leather-tote", "Nova Leather Tote", "Accessories", 164, 13, 4.8, 287, 24, "A structured leather tote with a laptop sleeve and refined magnetic closure.", ["Full-grain leather", "13-inch laptop sleeve", "Detachable pouch"], [img("photo-1590874103328-eac38a683ce7")]],
  ["arc-sunglasses", "Arc Polarized Sunglasses", "Accessories", 86, 10, 4.6, 355, 54, "Lightweight polarized frames shaped for crisp city days and weekend escapes.", ["Polarized lenses", "UV400 protection", "Recycled acetate"], [img("photo-1511499767150-a48a237f0083")]],
  ["muse-silk-scarf", "Muse Silk Scarf", "Accessories", 72, 17, 4.7, 143, 39, "Soft silk scarf with painterly color blocking and endless styling options.", ["100% mulberry silk", "Hand-rolled edges", "65 x 65 cm"], [img("photo-1601924994987-69e26d50dc26")]],
  ["orbit-weekend-duffel", "Orbit Weekend Duffel", "Accessories", 148, 18, 4.9, 226, 19, "A compact travel duffel with organized compartments and water-resistant canvas.", ["Recycled canvas", "Shoe compartment", "Carry-on friendly"], [img("photo-1553062407-98eeb64c6a62")]],
].map(([slug, title, category, price, discount, rating, reviews, stock, description, specifications, images], index) => ({
  id: index + 1,
  slug,
  title,
  category,
  price,
  discount,
  rating,
  reviews,
  stock,
  description,
  specifications,
  images: [images[0], images[0] + "&sat=-10", images[0] + "&blend=FAFAF7"],
  popularity: reviews + rating * 100,
  createdAt: Date.now() - index * 86400000,
}));

export const featuredBrands = ["Luma", "Nova Studio", "Aster Home", "Botanica", "Orbit Goods"];
