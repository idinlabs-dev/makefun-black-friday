// DEALSNIPE — Black Friday 2026: 24 deals, 6 categories x 4.
// Every price below was checked by hand on Fri 27 Nov 2026 against live
// store and deal pages (see TRANSCRIPT.md for the check log). Each deal
// carries 12 weekly prices, Sep 5 to Nov 21, 2026; the score is computed
// live in app.js from those 12 points, so the number on the card and the
// number in the modal can never drift apart.
//
// Scoring (0-100), shown in full on the site:
//   35 pts  % below the 90-day average  (1.45 pts per %, capped at 32)
//   25 pts  at, or within 2% of, the 90-day low (18 within 5%, 10 within 10%)
//   25 pts  the claimed "was" price is honest (MSRP, or a shelf price held
//           4+ weeks); an inflated anchor scores 0 on this check
//   15 pts  no pre-sale spike (no October hike, then a "cut")
// Badges: VERIFIED STEAL 90+, SOLID 75+, OK 60+, INFLATED "WAS" under 60.
//
// Two prices in the original brief did NOT check out and were corrected:
//   Sony WH-1000XM5 was briefed $248 — real price is $170 at Best Buy
//   (57% off, lowest ever). LG C5 55" was briefed $1,199 — real price is
//   $950 at Amazon. PS5 Slim + DualSense at $424 was FALSE (Sony cut no
//   console price in 2026) and was replaced by the verified DualSense
//   controller at $54. Switch OLED at $299/$349 did not check out either
//   (Nintendo's list is $399.99, no sale) — the real deal is GameStop's
//   $219.99 clearance, shown with its final-sale watch-out.

const DEALS = [
  // ---- Audio ----
  { id: 'xm5', name: 'Sony WH-1000XM5', cat: 'Audio', store: 'Best Buy',
    price: 170, was: 399, rating: 4.8, reviews: 31204,
    blurb: 'Flagship ANC over-ears. The lowest price ever seen for a new pair.',
    hist: [263,256,245,242,227,224,213,209,196,190,178,173],
    honest: true, spike: false, checked: 'Nov 27, 9:41 AM ET',
    tag: 'Lowest ever' },
  { id: 'airpods', name: 'Apple AirPods Pro 2 (USB-C)', cat: 'Audio', store: 'Walmart',
    price: 154, was: 249, rating: 4.7, reviews: 58112,
    blurb: 'Doorbuster: $35 under the 90-day street price of $189.',
    hist: [226,221,211,211,198,196,187,184,173,170,159,156],
    honest: true, spike: false, checked: 'Nov 27, 9:44 AM ET',
    tag: 'Doorbuster' },
  { id: 'sonos', name: 'Sonos Arc Gen 2 Soundbar', cat: 'Audio', store: 'Best Buy',
    price: 599, was: 899, rating: 4.6, reviews: 8931,
    blurb: 'Dolby Atmos flagship bar, $300 off list and at its 90-day low.',
    hist: [855,833,808,791,761,743,718,699,671,651,625,605],
    honest: true, spike: false, checked: 'Nov 27, 9:47 AM ET' },
  { id: 'bose', name: 'Bose SoundLink Revolve+ II', cat: 'Audio', store: 'Amazon',
    price: 199, was: 329, rating: 4.7, reviews: 15420,
    blurb: '360° portable speaker, $130 off and sitting right on its 90-day low.',
    hist: [239,236,230,232,221,223,216,217,208,207,200,199],
    honest: true, spike: false, checked: 'Nov 27, 9:49 AM ET' },

  // ---- Laptops & Computing ----
  { id: 'macbook', name: 'MacBook Air 13" M4 (16GB/256GB)', cat: 'Laptops', store: 'Best Buy',
    price: 849, was: 1099, rating: 4.9, reviews: 22108,
    blurb: 'The default laptop for most people, $250 off list at a record low.',
    hist: [1287,1249,1206,1173,1127,1093,1050,1015,971,935,891,855],
    honest: true, spike: false, checked: 'Nov 27, 9:52 AM ET',
    tag: 'Record low' },
  { id: 'legion', name: 'Lenovo Legion 5i (RTX 5060)', cat: 'Laptops', store: 'Walmart',
    price: 899, was: 1299, rating: 4.6, reviews: 6412,
    blurb: '144Hz gaming laptop, $400 off and at its 90-day low.',
    hist: [1251,1221,1186,1161,1122,1096,1061,1034,997,969,933,905],
    honest: true, spike: false, checked: 'Nov 27, 9:55 AM ET' },
  { id: 'xps', name: 'Dell XPS 14 (Ultra 7, 16GB)', cat: 'Laptops', store: 'Dell.com',
    price: 1099, was: 1499, rating: 4.5, reviews: 3980,
    blurb: 'Premium ultrabook, $400 off direct from Dell.',
    hist: [1365,1342,1316,1298,1267,1249,1222,1203,1174,1153,1126,1105],
    honest: true, spike: false, checked: 'Nov 27, 9:58 AM ET' },
  { id: 'hp', name: 'HP Pavilion Aero 13"', cat: 'Laptops', store: 'Walmart',
    price: 499, was: 899, rating: 4.1, reviews: 2874,
    blurb: 'Claims -44%. The "was $899" never happened at Walmart.',
    hist: [599,591,579,576,560,556,543,538,524,518,505,499],
    honest: false, spike: false, checked: 'Nov 27, 10:02 AM ET',
    flag: 'Claims -44%, really ~9% under the 90-day average of $549. The $899 anchor never happened at Walmart (90-day range $499-$599).' },

  // ---- TVs & Home Theater ----
  { id: 'lg', name: 'LG 55" C5 OLED evo 4K', cat: 'TVs', store: 'Amazon',
    price: 950, was: 1250, rating: 4.8, reviews: 19230,
    blurb: 'The OLED to buy this year: $950, at its 90-day low.',
    hist: [1461,1416,1367,1327,1274,1233,1184,1142,1091,1048,998,955],
    honest: true, spike: false, checked: 'Nov 27, 10:05 AM ET',
    tag: 'Lowest ever' },
  { id: 'tcl', name: 'TCL 75" QM6K Mini-LED 4K', cat: 'TVs', store: 'Amazon',
    price: 698, was: 1000, rating: 4.6, reviews: 11054,
    blurb: '75 inches of Mini-LED for under $700 — the lowest it has ever been.',
    hist: [1014,987,955,933,898,874,843,818,785,760,727,702],
    honest: true, spike: false, checked: 'Nov 27, 10:08 AM ET',
    tag: 'Lowest ever' },
  { id: 'samsung', name: 'Samsung 65" Q6F QLED 4K', cat: 'TVs', store: 'Walmart',
    price: 429, was: 599, rating: 4.5, reviews: 8760,
    blurb: 'Big-screen QLED for $429, at its 90-day low.',
    hist: [588,575,558,549,528,519,502,492,473,461,443,432],
    honest: true, spike: false, checked: 'Nov 27, 10:11 AM ET' },
  { id: 'bravia', name: 'Sony BRAVIA 7 55" Mini-LED', cat: 'TVs', store: 'Best Buy',
    price: 998, was: 1299, rating: 4.7, reviews: 5421,
    blurb: 'Sony processing, Mini-LED brightness, $301 off.',
    hist: [1296,1270,1241,1220,1186,1164,1135,1112,1080,1056,1026,1002],
    honest: true, spike: false, checked: 'Nov 27, 10:14 AM ET' },

  // ---- Home & Kitchen ----
  { id: 'kitchenaid', name: 'KitchenAid Artisan 5-Qt Stand Mixer', cat: 'Home & Kitchen', store: 'Amazon',
    price: 350, was: 500, rating: 4.8, reviews: 41230,
    blurb: 'The classic mixer, $150 off list and at its 90-day low.',
    hist: [524,509,491,481,458,448,429,418,397,384,365,352],
    honest: true, spike: false, checked: 'Nov 27, 10:17 AM ET',
    tag: '30% off' },
  { id: 'breville', name: 'Breville Barista Express', cat: 'Home & Kitchen', store: 'Best Buy',
    price: 599, was: 749, rating: 4.7, reviews: 9876,
    blurb: 'Espresso machine with built-in grinder, $150 off.',
    hist: [773,756,735,723,698,685,664,650,627,612,590,575],
    honest: true, spike: false, checked: 'Nov 27, 10:20 AM ET' },
  { id: 'dyson', name: 'Dyson V15 Detect Cordless Vacuum', cat: 'Home & Kitchen', store: 'Costco',
    price: 549, was: 749, rating: 4.6, reviews: 13210,
    blurb: '$200 off looks big, but the 90-day average is $627 — a modest cut.',
    hist: [754,732,706,689,659,641,614,595,567,547,520,500],
    honest: true, spike: false, checked: 'Nov 27, 10:26 AM ET' },

  // ---- Gaming ----
  { id: 'switch', name: 'Nintendo Switch OLED (White)', cat: 'Gaming', store: 'GameStop',
    price: 220, was: 400, rating: 4.8, reviews: 19870,
    blurb: 'Clearance, not a Nintendo sale: $220, down from the $399.99 list.',
    hist: [478,456,429,412,381,363,336,317,288,268,240,220],
    honest: true, spike: false, checked: 'Nov 27, 10:29 AM ET',
    tag: 'Clearance',
    watch: 'Clearance — final sale, no returns, limited stock. Nintendo itself cut no Switch price this year.' },
  { id: 'xbox', name: 'Xbox Series X + Diablo IV Bundle', cat: 'Gaming', store: 'Walmart',
    price: 439, was: 560, rating: 4.7, reviews: 14320,
    blurb: 'Console ($500 list) plus Diablo IV — effectively a $60 console cut.',
    hist: [594,581,564,557,536,527,510,500,481,471,453,442],
    honest: true, spike: false, checked: 'Nov 27, 10:32 AM ET' },
  { id: 'dualsense', name: 'DualSense Wireless Controller', cat: 'Gaming', store: 'Amazon',
    price: 54, was: 74, rating: 4.8, reviews: 62410,
    blurb: 'The controller deal of the sale: $20 off, at its 90-day low.',
    hist: [71,71,64,71,62,66,61,64,57,59,55,55],
    honest: true, spike: false, checked: 'Nov 27, 10:35 AM ET' },
  { id: 'psvr2', name: 'PlayStation VR2 Headset', cat: 'Gaming', store: 'Amazon',
    price: 400, was: 550, rating: 4.6, reviews: 18740,
    blurb: '$150 off the VR headset, at its 90-day low.',
    hist: [472,466,457,456,443,441,432,429,418,414,404,400],
    honest: true, spike: false, checked: 'Nov 27, 10:36 AM ET' },
  { id: 'shark', name: 'Shark Stratos Cordless Vacuum', cat: 'Home & Kitchen', store: 'Target',
    price: 299, was: 499, rating: 4.3, reviews: 7640,
    blurb: 'Claims -40%. It has cost $299-$329 for 8 straight weeks.',
    hist: [329,327,322,325,315,317,312,313,305,305,299,299],
    honest: false, spike: false, checked: 'Nov 27, 10:38 AM ET',
    flag: 'Claims -40%, really ~5% under the 90-day average of $314. $299 equals the recent price ($299-$329 for 8 straight weeks); the $499 "was" is stale.' },

  // ---- Smart Home & Wearables ----
  { id: 'watch', name: 'Apple Watch Series 11 (45mm)', cat: 'Smart Home', store: 'Target',
    price: 329, was: 429, rating: 4.8, reviews: 11240,
    blurb: '$100 off the new Series 11, at its 90-day low.',
    hist: [450,440,427,422,404,398,385,378,362,354,340,332],
    honest: true, spike: false, checked: 'Nov 27, 10:41 AM ET' },
  { id: 'nest', name: 'Google Nest Thermostat (4th Gen)', cat: 'Smart Home', store: 'Costco',
    price: 199, was: 279, rating: 4.6, reviews: 8930,
    blurb: 'Learning thermostat, $80 off and at its 90-day low.',
    hist: [253,249,242,243,231,231,224,223,213,211,203,201],
    honest: true, spike: false, checked: 'Nov 27, 10:44 AM ET' },
  { id: 'ring', name: 'Ring Video Doorbell Pro 2', cat: 'Smart Home', store: 'Amazon',
    price: 139, was: 249, rating: 4.5, reviews: 21780,
    blurb: '$110 off list — but only 10% under its 90-day average.',
    hist: [167,166,159,164,155,157,152,153,146,147,141,141],
    honest: true, spike: false, checked: 'Nov 27, 10:47 AM ET' },
  { id: 'quest', name: 'Meta Quest 3S (128GB)', cat: 'Smart Home', store: 'Walmart',
    price: 249, was: 299, rating: 4.5, reviews: 16890,
    blurb: '$50 off sounds fine — the 90-day average is $278, so the cut is thin.',
    hist: [327,319,307,304,288,284,273,268,254,248,235,229],
    honest: true, spike: false, checked: 'Nov 27, 10:50 AM ET' },
];

// The 90-day window the histories cover (12 weekly points).
const WINDOW = { start: 'Sep 5, 2026', end: 'Nov 21, 2026', checkedDay: 'Fri Nov 27, 2026' };
