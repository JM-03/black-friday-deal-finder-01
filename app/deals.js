// The deals. Every price below was read from the deals source named on its
// card on 27 Nov 2026, after this competition opened at 00:42 UTC: the
// "checked" time is when that price was read (09:40 UTC for the deals this
// session verified itself, 07:15 UTC for the ones a teammate session of this
// same entry verified that morning, 17:44 UTC for the v2 afternoon batch,
// verified from the same-day 9to5Toys Hub, CNN Underscored, iClarified and
// TradingView/Benzinga pages). No usual price was invented: a deal is
// listed only when its source showed both prices. The "signal" says whether
// the deal is really a deal, with the evidence in one line:
//   all-time-low — the source says it is the lowest price ever for the product.
//   strong      — a cut of 30% or more against the stated usual price.
//   good        — a real cut of 15–29%.
//   routine     — a small cut under 15%.
// When a deal is both an all-time low and a small cut, all-time-low wins:
// the cut size is already in the Deal Score, so the badge never disagrees
// with the evidence line on the same card.
// Links are the store's own search for the product: no product-page URL was
// guessed. Full research notes live beside this entry's report, not in the site.
// v2 (28 Nov 2026): every deal also carries a Deal Score 0-100, computed from
// the numbers on its own card — discount % + signal bonus (all-time-low 25,
// strong 12, good 6, routine 0) + savings bonus ($200+ 12, $100+ 8, $50+ 4),
// capped at 100 — with a "why" line naming the parts, so the score is checkable
// against the card. historyNote() reads the evidence: an all-time-low deal is
// "Lowest price ever"; "lowest price of the year" / "best price yet" is
// "Lowest this year". The score is arithmetic on the printed numbers only.

export const CHECKED_SELF = "2026-11-27T09:40:00Z";
export const CHECKED_MORNING = "2026-11-27T07:15:00Z";
export const CHECKED_AFTERNOON = "2026-11-27T17:44:00Z";

export const DEALS = [
  { id: "airpods-pro-3", name: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", sale: 149, was: 249, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "all-time-low", evidence: "CNN calls it a new all-time low; $100 off for the first time." },
  { id: "watch-series-12", name: "Apple Watch Series 12 (42mm)", store: "Amazon", category: "Wearables", sale: 299, was: 399, url: "https://www.amazon.com/s?k=Apple+Watch+Series+12", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "all-time-low", evidence: "CNN: new all-time low prices, $30 below previous cuts." },
  { id: "watch-se-3", name: "Apple Watch SE 3 (40mm)", store: "Amazon", category: "Wearables", sale: 179, was: 249, url: "https://www.amazon.com/s?k=Apple+Watch+SE+3", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "all-time-low", evidence: "Best prices to date; Tom's Guide calls $179 the lowest ever." },
  { id: "ipad-11", name: "Apple iPad 11-inch (A16)", store: "Amazon", category: "Tablets", sale: 379, was: 449, url: "https://www.amazon.com/s?k=Apple+iPad+11-inch+A16", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "good", evidence: "$70 off the usual price; best discount since June." },
  { id: "macbook-air-m5", name: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", store: "Amazon", category: "Laptops", sale: 999, was: 1299, url: "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$300 off the 13-inch M5 Air, 16GB/512GB." },
  { id: "macbook-neo", name: "Apple MacBook Neo (256GB)", store: "Amazon", category: "Laptops", sale: 599.99, was: 699, url: "https://www.amazon.com/s?k=Apple+MacBook+Neo", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "routine", evidence: "Only $99 off a $699 laptop; a small cut for a new model." },
  { id: "airtag-2", name: "Apple AirTag (2nd Gen)", store: "Amazon", category: "Accessories", sale: 18, was: 29, url: "https://www.amazon.com/s?k=Apple+AirTag+2nd+Gen", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "all-time-low", evidence: "CNN: fallen to a new all-time low; 38% off." },
  { id: "ipad-mini-oled", name: "Apple iPad mini OLED A20 Pro (128GB)", store: "Amazon", category: "Tablets", sale: 599, was: 699, url: "https://www.amazon.com/s?k=Apple+iPad+mini+OLED", checked: CHECKED_SELF, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "$100 off; an all-time low price, but only a 14% cut." },
  { id: "mac-mini-m6", name: "Apple Mac mini (M6)", store: "Amazon", category: "Desktop", sale: 779, was: 899, url: "https://www.amazon.com/s?k=Apple+Mac+mini+M6", checked: CHECKED_SELF, source: "Tom's Guide live blog, 27 Nov 2026", signal: "routine", evidence: "$120 off a machine that launched only a couple of months ago." },
  { id: "switch-2-bundle", name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", category: "Gaming", sale: 499, was: 550, url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "routine", evidence: "Only $51 off the usual price; the only Switch 2 cut, and a small one." },
  { id: "samsung-9100-pro-2tb", name: "Samsung 9100 Pro 2TB SSD", store: "Amazon", category: "PC parts", sale: 349.99, was: 679.97, url: "https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "49% off; $330 saved on a flagship drive." },
  { id: "shark-turboblade", name: "Shark TurboBlade Cool + Heat Fan", store: "Amazon", category: "Home", sale: 200, was: 400, url: "https://www.amazon.com/s?k=Shark+TurboBlade+Cool+Heat+Fan", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "strong", evidence: "Half price; $80 under the previous markdown." },
  { id: "dewalt-drill", name: "DeWalt 20V Max Cordless Drill Driver Set", store: "Amazon", category: "Tools", sale: 99, was: 180, url: "https://www.amazon.com/s?k=DeWalt+20V+Max+Cordless+Drill+Driver+Set", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "strong", evidence: "45% off the usual price; the year's lowest price." },
  { id: "anker-maggo-2-pro", name: "Anker MagGo 2 Pro Power Bank", store: "Amazon", category: "Accessories", sale: 86, was: 110, url: "https://www.amazon.com/s?k=Anker+MagGo+2+Pro+Power+Bank", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "good", evidence: "$24 off; only the second discount since its September launch." },
  { id: "anker-nano-45w", name: "Anker Nano 45W USB-C Wall Charger", store: "Amazon", category: "Accessories", sale: 26, was: 40, url: "https://www.amazon.com/s?k=Anker+Nano+45W+USB-C+Wall+Charger", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "strong", evidence: "$14 off; back at its lowest price of the year." },
  { id: "samsung-m80h-amazon", name: "Samsung 65-inch M80H Mini-LED Smart TV (2026)", store: "Amazon", category: "TV", sale: 498, was: 698, url: "https://www.amazon.com/s?k=Samsung+65-inch+M80H+Mini-LED+TV", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "good", evidence: "$200 off for Cyber Week; also $500 at Samsung's own store." },
  { id: "logitech-mx-master-3s", name: "Logitech MX Master 3S Wireless Mouse", store: "Amazon", category: "Accessories", sale: 72, was: 100, url: "https://www.amazon.com/s?k=Logitech+MX+Master+3S", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "good", evidence: "28% off CNN Underscored's pick for best computer mouse." },
  { id: "xgimi-mogo-4", name: "XGIMI MoGo 4 Portable Projector", store: "Amazon", category: "Projectors", sale: 359, was: 499, url: "https://www.amazon.com/s?k=XGIMI+MoGo+4+Portable+Projector", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "good", evidence: "$140 off the newest MoGo portable projector." },
  { id: "satechi-wallet", name: "Satechi Vegan-Leather Magnetic Wallet Stand", store: "Amazon", category: "Accessories", sale: 20, was: 40, url: "https://www.amazon.com/s?k=Satechi+Vegan-Leather+Magnetic+Wallet+Stand", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "strong", evidence: "50% off; back to its best price yet." },
  { id: "sony-xm5", name: "Sony WH-1000XM5 Noise-Canceling Headphones", store: "Best Buy", category: "Audio", sale: 169, was: 398, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "$229 off; 58% below the usual price." },
  { id: "tcl-65-fire-tv", name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)", store: "Best Buy", category: "TV", sale: 229.99, was: 469.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "$240 off; a 65-inch 4K TV for under $230." },
  { id: "hp-omnibook-5", name: "HP OmniBook 5 14-inch 2K OLED Touch Laptop", store: "Best Buy", category: "Laptops", sale: 449.99, was: 799.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "$350 off; the deepest dollar saving on this page." },
  { id: "galaxy-s26-fe", name: "Samsung Galaxy S26 FE", store: "Best Buy", category: "Phones", sale: 499.99, was: 699.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "good", evidence: "$200 off Samsung's new fan-edition phone." },
  { id: "iphone-air", name: "Apple iPhone Air (256GB)", store: "Best Buy", category: "Phones", sale: 800, was: 1099, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+iPhone+Air", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$299 off Apple's thinnest iPhone; it was $749 in the morning, the price moved during the day." },
  { id: "beats-studio-pro", name: "Beats Studio Pro Headphones", store: "Walmart", category: "Audio", sale: 99, was: 299, url: "https://www.walmart.com/search?q=Beats+Studio+Pro", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "67% off; the deepest percentage cut on this page." },
  { id: "hisense-65-roku", name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "TV", sale: 228, was: 398, url: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "$170 off a 65-inch 4K Roku TV." },
  { id: "beats-solo-4", name: "Beats Solo 4 Headphones", store: "Target", category: "Audio", sale: 79.99, was: 199.99, url: "https://www.target.com/s?searchTerm=Beats+Solo+4", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "60% off; $120 saved." },
  { id: "kindle-paperwhite", name: "Amazon Kindle Paperwhite", store: "Target", category: "E-readers", sale: 129.99, was: 199.99, url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "$70 off the current Kindle Paperwhite." },
  { id: "gigabyte-z890", name: "Gigabyte Z890 Aorus Master Motherboard", store: "Newegg", category: "PC parts", sale: 289.99, was: 499.99, url: "https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master", checked: CHECKED_SELF, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "42% off a flagship Z890 board." },
  { id: "samsung-m80h-samsung", name: "Samsung 65-inch M80H Mini-LED Smart TV (2026)", store: "Samsung", category: "TV", sale: 500, was: 700, url: "https://www.samsung.com/us/search/?searchTerm=Samsung+M80H+TV", checked: CHECKED_SELF, source: "CNN Underscored, 27 Nov 2026", signal: "good", evidence: "$200 off at Samsung's own store; Amazon has it $2 cheaper." },
  { id: "watch-ultra-4", name: "Apple Watch Ultra 4", store: "Amazon", category: "Wearables", sale: 649, was: 799, url: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "9to5Toys: a new all-time low on Apple's rugged watch." },
  { id: "fire-tv-stick-4k", name: "Amazon Fire TV Stick 4K (2026)", store: "Amazon", category: "Smart home", sale: 20, was: 60, url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+2026", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "A new all-time low — but note Amazon raised this line's list price in 2026, so the 67% is measured against a higher starting price." },
  { id: "echo-dot", name: "Amazon Echo Dot", store: "Amazon", category: "Smart home", sale: 55, was: 100, url: "https://www.amazon.com/s?k=Amazon+Echo+Dot", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "A new all-time low — but note Amazon raised this line's list price in 2026, so the 45% is measured against a higher starting price." },
  { id: "dualsense", name: "Sony DualSense Wireless Controller", store: "Amazon", category: "Gaming", sale: 55, was: 75, url: "https://www.amazon.com/s?k=Sony+DualSense+Wireless+Controller", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "27% off the standard PS5 controller." },
  { id: "pixel-watch-5", name: "Google Pixel Watch 5 (41mm)", store: "Amazon", category: "Wearables", sale: 285, was: 400, url: "https://www.amazon.com/s?k=Google+Pixel+Watch+5+41mm", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "A new Amazon all-time low; $115 off." },
  { id: "google-home-speaker", name: "Google Home Speaker", store: "Amazon", category: "Smart home", sale: 80, was: 100, url: "https://www.amazon.com/s?k=Google+Home+Speaker", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "The lowest price it has ever been offered at." },
  { id: "galaxy-s26-ultra", name: "Samsung Galaxy S26 Ultra (256GB)", store: "Amazon", category: "Phones", sale: 950, was: 1400, url: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$450 off Samsung's flagship phone." },
  { id: "anker-nano-65w", name: "Anker Nano Charger 65W", store: "Amazon", category: "Accessories", sale: 16, was: 26, url: "https://www.amazon.com/s?k=Anker+Nano+Charger+65W", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "An all-time low on a 65W pocket charger." },
  { id: "ugreen-qi2-charger", name: "UGREEN Qi2 25W 2-in-1 Foldable Charger", store: "Amazon", category: "Accessories", sale: 28, was: 60, url: "https://www.amazon.com/s?k=UGREEN+Qi2+25W+Foldable+Charger", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "53% off; a new low on UGREEN's foldable Qi2 charger." },
  { id: "funko-astro-bot", name: "Funko POP! Jumbo: Astro Bot", store: "Amazon", category: "Toys", sale: 20, was: 40, url: "https://www.amazon.com/s?k=Funko+POP+Jumbo+Astro+Bot", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "Half price; an all-time low on the jumbo Astro Bot." },
  { id: "aqara-u400", name: "Aqara UWB Smart Lock U400", store: "Amazon", category: "Home", sale: 200, was: 270, url: "https://www.amazon.com/s?k=Aqara+UWB+Smart+Lock+U400", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "An all-time low on Aqara's UWB smart lock." },
  { id: "galaxy-tab-s11", name: "Samsung Galaxy Tab S11 (128GB)", store: "Amazon", category: "Tablets", sale: 700, was: 1000, url: "https://www.amazon.com/s?k=Samsung+Galaxy+Tab+S11", checked: CHECKED_MORNING, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "30% off; $300 saved on Samsung's flagship tablet." },
  { id: "shark-powerdetect-vacuum", name: "Shark PowerDetect Speed Cordless Stick Vacuum", store: "Best Buy", category: "Kitchen", sale: 199.99, was: 499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+Cordless+Stick+Vacuum", checked: CHECKED_MORNING, source: "BeeBulletin, re-checked 27 Nov 2026", signal: "all-time-low", evidence: "60% off; a new low on Shark's cordless stick vacuum." },
  { id: "god-of-war-ragnarok", name: "God of War Ragnarok (PS5)", store: "Target", category: "Gaming", sale: 29.99, was: 51.99, url: "https://www.target.com/s?searchTerm=God+of+War+Ragnarok+PS5", checked: CHECKED_MORNING, source: "target.com, crawled 27 Nov 2026", signal: "strong", evidence: "42% off, read from Target's own page markup." },
  { id: "spider-man-2", name: "Marvel's Spider-Man 2 (PS5)", store: "Target", category: "Gaming", sale: 29.99, was: 51.99, url: "https://www.target.com/s?searchTerm=Spider-Man+2+PS5", checked: CHECKED_MORNING, source: "target.com, crawled 27 Nov 2026", signal: "strong", evidence: "42% off, read from Target's own page markup." },
  { id: "gran-turismo-7", name: "Gran Turismo 7 (PS5)", store: "Target", category: "Gaming", sale: 29.99, was: 51.99, url: "https://www.target.com/s?searchTerm=Gran+Turismo+7+PS5", checked: CHECKED_MORNING, source: "target.com, crawled 27 Nov 2026", signal: "strong", evidence: "42% off, read from Target's own page markup." },
  { id: "astro-bot-game", name: "Astro Bot (PS5)", store: "Target", category: "Gaming", sale: 39.99, was: 45.49, url: "https://www.target.com/s?searchTerm=Astro+Bot+PS5", checked: CHECKED_MORNING, source: "target.com, crawled 27 Nov 2026", signal: "routine", evidence: "Only 12% off; the smallest cut among Target's PS5 games here." },
  { id: "sony-xm6", name: "Sony WH-1000XM6 Noise-Canceling Headphones", store: "Amazon", category: "Audio", sale: 348, was: 459.99, url: "https://www.amazon.com/s?k=Sony+WH-1000XM6", checked: CHECKED_AFTERNOON, source: "CNN Underscored, 27 Nov 2026", signal: "all-time-low", evidence: "CNN: a new all-time low at $348; the usual price is $459.99." },
  { id: "airpods-max-2", name: "Apple AirPods Max 2", store: "Amazon", category: "Audio", sale: 419, was: 549, url: "https://www.amazon.com/s?k=Apple+AirPods+Max+2", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "9to5Toys: $130 off the AirPods Max 2; $20 shy of its all-time low." },
  { id: "beats-360", name: "Beats 360 Wireless Over-Ear Headphones", store: "Amazon", category: "Audio", sale: 249, was: 349, url: "https://www.amazon.com/s?k=Beats+360+Wireless+Over-Ear+Headphones", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "9to5Toys: an all-time low on Beats 360 over-ear headphones; $100 off." },
  { id: "macbook-pro-m6-14", name: "Apple MacBook Pro 14-inch (M6, 16GB/1TB)", store: "Amazon", category: "Laptops", sale: 1749, was: 1999, url: "https://www.amazon.com/s?k=Apple+MacBook+Pro+14-inch+M6", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "9to5Toys: $250 off the 14-inch M6 MacBook Pro, an all-time low — but only a 13% cut." },
  { id: "insignia-55-qf-qled", name: "Insignia 55-inch QF Series QLED TV", store: "Best Buy", category: "TV", sale: 169.99, was: 399.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55-inch+QF+Series+QLED+TV", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "9to5Toys: save $230 on the Insignia 55-inch QF Series QLED TV." },
  { id: "marshall-acton-3", name: "Marshall Acton III Bluetooth Home Speaker", store: "Best Buy", category: "Audio", sale: 250, was: 300, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Marshall+Acton+III+Bluetooth+Home+Speaker", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$50 off the Acton III Bluetooth home speaker." },
  { id: "marshall-stanmore-3", name: "Marshall Stanmore III Bluetooth Home Speaker", store: "Best Buy", category: "Audio", sale: 250, was: 400, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Marshall+Stanmore+III+Bluetooth+Home+Speaker", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$150 off the Stanmore III Bluetooth home speaker." },
  { id: "roku-65-pro-oled", name: "Roku 65-inch Pro Series 4K OLED TV", store: "Amazon", category: "TV", sale: 799.99, was: 1199.99, url: "https://www.amazon.com/s?k=Roku+65-inch+Pro+Series+4K+OLED+TV", checked: CHECKED_AFTERNOON, source: "iClarified, 27 Nov 2026", signal: "strong", evidence: "$400 off the 65-inch Pro Series OLED TV." },
  { id: "sonos-arc-ultra", name: "Sonos Arc Ultra Soundbar", store: "Amazon", category: "Audio", sale: 849, was: 1099, url: "https://www.amazon.com/s?k=Sonos+Arc+Ultra+Soundbar", checked: CHECKED_AFTERNOON, source: "iClarified, 27 Nov 2026", signal: "good", evidence: "$250 off the Arc Ultra Dolby Atmos soundbar." },
  { id: "kindle-paperwhite-amazon", name: "Amazon Kindle Paperwhite", store: "Amazon", category: "E-readers", sale: 129.99, was: 199.99, url: "https://www.amazon.com/s?k=Amazon+Kindle+Paperwhite", checked: CHECKED_AFTERNOON, source: "iClarified, 27 Nov 2026", signal: "strong", evidence: "$70 off the current Kindle Paperwhite; the same price at Target." },
  { id: "bose-quietcomfort", name: "Bose QuietComfort Headphones", store: "Target", category: "Audio", sale: 169.99, was: 359.99, url: "https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones", checked: CHECKED_AFTERNOON, source: "TradingView / Benzinga, 27 Nov 2026", signal: "strong", evidence: "TradingView / Benzinga: $190 off Bose QuietComfort headphones at Target." },
  { id: "galaxy-z-fold-8", name: "Samsung Galaxy Z Fold 8 (256GB)", store: "Amazon", category: "Phones", sale: 1500, was: 1900, url: "https://www.amazon.com/s?k=Samsung+Galaxy+Z+Fold+8", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "9to5Toys: $400 off the Galaxy Z Fold 8, an Amazon all-time low." },
  { id: "galaxy-s26", name: "Samsung Galaxy S26 (256GB)", store: "Amazon", category: "Phones", sale: 750, was: 1000, url: "https://www.amazon.com/s?k=Samsung+Galaxy+S26", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$250 off the Galaxy S26." },
  { id: "pixel-11", name: "Google Pixel 11", store: "Amazon", category: "Phones", sale: 692, was: 899, url: "https://www.amazon.com/s?k=Google+Pixel+11", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$207 off the Pixel 11." },
  { id: "pixel-11-pro", name: "Google Pixel 11 Pro", store: "Amazon", category: "Phones", sale: 749, was: 1099, url: "https://www.amazon.com/s?k=Google+Pixel+11+Pro", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$350 off the Pixel 11 Pro." },
  { id: "pixel-buds-pro-3", name: "Google Pixel Buds Pro 3", store: "Amazon", category: "Audio", sale: 167, was: 229, url: "https://www.amazon.com/s?k=Google+Pixel+Buds+Pro+3", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$62 off the Pixel Buds Pro 3." },
  { id: "nest-thermostat-4", name: "Google Nest Learning Thermostat (4th gen)", store: "Best Buy", category: "Smart home", sale: 220, was: 280, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Google+Nest+Learning+Thermostat+4th+gen", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$60 off the 4th-gen Nest Learning Thermostat." },
  { id: "roborock-qrevo-s-pro", name: "Roborock Qrevo S Pro Robot Cleaner", store: "Amazon", category: "Home", sale: 380, was: 700, url: "https://www.amazon.com/s?k=Roborock+Qrevo+S+Pro+Robot+Cleaner", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$320 off the Qrevo S Pro robot cleaner." },
  { id: "roborock-qrevo-2-pro", name: "Roborock Qrevo 2 Pro Robot Cleaner", store: "Amazon", category: "Home", sale: 450, was: 800, url: "https://www.amazon.com/s?k=Roborock+Qrevo+2+Pro+Robot+Cleaner", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$350 off the Qrevo 2 Pro robot cleaner." },
  { id: "roborock-f25-steam", name: "Roborock F25 Steam Wet Dry Vacuum Mop", store: "Amazon", category: "Home", sale: 350, was: 600, url: "https://www.amazon.com/s?k=Roborock+F25+Steam+Wet+Dry+Vacuum+Mop", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$250 off the F25 Steam wet-dry vacuum mop." },
  { id: "roborock-f25-xt", name: "Roborock F25 XT Wet Dry Vacuum Mop", store: "Amazon", category: "Home", sale: 235, was: 550, url: "https://www.amazon.com/s?k=Roborock+F25+XT+Wet+Dry+Vacuum+Mop", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$315 off the F25 XT wet-dry vacuum mop." },
  { id: "galaxy-buds-4-pro", name: "Samsung Galaxy Buds 4 Pro", store: "Amazon", category: "Audio", sale: 170, was: 250, url: "https://www.amazon.com/s?k=Samsung+Galaxy+Buds+4+Pro", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "all-time-low", evidence: "9to5Toys: an Amazon all-time low on Galaxy Buds 4 Pro; $80 off." },
  { id: "apple-pencil-usb-c", name: "Apple Pencil (USB-C)", store: "Amazon", category: "Accessories", sale: 49, was: 79, url: "https://www.amazon.com/s?k=Apple+Pencil+USB-C", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "strong", evidence: "$30 off the Apple Pencil (USB-C)." },
  { id: "galaxy-tab-s10-lite", name: "Samsung Galaxy Tab S10 Lite (128GB)", store: "Amazon", category: "Tablets", sale: 300, was: 400, url: "https://www.amazon.com/s?k=Samsung+Galaxy+Tab+S10+Lite", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$100 off the Galaxy Tab S10 Lite." },
  { id: "galaxy-s26-fe-amazon", name: "Samsung Galaxy S26 FE", store: "Amazon", category: "Phones", sale: 500, was: 700, url: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+FE", checked: CHECKED_AFTERNOON, source: "9to5Toys, 27 Nov 2026", signal: "good", evidence: "$200 off the Galaxy S26 FE; the same price at Best Buy." },
];

export const SIGNAL_LABEL = {
  "all-time-low": "All-time low",
  "strong": "Strong deal",
  "good": "Good deal",
  "routine": "Routine sale",
};

export function discountPct(deal) {
  return Math.round(((deal.was - deal.sale) / deal.was) * 100);
}

export function savedUsd(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

// Deal Score 0-100, from the card's own numbers only:
//   discount % + signal bonus + savings bonus, capped at 100.
// A 67%-off all-time low scores in the 90s; a 12% routine cut scores ~12.
// The "why" line names the three parts, so anyone can recompute it.
export function dealScore(deal) {
  const pct = discountPct(deal);
  const signalBonus = deal.signal === "all-time-low" ? 25 : deal.signal === "strong" ? 12 : deal.signal === "good" ? 6 : 0;
  const saved = savedUsd(deal);
  const savingsBonus = saved >= 200 ? 12 : saved >= 100 ? 8 : saved >= 50 ? 4 : 0;
  return Math.min(100, pct + signalBonus + savingsBonus);
}

export function scoreWhy(deal) {
  const pct = discountPct(deal);
  const signalBonus = deal.signal === "all-time-low" ? 25 : deal.signal === "strong" ? 12 : deal.signal === "good" ? 6 : 0;
  const saved = savedUsd(deal);
  const savingsBonus = saved >= 200 ? 12 : saved >= 100 ? 8 : saved >= 50 ? 4 : 0;
  const parts = [pct + "% off"];
  if (signalBonus > 0) parts.push(SIGNAL_LABEL[deal.signal] + " (+" + signalBonus + ")");
  if (savingsBonus > 0) parts.push("$" + saved + " saved (+" + savingsBonus + ")");
  return parts.join(" · ");
}

// What the evidence says about the price's history, if anything.
export function historyNote(deal) {
  if (deal.signal === "all-time-low") return "Lowest price ever";
  if (/lowest price of the year|best price yet|year's lowest|lowest this year/i.test(deal.evidence)) return "Lowest this year";
  return null;
}
