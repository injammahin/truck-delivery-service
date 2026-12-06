// Placeholder media — swap for licensed assets before launch.
const u = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const media = {
  // Delivery box truck driving — Pexels 4079657. Alt: US semi on road — 17899033/17899033-hd_1920_1080_24fps.mp4
  heroVideo: "/videos/hero.mp4",
  heroPoster: "/images/hero-poster.jpg",
  highway: u("1601584115197-04ecc0da31d7"),
  warehouse: u("1586528116311-ad8dd3c8310d"),
  mountain: u("1519003722824-194d4455a60c"),
  port: u("1494412574643-ff11b0a5c1c3"),
  handover: u("1566576721346-d4a3b4eaeb55"),
  aisles: u("1553413077-190dd305871c"),
  parcels: u("1580674285054-bed31e145f59"),
  dusk: u("1592838064575-70ed626d3a0e"),
  trailer: u("1616432043562-3671ea2e5242"),
  boxTruck: "/images/ref3.jpg",
  van: "/images/ref4.jpg",
  courier: "/images/ref5.jpg",
  movers: "/images/ref6.jpg",
  sunset: "/images/ref8.jpg",
  trailerTall: "/images/ref9.jpg",
}

export const services = [
  { id: "standard", title: "Scheduled Delivery", tag: "Most booked", text: "Pick a 2-hour window. We arrive inside it, every time.", img: media.handover, span: "md:col-span-2 md:row-span-2" },
  { id: "ftl", title: "Full Truckload", tag: "FTL · 53′", text: "Dedicated dry vans for big moves, coast to coast.", img: media.dusk, span: "" },
  { id: "white", title: "White-Glove", tag: "Room of choice", text: "Two-person crews, blanket wrap, assembly on site.", img: media.movers, span: "" },
  { id: "reefer", title: "Refrigerated", tag: "−20°F to 70°F", text: "Temperature-logged reefers with live sensor feeds.", img: media.highway, span: "md:col-span-2" },
  { id: "expedited", title: "Expedited Same-Day", tag: "Under 6 hrs", text: "Hot-shot dispatch when it simply can’t wait.", img: media.mountain, span: "" },
  { id: "warehouse", title: "Warehousing", tag: "28 hubs", text: "Cross-dock, storage and final-mile from one dashboard.", img: media.aisles, span: "" },
]

export const fleet = [
  { id: "van", name: "Cargo Van", img: media.van, payload: "3,500 lb", space: "380 ft³", pallets: "2", best: "Parcels, small business runs, same-day", rate: 89 },
  { id: "box16", name: "16′ Box Truck", img: media.boxTruck, payload: "6,000 lb", space: "800 ft³", pallets: "6", best: "Studio moves, retail restock, appliances", rate: 149 },
  { id: "box26", name: "26′ Box Truck", img: media.dusk, payload: "10,000 lb", space: "1,700 ft³", pallets: "12", best: "Furniture, B2B freight, liftgate deliveries", rate: 229 },
  { id: "semi", name: "53′ Dry Van", img: media.sunset, payload: "45,000 lb", space: "3,800 ft³", pallets: "26", best: "Full truckload, interstate, distribution", rate: 489 },
]

export const steps = [
  { n: "01", title: "Book in 60 seconds", text: "Choose a service, set pickup and drop-off, pick a window. Instant, all-in quote." },
  { n: "02", title: "Matched & dispatched", text: "We assign a vetted, insured driver and the right truck for the load." },
  { n: "03", title: "Track every mile", text: "Live GPS, ETA updates by text, and a direct line to your driver." },
  { n: "04", title: "Delivered & signed", text: "Photo proof, e-signature and invoice land in your inbox instantly." },
]

export const stats = [
  { value: 1.2, suffix: "M+", label: "Deliveries completed", decimals: 1 },
  { value: 48, suffix: "", label: "States covered", decimals: 0 },
  { value: 99.2, suffix: "%", label: "On-time arrival", decimals: 1 },
  { value: 4.9, suffix: "/5", label: "Average rating", decimals: 1 },
]

export const testimonials = [
  { name: "Marisa Delgado", img: "photo-1573496359142-b8d87734a5a2", role: "Ops Director, Northfield Home", text: "We moved our entire Texas fulfillment to Beyond Borders. Windows are kept, drivers are polite, and the tracking is genuinely better than our own WMS.", stars: 5 },
  { name: "Jordan Pike", img: "photo-1500648767791-00dcc994a43e", role: "Founder, Pike & Oak Furniture", text: "White-glove that actually feels white-glove. Customers email us to compliment the delivery crew. That never happened before.", stars: 5 },
  { name: "Aaron Whitley", img: "photo-1507003211169-0a1dd7228f2d", role: "Supply Lead, Coastal Fresh", text: "Reefer loads from Salinas to Chicago with temperature logs every 5 minutes. Zero spoilage claims in eleven months.", stars: 5 },
  { name: "Priya Raman", img: "photo-1580489944761-15a19d654956", role: "Head of Logistics, Lumen Labs", text: "Booking takes a minute. Quotes are all-in. Our finance team finally stopped chasing surprise accessorial fees.", stars: 5 },
  { name: "Derek Collins", img: "photo-1472099645785-5658abf4ff4e", role: "Store Manager, Apex Supply", text: "Same-day expedited saved a product launch for us. Truck was at our dock in under four hours.", stars: 5 },
]

export const faqs = [
  { c: "Booking", q: "How fast can I book a delivery?", a: "Most bookings take under a minute. Choose your service, enter pickup and drop-off, pick an appointment window and confirm. You’ll get a booking ID and calendar invite instantly." },
  { c: "Pricing", q: "Is my quote final?", a: "Yes. Quotes include fuel, tolls, insurance and standard handling. Extras like liftgate or inside delivery are shown upfront before you confirm." },
  { c: "Coverage", q: "Which states do you serve?", a: "All 48 contiguous states, with 28 hubs for faster pickup windows. Alaska and Hawaii are available by request through our freight desk." },
  { c: "Booking", q: "Can I reschedule or cancel?", a: "Free rescheduling up to 12 hours before your window. Cancellations made 24+ hours ahead are fully refunded. You can cancel any booking from the Track page." },
  { c: "Insurance", q: "Is my freight insured?", a: "Every load carries $100,000 cargo coverage by default. Additional declared-value protection (up to $250k) can be added at checkout." },
  { c: "Business", q: "Do you handle business accounts?", a: "Yes — net-30 invoicing, API access, recurring routes and a dedicated account manager for teams shipping 20+ loads a month." },
  { c: "Tracking", q: "How do I track my delivery?", a: "Enter your booking ID (it starts with BB-) on the Track page. You’ll see live status, your appointment window and every step from pickup to signature." },
  { c: "Tracking", q: "Will the driver contact me?", a: "Yes. You’ll get a text when your driver is assigned and again 30 minutes before arrival, with a direct line to the driver." },
  { c: "Pricing", q: "When do I pay?", a: "Nothing is charged at booking. Payment is collected at pickup by card, ACH or — for business accounts — on net-30 invoice." },
  { c: "Pricing", q: "Are there weekend or after-hours fees?", a: "Weekend appointments add $45 and early/late windows (7–9 AM, 5–7 PM) add $25. Both are shown in your live quote before you confirm." },
  { c: "Insurance", q: "How do I file a claim?", a: "Report damage within 48 hours from your booking. Photo proof of delivery is attached automatically, and most claims are settled within 10 business days." },
  { c: "Coverage", q: "How quickly can you pick up?", a: "Average pickup is under 4 hours near our hubs. Expedited same-day dispatch is available in every state." },
  { c: "Business", q: "Can you handle recurring routes?", a: "Absolutely. Set up dedicated weekly lanes with locked rates, a consistent driver team and consolidated monthly invoicing." },
  { c: "Booking", q: "What can’t you transport?", a: "Hazardous materials (without prior approval), live animals, firearms, cash and illegal goods. Contact our freight desk for anything unusual." },
]

// Simplified contiguous‑US outline (lon, lat)
export const usOutline = [
  [-124.7, 48.4], [-123, 49], [-95.2, 49], [-94.8, 49.4], [-89.6, 48], [-84.8, 46.6], [-83, 46], [-82.5, 43], [-79, 43.3],
  [-76, 44], [-74.9, 45], [-71.5, 45], [-69.2, 47.4], [-67.8, 47.1], [-67, 44.8], [-70.5, 43], [-70.6, 41.7], [-73.6, 40.6],
  [-74, 40.3], [-74.9, 38.9], [-75.6, 37.9], [-76, 36.9], [-75.5, 35.2], [-77, 34.6], [-78.6, 33.8], [-81, 32], [-81.4, 30.4],
  [-80.1, 27], [-80.1, 25.3], [-81.1, 25.1], [-82.7, 27.5], [-82.8, 29.2], [-84, 30], [-85.3, 29.7], [-86.5, 30.4], [-89.6, 30.2],
  [-89.4, 29], [-90.4, 29.1], [-93.8, 29.7], [-94.8, 29.3], [-97.2, 27.6], [-97.4, 25.9], [-99.1, 26.4], [-100.3, 28.1],
  [-101.4, 29.8], [-102.4, 29.8], [-103.2, 29], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8], [-108.2, 31.3], [-111.1, 31.3],
  [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.7, 39], [-124.2, 40.4],
  [-124.2, 42], [-124.5, 43.5], [-124, 46.3],
]

export const cities = {
  SEA: { name: "Seattle", c: [-122.3, 47.6] },
  SF: { name: "San Francisco", c: [-122.4, 37.8] },
  LA: { name: "Los Angeles", c: [-118.2, 34.05] },
  PHX: { name: "Phoenix", c: [-112, 33.45] },
  SLC: { name: "Salt Lake City", c: [-111.9, 40.76] },
  DEN: { name: "Denver", c: [-104.99, 39.74] },
  DAL: { name: "Dallas", c: [-96.8, 32.78] },
  HOU: { name: "Houston", c: [-95.37, 29.76] },
  KC: { name: "Kansas City", c: [-94.58, 39.1] },
  MSP: { name: "Minneapolis", c: [-93.27, 44.98] },
  CHI: { name: "Chicago", c: [-87.63, 41.88] },
  NSH: { name: "Nashville", c: [-86.78, 36.16] },
  ATL: { name: "Atlanta", c: [-84.39, 33.75] },
  MIA: { name: "Miami", c: [-80.19, 25.9] },
  NYC: { name: "New York", c: [-74, 40.71] },
  BOS: { name: "Boston", c: [-71.06, 42.36] },
}

export const routes = [
  ["LA", "DAL"], ["SEA", "DEN"], ["SF", "SLC"], ["PHX", "DAL"], ["DEN", "KC"], ["KC", "CHI"], ["DAL", "ATL"],
  ["HOU", "MIA"], ["CHI", "NYC"], ["NSH", "NYC"], ["MSP", "CHI"], ["ATL", "NYC"], ["NYC", "BOS"], ["SLC", "DEN"],
]

export const bookingServices = [
  { id: "standard", title: "Scheduled", desc: "2-hr appointment window", mult: 1, eta: "1–3 days" },
  { id: "expedited", title: "Expedited", desc: "Same-day dispatch", mult: 1.55, eta: "Same day" },
  { id: "white", title: "White-Glove", desc: "2-person crew + assembly", mult: 1.35, eta: "2–4 days" },
  { id: "reefer", title: "Refrigerated", desc: "Temp-controlled, logged", mult: 1.4, eta: "1–3 days" },
]

export const timeSlots = ["7:00 – 9:00 AM", "9:00 – 11:00 AM", "11:00 AM – 1:00 PM", "1:00 – 3:00 PM", "3:00 – 5:00 PM", "5:00 – 7:00 PM"]

export const cargoTypes = ["Boxes & parcels", "Furniture", "Appliances", "Palletized freight", "Retail inventory", "Perishables", "Equipment & machinery", "Other"]

export const hubs = [
  { city: "Los Angeles", state: "CA", lanes: 42, pickup: "< 2 hrs" },
  { city: "San Francisco", state: "CA", lanes: 28, pickup: "< 3 hrs" },
  { city: "Seattle", state: "WA", lanes: 19, pickup: "< 3 hrs" },
  { city: "Phoenix", state: "AZ", lanes: 22, pickup: "< 3 hrs" },
  { city: "Salt Lake City", state: "UT", lanes: 14, pickup: "< 4 hrs" },
  { city: "Denver", state: "CO", lanes: 31, pickup: "< 2 hrs" },
  { city: "Dallas", state: "TX", lanes: 48, pickup: "< 2 hrs" },
  { city: "Houston", state: "TX", lanes: 36, pickup: "< 2 hrs" },
  { city: "Kansas City", state: "MO", lanes: 25, pickup: "< 3 hrs" },
  { city: "Minneapolis", state: "MN", lanes: 18, pickup: "< 4 hrs" },
  { city: "Chicago", state: "IL", lanes: 51, pickup: "< 2 hrs" },
  { city: "Nashville", state: "TN", lanes: 21, pickup: "< 3 hrs" },
  { city: "Atlanta", state: "GA", lanes: 39, pickup: "< 2 hrs" },
  { city: "Miami", state: "FL", lanes: 27, pickup: "< 3 hrs" },
  { city: "New York", state: "NY", lanes: 46, pickup: "< 2 hrs" },
  { city: "Boston", state: "MA", lanes: 17, pickup: "< 3 hrs" },
]

// first ZIP digit → nearest hub (approximate service regions)
export const zipRegions = {
  0: ["Boston", "MA", 0], 1: ["New York", "NY", 0], 2: ["Atlanta", "GA", 240], 3: ["Atlanta", "GA", 0], 4: ["Chicago", "IL", 180],
  5: ["Minneapolis", "MN", 0], 6: ["Kansas City", "MO", 0], 7: ["Dallas", "TX", 0], 8: ["Denver", "CO", 0], 9: ["Los Angeles", "CA", 0],
}
