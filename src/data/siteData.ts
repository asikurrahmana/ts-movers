export interface ServiceItem {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "International" | "Specialty & Storage";
  tagline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  longOverview: string[];
  idealFor: string[];
  specs: { label: string; value: string }[];
  serviceSteps: { title: string; detail: string }[];
  serviceFaqs: { question: string; answer: string }[];
  image: string;
  iconName: "Home" | "Route" | "Globe" | "Palette" | "Building2" | "Warehouse";
  highlights: string[];
  startingFrom: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  route: string;
  moveType: "Local" | "Long-Distance" | "International" | "Commercial";
  rating: number;
  date: string;
  quote: string;
  verifiedSource: "Google" | "Trustpilot" | "BBB";
}

export interface HubLocation {
  city: string;
  region: string;
  address: string;
  phone: string;
  hours: string;
  isFlagship?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  name: "TS Movers",
  tagline: "White-Glove Relocation, Perfected.",
  phone: "+1 (800) 555-0194",
  phoneHref: "tel:+18005550194",
  email: "concierge@tsmovers.com",
  usdot: "USDOT #3849201",
  mc: "MC-1420892",
  hours: "Mon – Sat: 7:00 AM – 8:00 PM EST",
  founded: "2012",
};

export const TRUST_STATS = [
  { value: "18,500+", label: "White-Glove Relocations" },
  { value: "99.6%", label: "Damage-Free Delivery Rate" },
  { value: "4.9 / 5", label: "Verified Client Rating" },
  { value: "50 States", label: "& 40+ Global Destinations" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "local-residential",
    title: "Luxury Local Moving",
    category: "Residential",
    tagline: "Seamless intra-city transitions for residences & penthouses.",
    description:
      "Tailored door-to-door residential relocation with custom floor protection, wardrobe boxes, and dedicated move coordinators who manage building COI requirements effortlessly.",
    seoTitle: "Luxury Local Moving Services | White-Glove Residential Movers | TS Movers",
    seoDescription:
      "Hire TS Movers for stress-free local residential moving in NYC, LA, Miami & Chicago. Full COI management, floor protection, and binding flat-rate quotes.",
    longOverview: [
      "Relocating within the same metropolitan area—whether across Manhattan, Beverly Hills, Brickell, or Lincoln Park—requires precision coordination with building management, strict elevator windows, and meticulous protection for high-end finishes. TS Movers delivers white-glove local moving engineered specifically for luxury residences, townhomes, and high-rise condominiums.",
      "Unlike conventional hourly movers who rush through hallways or tack on surprise stair and fuel fees, our full-time, background-checked specialists arrive with Masonite floor runners, neoprene banister guards, and custom wardrobe cartons. Every piece of furniture is wrapped in quilted moving blankets and shrink-wrap before leaving your residence.",
      "From issuing customized Certificates of Insurance (COI) to your condo board to reassembling designer beds and positioning rugs to your exact floorplan, your dedicated Move Director oversees every detail so you can settle into your new home the same evening."
    ],
    idealFor: [
      "High-rise penthouses & doorman condominiums requiring COI",
      "Historic brownstones & multi-story luxury townhomes",
      "Families seeking same-day packing, moving & bed setup",
      "Interior designers coordinating white-glove residential installs"
    ],
    specs: [
      { label: "Service Radius", value: "Up to 100 Miles (Metro Hubs)" },
      { label: "Crew Size", value: "2 to 6 Full-Time Specialists" },
      { label: "Pricing Model", value: "Binding Flat-Rate or Transparent Hourly" },
      { label: "Building Compliance", value: "Same-Day COI & Elevator Prep" }
    ],
    serviceSteps: [
      { title: "Virtual or On-Site Walkthrough", detail: "We assess inventory, elevator access, and parking logistics to lock in your written flat-rate estimate." },
      { title: "COI & Building Coordination", detail: "Our concierge desk submits customized Certificates of Insurance to both origin and destination management." },
      { title: "White-Glove Wrap & Load", detail: "Crews lay floor/wall protection, pad all furniture, and load our air-ride box trucks systematically." },
      { title: "Precision Placement & Setup", detail: "We reassemble beds and tables, place boxes by room label, and remove 100% of wrapping debris." }
    ],
    serviceFaqs: [
      { question: "How quickly can TS Movers issue a Certificate of Insurance (COI)?", answer: "We typically issue customized COIs within 2 business hours of booking, listing your exact building management entity and additional insured wording." },
      { question: "Are wardrobe boxes and floor protection included in local moves?", answer: "Yes. Every local move includes complimentary use of wardrobe cartons, quilted furniture pads, and full floor/doorframe protection." },
      { question: "Do you move on weekends or after-hours?", answer: "Yes, we operate Monday through Saturday with flexible morning and afternoon windows, plus special Sunday scheduling upon request." }
    ],
    image: "/images/hero-luxury-move.jpg",
    iconName: "Home",
    highlights: [
      "Full building Certificate of Insurance (COI) handling",
      "Floor, doorframe & elevator padding included",
      "Uniformed, background-checked full-time crews",
      "Furniture disassembly & precision reassembly",
    ],
    startingFrom: "$690",
  },
  {
    id: "long-distance",
    title: "Long-Distance Interstate",
    category: "Residential",
    tagline: "Dedicated GPS-tracked air-ride trucks coast to coast.",
    description:
      "Binding flat-rate pricing with guaranteed pickup and delivery windows. Your belongings never change trucks—enjoy direct dedicated transit across all 50 US states.",
    seoTitle: "Long-Distance Interstate Movers | Coast-to-Coast Relocation | TS Movers",
    seoDescription:
      "Trusted US interstate moving company offering dedicated GPS-tracked air-ride trucks, guaranteed delivery dates, and binding flat-rate quotes across all 50 states.",
    longOverview: [
      "A cross-country or interstate move shouldn't mean handing your household over to an unvetted broker or waiting three weeks while your furniture is transferred between warehouses. TS Movers operates our own late-model, pneumatic air-ride interstate fleet—meaning your belongings stay on one dedicated truck from pickup to delivery.",
      "We provide written Binding Flat-Rate Estimates based on your confirmed inventory and mileage. Once locked in, your price never increases due to traffic, fuel fluctuations, or weigh-station delays. Every interstate shipment includes live GPS tracking and proactive milestone updates from your dedicated Move Director.",
      "Whether you are relocating from New York to Miami, Los Angeles to Austin, or Chicago to Seattle, our interstate specialists handle full-home packing, custom crating for fragile heirlooms, and white-glove room-by-room placement upon arrival."
    ],
    idealFor: [
      "Coast-to-coast family & executive home relocations",
      "Clients requiring guaranteed, exact-date delivery windows",
      "High-value households avoiding multi-stop consolidated freight",
      "Seasonal snowbird moves (e.g., Northeast to Florida)"
    ],
    specs: [
      { label: "Coverage Area", value: "All 50 Continental & US States" },
      { label: "Transit Method", value: "Dedicated Air-Ride Fleet (No Transfers)" },
      { label: "Tracking", value: "24/7 Live GPS & Coordinator Updates" },
      { label: "Authority", value: "USDOT #3849201 | MC-1420892" }
    ],
    serviceSteps: [
      { title: "Inventory & Binding Quote", detail: "Complete a 15-minute video survey to receive a guaranteed flat-rate interstate contract." },
      { title: "Export-Grade Packing", detail: "Our crew packs fragile dishware, art, and furniture using double-walled cartons and heavy-duty blankets." },
      { title: "Direct GPS-Tracked Transit", detail: "Your dedicated truck travels directly along your route with real-time milestone notifications." },
      { title: "Scheduled White-Glove Delivery", detail: "We arrive within your guaranteed window, reassemble all furniture, and haul away all packing materials." }
    ],
    serviceFaqs: [
      { question: "Will my belongings be mixed with another family's move?", answer: "With our Dedicated Express option, your shipment has exclusive use of the truck and travels directly to your new home without stops or warehouse transfers." },
      { question: "How long does a coast-to-coast move take?", answer: "Dedicated coast-to-coast shipments (e.g., NY to LA) typically arrive in 5 to 7 days, while regional interstate corridors (e.g., NY to Miami) take 2 to 4 days." },
      { question: "What valuation coverage is available for interstate moves?", answer: "We offer Full Value Replacement Protection up to $10M alongside standard federally mandated coverage." }
    ],
    image: "/images/fleet-highway.jpg",
    iconName: "Route",
    highlights: [
      "Binding flat-rate quotes with zero hidden fees",
      "Dedicated truck option with live GPS tracking",
      "Guaranteed delivery dates & proactive updates",
      "Climate-protected air-ride suspension fleet",
    ],
    startingFrom: "$2,450",
  },
  {
    id: "international-relocation",
    title: "International Relocation",
    category: "International",
    tagline: "Air & sea freight with full customs brokerage worldwide.",
    description:
      "End-to-end global moving to Europe, the UK, Asia, and the Middle East. We handle export wrapping, ISPM-15 certified crating, customs clearance, and destination white-glove delivery.",
    seoTitle: "International Moving & Global Freight Services | TS Movers",
    seoDescription:
      "Seamless international relocation via air and ocean freight to 40+ countries. Export crating, customs clearance, and door-to-door white-glove delivery.",
    longOverview: [
      "Moving overseas involves complex maritime logistics, strict customs regulations, and multi-week ocean or air transit. TS Movers simplifies international relocation into a single, seamless door-to-door experience across 40+ countries in Europe, the UK, Asia-Pacific, Canada, and the Middle East.",
      "Our export-certified packing crews use moisture-barrier wraps, acid-free archival paper, and ISPM-15 heat-treated timber crates engineered to withstand international port handling. We offer both exclusive Full Container Load (FCL 20ft/40ft) ocean shipping and priority Air Freight for urgent essentials.",
      "Behind the scenes, our licensed customs brokerage team prepares your packing manifests, diplomatic or work-visa exemptions, and marine all-risk insurance—ensuring smooth port clearance and white-glove unpacking at your overseas residence."
    ],
    idealFor: [
      "Corporate executives & diplomats transferring abroad",
      "Families relocating to London, Zurich, Dubai, Singapore, or Toronto",
      "Dual-mode shipments (air freight essentials + ocean container)",
      "Estates requiring ISPM-15 certified custom wood crating"
    ],
    specs: [
      { label: "Global Reach", value: "40+ Countries (UK, EU, UAE, APAC)" },
      { label: "Freight Modes", value: "FCL/LCL Ocean & Priority Air Cargo" },
      { label: "Customs", value: "Full Export/Import Brokerage Included" },
      { label: "Crating Standard", value: "ISPM-15 Certified Timber" }
    ],
    serviceSteps: [
      { title: "Global Logistics Planning", detail: "We determine optimal air vs. sea freight timelines and review destination country customs rules." },
      { title: "Export-Grade Wrapping & Crating", detail: "Items are wrapped in multi-layer moisture barriers and barcoded for international manifests." },
      { title: "Port & Customs Clearance", detail: "Our brokerage team manages bills of lading, customs inspections, and port release." },
      { title: "Overseas White-Glove Delivery", detail: "Our vetted global destination partner delivers, unpacks, and removes all crating debris." }
    ],
    serviceFaqs: [
      { question: "Should I choose Air Freight or Ocean Container shipping?", answer: "Ocean FCL/LCL is most cost-effective for full households (4–8 weeks transit), while Air Freight delivers priority wardrobe and work essentials in 5–10 days." },
      { question: "Do you handle customs paperwork and duties?", answer: "Yes. Your International Move Coordinator prepares all export manifests, customs declarations, and guides you through duty-free personal effects exemptions." },
      { question: "Is marine insurance available?", answer: "Yes, we strongly recommend our All-Risk Marine Transit Coverage, which protects your shipment from origin packing through final overseas placement." }
    ],
    image: "/images/international-storage.jpg",
    iconName: "Globe",
    highlights: [
      "Air freight & exclusive FCL/LCL ocean containers",
      "Dedicated customs clearance & documentation",
      "FIDI-aligned global destination partner network",
      "Marine all-risk comprehensive transit coverage",
    ],
    startingFrom: "$4,800",
  },
  {
    id: "white-glove-art",
    title: "Fine Art, Piano & Antiques",
    category: "Specialty & Storage",
    tagline: "Museum-grade custom crating for irreplaceable pieces.",
    description:
      "Specialized handling for grand pianos, fine art collections, wine cellars, and designer sculptures. Every item receives custom-milled wood crating and acid-free archival wrapping.",
    seoTitle: "Fine Art, Piano & Antique Movers | Custom Crating | TS Movers",
    seoDescription:
      "Museum-grade fine art, grand piano, and antique moving services. Custom wood crating, climate-stable transit, and white-glove installation.",
    longOverview: [
      "Irreplaceable fine art, Steinway grand pianos, crystal chandeliers, and heirloom antiques cannot be moved with standard cardboard boxes and moving blankets. TS Movers' Specialty Division employs trained art handlers and master carpenters who craft bespoke protection for high-value collections.",
      "Every canvas, sculpture, and marble slab is wrapped in acid-free glassine and archival tissue before being secured inside custom-milled, foam-lined timber crates. For grand pianos, we utilize heavy-duty skid boards, climate-insulated padding, and specialized hoisting equipment when stairways are tight.",
      "Whether transporting a single gallery piece across town or relocating an entire private collection coast-to-coast, our air-ride, climate-stable vehicles ensure zero vibration shock and museum-standard care."
    ],
    idealFor: [
      "Private art collectors, galleries & auction house deliveries",
      "Grand & baby grand piano relocations",
      "Antique furniture, marble tables & crystal chandeliers",
      "Temperature-sensitive private wine collections"
    ],
    specs: [
      { label: "Crating", value: "Custom On-Site Wood & Foam-Lined Crates" },
      { label: "Materials", value: "Acid-Free Glassine & Archival Tissue" },
      { label: "Transit", value: "Air-Ride Climate-Stable Vehicles" },
      { label: "Coverage", value: "High-Value Fine Art Valuation Available" }
    ],
    serviceSteps: [
      { title: "Condition & Dimension Audit", detail: "We measure each artwork, piano, or chandelier and photograph existing condition." },
      { title: "Custom Crate Fabrication", detail: "Our carpenters build shock-absorbent, museum-grade crates tailored to exact dimensions." },
      { title: "Rigging & Climate Transit", detail: "Specialists safely rig, load, and transport pieces in air-ride, temperature-controlled trucks." },
      { title: "Uncrating & Placement", detail: "We uncrate on-site, position pieces precisely, and remove all timber crating." }
    ],
    serviceFaqs: [
      { question: "Can you crate oversized paintings or sculptures on-site?", answer: "Yes, our specialty carpenters bring custom-cut materials to fabricate museum-grade crates directly at your residence or gallery." },
      { question: "Do you move concert and baby grand pianos?", answer: "Yes. We disassemble the legs and lyre, wrap the body in heavy quilted padding, secure it to a piano skid board, and reassemble it at your destination." },
      { question: "How do you protect marble and glass tabletops?", answer: "All natural stone and glass tops are wrapped in corner-guarded foam and transported vertically inside custom A-frame crates." }
    ],
    image: "/images/white-glove-packing.jpg",
    iconName: "Palette",
    highlights: [
      "Custom on-site wood crating & shock-absorbent foam",
      "Acid-free archival tissue & climate-stable transit",
      "Grand piano skid boards & hoisting specialists",
      "High-value fine art valuation coverage options",
    ],
    startingFrom: "$850",
  },
  {
    id: "corporate-office",
    title: "Corporate & Office Relocation",
    category: "Commercial",
    tagline: "Zero-downtime executive & enterprise transitions.",
    description:
      "After-hours and weekend commercial relocations engineered to keep your business running. Includes IT server disconnect/reconnect, modular furniture installation, and asset tagging.",
    seoTitle: "Corporate & Commercial Office Movers | Zero-Downtime | TS Movers",
    seoDescription:
      "Executive commercial and office relocation services. Weekend & overnight moving, IT server migration, and dedicated project management.",
    longOverview: [
      "Every hour of operational downtime costs your business momentum and revenue. TS Movers' Commercial Division executes seamless office, medical suite, and corporate headquarters relocations—scheduled exclusively around your business hours, including overnight and weekend transitions.",
      "We assign a dedicated Commercial Project Manager who creates a color-coded floorplan matrix, coordinates building freight elevators, and oversees anti-static IT packing for monitors, workstations, and server racks. Every asset is barcoded and placed at its exact destination desk.",
      "From 15-person boutique law firms to 200+ workstation FinTech offices, our crews deliver Monday-morning readiness so your team can plug in and work without interruption."
    ],
    idealFor: [
      "Corporate headquarters, law firms & financial offices",
      "Tech startups & FinTech teams requiring IT server migration",
      "Medical, dental & architectural studio relocations",
      "Executive employee residential relocation programs"
    ],
    specs: [
      { label: "Scheduling", value: "Overnight, Weekend & Phased Moves" },
      { label: "IT Handling", value: "Anti-Static Crates & Server Rack Care" },
      { label: "Compliance", value: "Commercial COI & Union/Non-Union" },
      { label: "Project Lead", value: "Dedicated Commercial Move Manager" }
    ],
    serviceSteps: [
      { title: "Floorplan & IT Audit", detail: "We map every workstation, conference room, and server rack to your new office layout." },
      { title: "Color-Coded Asset Tagging", detail: "Employees receive eco-friendly e-crates and color-coded labels for effortless organization." },
      { title: "After-Hours Execution", detail: "Our commercial crew moves furniture, IT gear, and files overnight or over the weekend." },
      { title: "Monday-Morning Readiness", detail: "Workstations are positioned, conference tables assembled, and e-crates collected post-move." }
    ],
    serviceFaqs: [
      { question: "Can TS Movers relocate our office over a single weekend?", answer: "Yes. Most 20-to-150 workstation offices are relocated between Friday evening and Sunday afternoon so your team is operational Monday at 8:30 AM." },
      { question: "How do you protect computers and server racks?", answer: "We use anti-static bubble sleeves, padded IT rolling bins, and shock-absorbing server carts." },
      { question: "Do you provide commercial Certificates of Insurance?", answer: "Yes, we issue multi-million-dollar commercial COIs tailored to both your old and new Class-A office towers." }
    ],
    image: "/images/fleet-highway.jpg",
    iconName: "Building2",
    highlights: [
      "Weekend & overnight zero-downtime scheduling",
      "Anti-static IT, workstation & server migration",
      "Dedicated project manager & floorplan mapping",
      "Executive employee relocation packages",
    ],
    startingFrom: "$1,800",
  },
  {
    id: "climate-storage",
    title: "Climate-Controlled Vault Storage",
    category: "Specialty & Storage",
    tagline: "24/7 monitored private vaults with digital inventory.",
    description:
      "Short-term and long-term storage in humidity-regulated, 24/7 biometrically secured facilities. View your photographed inventory online and request on-demand item delivery anytime.",
    seoTitle: "Climate-Controlled Vault Storage | Secure Moving & Storage | TS Movers",
    seoDescription:
      "Private climate-controlled storage vaults in NYC, LA, Miami & Chicago. 24/7 biometric security, digital photo inventory, and concierge delivery.",
    longOverview: [
      "Whether your new residence is undergoing renovation, closing dates don't align, or you are staging a home for sale, TS Movers provides museum-grade private vault storage across our New York, Los Angeles, Miami, and Chicago hubs.",
      "Unlike public self-storage units exposed to temperature swings and pest risks, our sealed wooden vaults are housed inside 24/7 biometrically secured, climate-regulated facilities maintained between 65°F and 72°F year-round. Every item is wrapped in quilted pads and logged with a digital photographic inventory.",
      "Need a single armchair, seasonal wardrobe, or box of files delivered back to your home? Simply request it through your Move Director for white-glove on-demand retrieval."
    ],
    idealFor: [
      "Homeowners bridging gaps between closing & move-in dates",
      "Interior designers storing curated furniture for upcoming installs",
      "Long-term luxury estate & fine art preservation",
      "Home staging & renovation decluttering"
    ],
    specs: [
      { label: "Climate Control", value: "65°F–72°F Temp & Humidity Regulated" },
      { label: "Security", value: "24/7 CCTV, Fire Suppression & Biometrics" },
      { label: "Inventory", value: "Digital Photo-Verified Item Portal" },
      { label: "Terms", value: "Flexible Month-to-Month Concierge" }
    ],
    serviceSteps: [
      { title: "White-Glove Pickup", detail: "Our crew wraps and pads every item at your residence and loads it directly for vaulting." },
      { title: "Digital Photo Logging", detail: "Each piece is barcoded and photographed so you have a clear visual record." },
      { title: "Sealed Climate Vaulting", detail: "Your belongings rest inside private, humidity-controlled vaults under 24/7 monitoring." },
      { title: "On-Demand Delivery", detail: "Whenever you're ready, we deliver individual items or your entire vault back to your home." }
    ],
    serviceFaqs: [
      { question: "Is there a minimum storage term?", answer: "We offer flexible month-to-month storage with no long-term lock-in contracts." },
      { question: "Can I retrieve just one or two items from my vault?", answer: "Yes. With our digital inventory, you can request white-glove delivery of specific items anytime with 48 hours notice." },
      { question: "Are your storage facilities insured and fire-protected?", answer: "Yes, all TS Movers facilities feature UL-listed fire suppression, 24/7 central station alarms, and optional full-value storage coverage." }
    ],
    image: "/images/international-storage.jpg",
    iconName: "Warehouse",
    highlights: [
      "65°F–72°F temperature & humidity regulation",
      "24/7 CCTV, fire suppression & biometric access",
      "Photographic digital inventory portal",
      "Flexible month-to-month terms with concierge retrieval",
    ],
    startingFrom: "$195/mo",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Concierge Assessment",
    description:
      "Receive a transparent, binding flat-rate estimate via our instant calculator or a 15-minute virtual walkthrough with your dedicated Move Director.",
  },
  {
    step: "02",
    title: "White-Glove Preparation",
    description:
      "Our uniformed specialists arrive with museum-grade packing materials, wardrobe cartons, and custom wood crates—protecting every floor, wall, and heirloom.",
  },
  {
    step: "03",
    title: "GPS-Tracked Transit",
    description:
      "Your shipment travels aboard our modern air-ride fleet or global freight network with real-time milestone alerts and direct coordinator communication.",
  },
  {
    step: "04",
    title: "Precision Placement",
    description:
      "We unpack, reassemble furniture to your exact room layout, remove 100% of packing debris, and complete a final white-glove inspection with you.",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Eleanor Vance",
    role: "Managing Partner, Architecture",
    route: "Manhattan, NY → Coral Gables, FL",
    moveType: "Long-Distance",
    rating: 5,
    date: "November 2026",
    quote:
      "TS Movers handled our 4-bedroom penthouse move and 14 framed gallery pieces without a single scratch. The binding quote matched the final invoice to the penny, and their crew was astonishingly polite.",
    verifiedSource: "Google",
  },
  {
    id: "rev-2",
    name: "Marcus & Sophia Chen",
    role: "Tech Executive & Physician",
    route: "San Francisco, CA → London, UK",
    moveType: "International",
    rating: 5,
    date: "October 2026",
    quote:
      "Moving overseas felt overwhelming until our TS Movers coordinator took over customs, air-freight essentials, and our sea container. Everything arrived in Kensington ahead of schedule.",
    verifiedSource: "Trustpilot",
  },
  {
    id: "rev-3",
    name: "David Lindqvist",
    role: "VP of Operations, FinTech",
    route: "Midtown NYC → Hudson Yards, NY",
    moveType: "Commercial",
    rating: 5,
    date: "September 2026",
    quote:
      "They relocated 120 workstations, conference suites, and our server racks over a single weekend. Monday morning at 8:30 AM, our entire team plugged in and worked without a hitch.",
    verifiedSource: "Google",
  },
  {
    id: "rev-4",
    name: "Claire Beaumont",
    role: "Interior Designer",
    route: "Beverly Hills, CA → Santa Barbara, CA",
    moveType: "Local",
    rating: 5,
    date: "October 2026",
    quote:
      "I recommend TS Movers to all my residential design clients. Their white-glove packing for custom Italian lighting and marble dining tables is genuinely unmatched.",
    verifiedSource: "BBB",
  },
  {
    id: "rev-5",
    name: "Jonathan Hale",
    role: "Private Wealth Advisor",
    route: "Chicago, IL → Austin, TX",
    moveType: "Long-Distance",
    rating: 5,
    date: "August 2026",
    quote:
      "Zero surprise fees, live GPS updates on our dedicated truck, and the crew even set up our Steinway baby grand and home office before hauling away every single box.",
    verifiedSource: "Trustpilot",
  },
  {
    id: "rev-6",
    name: "Amira Al-Mansoor",
    role: "Diplomatic Envoy",
    route: "Washington, D.C. → Zurich, CH",
    moveType: "International",
    rating: 5,
    date: "July 2026",
    quote:
      "Impeccable discretion and precision. From custom wooden crates for antique rugs to seamless Swiss customs clearance, TS Movers sets the gold standard.",
    verifiedSource: "Google",
  },
];

export const HUB_LOCATIONS: HubLocation[] = [
  {
    city: "New York",
    region: "East Coast Flagship",
    address: "450 Park Avenue South, Suite 1200, New York, NY 10016",
    phone: "+1 (212) 555-0148",
    hours: "Mon–Sat: 7:00 AM – 8:00 PM EST",
    isFlagship: true,
  },
  {
    city: "Los Angeles",
    region: "West Coast Hub",
    address: "1901 Avenue of the Stars, Suite 400, Los Angeles, CA 90067",
    phone: "+1 (310) 555-0192",
    hours: "Mon–Sat: 7:00 AM – 8:00 PM PST",
  },
  {
    city: "Miami",
    region: "Southeast & International Port",
    address: "801 Brickell Avenue, Floor 9, Miami, FL 33131",
    phone: "+1 (305) 555-0176",
    hours: "Mon–Sat: 7:30 AM – 7:30 PM EST",
  },
  {
    city: "Chicago",
    region: "Midwest Logistics Center",
    address: "233 S Wacker Drive, Suite 2100, Chicago, IL 60606",
    phone: "+1 (312) 555-0163",
    hours: "Mon–Sat: 7:00 AM – 7:00 PM CST",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Are TS Movers estimates truly binding with no hidden fees?",
    answer:
      "Yes. Once we confirm your inventory and access details, we issue a written Flat-Rate Binding Estimate. There are never surprise charges for stairs, long carries, fuel surcharges, or blankets—everything is itemized upfront.",
  },
  {
    question: "How far in advance should I book my local or interstate move?",
    answer:
      "For local moves, we recommend booking 2–3 weeks ahead. For long-distance interstate or international relocations, 4–6 weeks ensures your preferred dedicated truck or container dates. Last-minute executive moves can often be accommodated within 72 hours.",
  },
  {
    question: "What valuation and insurance protection options do you offer?",
    answer:
      "Every shipment includes federally mandated Basic Released Value Protection at no cost, and we strongly recommend upgrading to our Full Value Replacement Protection or All-Risk Marine Insurance for international moves.",
  },
  {
    question: "Do you handle Certificate of Insurance (COI) for luxury high-rises?",
    answer:
      "Absolutely. Our concierge team coordinates directly with both origin and destination building management offices to issue customized COIs and reserve service elevators well ahead of moving day.",
  },
  {
    question: "Can TS Movers pack, store, and ship fine art or grand pianos?",
    answer:
      "Yes. Our specialty division builds custom ISPM-15 wood crates on-site for fine art, chandeliers, sculptures, and pianos, and offers climate-controlled vault storage if your new residence isn't ready yet.",
  },
];
