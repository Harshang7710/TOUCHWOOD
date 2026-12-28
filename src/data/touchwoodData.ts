import suiteOriginalImg from '../assets/suite-original.jpg';

export const BRAND = {
  name: 'TOUCHWOOD',
  subtitle: 'Kitchens & Bedrooms',
  tagline: 'TOUCHING EVERY CORNER',
  subTagline: 'Where every detail touches perfection.',
  contactPerson: 'Miheer Patel',
  phoneDisplay: '07423 515262',
  phoneHref: 'tel:+447423515262',
  whatsappNumber: '447423515262',
  email: 'touchwoodkitchens1002@gmail.com',
  emailHref: 'mailto:touchwoodkitchens1002@gmail.com',
  instagramHandle: '@touchwood_kitchens_bedrooms06',
  instagramUrl:
    'https://www.instagram.com/touchwood_kitchens_bedrooms06/',
  location: 'Based in London · Working Across the UK',
  heroVideoUrl: '', // Drop in your MP4/WebM path e.g. '/videos/touchwood-kitchen-hero.mp4' when ready
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface CollectionItem {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  highlights: string[];
  timeline: string;
  featured?: boolean;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'bespoke-kitchens',
    index: '01',
    title: 'Bespoke Kitchens',
    eyebrow: 'The Heart of the Home',
    shortDesc:
      'Handleless architectural cabinetry, veined stone waterfall islands, and warm integrated lighting tailored to how you cook and gather.',
    fullDesc:
      'Every Touchwood kitchen is individually engineered around your architecture and daily rituals—combining precision soft-close hardware, seamless appliance integration, full-height larder solutions, and refined finishes built to endure decades.',
    image: './images/kitchen-cashmere.jpg',
    highlights: [
      'Handleless J-channel & classic in-frame profiles',
      'Calacatta quartz, porcelain & natural stone worktops',
      'Integrated warm 2700K task & ambient LED lighting',
      'Concealed pantries, spice pull-outs & corner carousels',
    ],
    timeline: '6–8 weeks from final sign-off',
    featured: true,
  },
  {
    id: 'fitted-wardrobes',
    index: '02',
    title: 'Fitted Wardrobes',
    eyebrow: 'Floor-to-Ceiling Serenity',
    shortDesc:
      'Seamless built-in and sloped loft wardrobes finished in calm matte lacquers, fluted timber accents, and slender brass pulls.',
    fullDesc:
      'Designed millimetre by millimetre from wall to wall and floor to ceiling, our fitted wardrobes eliminate wasted alcoves and awkward eaves—turning bedrooms and loft conversions into calm, uncluttered sanctuaries.',
    image: './images/fitted-wardrobes.jpg',
    highlights: [
      'Hinged, sliding & angled loft-eave cabinetry',
      'Bespoke internal rails, shoe tiers & soft-close drawers',
      'Integrated fluted headboards & floating bedside tables',
      'Soft sensor-activated interior LED illumination',
    ],
    timeline: '4–6 weeks from final sign-off',
  },
  {
    id: 'walk-in-dressing-rooms',
    index: '03',
    title: 'Walk-in Dressing Rooms',
    eyebrow: 'Private Boutique Living',
    shortDesc:
      'Smoked fluted glass displays, illuminated walnut shelving, and velvet-lined central islands crafted like a private atelier.',
    fullDesc:
      'Step into effortless mornings with a dressing room choreographed around your wardrobe. Glass-fronted display towers, watch and jewellery islands, leather trays, and warm concealed lighting transform everyday dressing into a ritual.',
    image: './images/walkin-dressing.jpg',
    highlights: [
      'Bronze-framed fluted & tinted glass display doors',
      'Central marble-topped jewellery & watch islands',
      'Custom handbag niches & angled illuminated shoe walls',
      'Concealed full-length mirrors & upholstered seating',
    ],
    timeline: '5–7 weeks from final sign-off',
  },
  {
    id: 'media-walls',
    index: '04',
    title: 'Media Walls',
    eyebrow: 'Architectural Living',
    shortDesc:
      'Sculptural entertainment walls pairing fluted walnut panelling, bookmatched stone surrounds, recessed lighting, and floating storage.',
    fullDesc:
      'Engineered to conceal every cable, console, and soundbar behind effortless joinery. Our bespoke media walls frame your television and linear fireplace with enduring natural textures and museum-soft evening illumination.',
    image: './images/media-wall.jpg',
    highlights: [
      'Bookmatched dark & pale marble fireplace surrounds',
      'Completely concealed wiring, ventilation & AV access',
      'Fluted walnut & oak acoustic timber panelling',
      'Floating soft-close cabinetry with backlit display niches',
    ],
    timeline: '3–5 weeks from final sign-off',
  },
  {
    id: 'home-offices',
    index: '05',
    title: 'Home Offices',
    eyebrow: 'Calm, Focused Workspaces',
    shortDesc:
      'Tailored executive desks, floor-to-ceiling library joinery, and discreet cable management designed for clarity and focus.',
    fullDesc:
      'Whether carving out a quiet alcove or transforming an entire study, our bespoke home offices balance architectural presence with everyday ergonomics—keeping work tools hidden while highlighting curated shelving and warm light.',
    image: './images/home-office.jpg',
    highlights: [
      'Integrated curved & straight timber desks to fit any wall',
      'Hidden power grommets, printer drawers & filing storage',
      'Backlit floor-to-ceiling bookcases & acoustic panelling',
      'Matched woodgrains that harmonise with your home',
    ],
    timeline: '4–5 weeks from final sign-off',
  },
  {
    id: 'bespoke-storage',
    index: '06',
    title: 'Bespoke Storage Solutions',
    eyebrow: 'Touching Every Corner',
    shortDesc:
      'Clever understair joinery, cloakroom benches, utility cabinetry, and alcove builds that turn overlooked spaces into design features.',
    fullDesc:
      'True luxury is effortless organisation. From precision-angled understair drawers and boot-room benches to hidden laundry cupboards, we design smart storage that blends invisibly into your home’s architecture.',
    image: './images/bespoke-storage.jpg',
    highlights: [
      'Angled understair pull-out drawers & recessed coat nooks',
      'Utility & boot rooms with durable moisture-resistant cores',
      'Living room alcove cabinets & floating sideboards',
      'Push-to-open minimalist fronts with 12-year hardware cover',
    ],
    timeline: '3–5 weeks from final sign-off',
  },
];

export interface MaterialSwatch {
  id: string;
  name: string;
  category: string;
  note: string;
  swatchStyle: string;
  textLight?: boolean;
}

export const MATERIALS: MaterialSwatch[] = [
  {
    id: 'obsidian',
    name: 'Obsidian Matte',
    category: 'Cabinetry',
    note: 'Velvet-touch anti-fingerprint deep charcoal lacquer',
    swatchStyle: 'linear-gradient(145deg, #242224 0%, #141214 100%)',
    textLight: true,
  },
  {
    id: 'cashmere',
    name: 'Warm Cashmere',
    category: 'Cabinetry',
    note: 'Soft taupe-greige satin finish for serene daylight spaces',
    swatchStyle: 'linear-gradient(145deg, #cfc5b8 0%, #b7ab9c 100%)',
  },
  {
    id: 'walnut',
    name: 'Smoked Walnut',
    category: 'Timber Veneer',
    note: 'Deep fluted grain with natural hand-oiled warmth',
    swatchStyle:
      'repeating-linear-gradient(90deg, #4b3123 0px, #4b3123 5px, #3b2419 5px, #3b2419 8px, #583a29 8px, #583a29 11px)',
    textLight: true,
  },
  {
    id: 'calacatta',
    name: 'Calacatta Quartz',
    category: 'Worktops',
    note: 'Luminous ivory stone with sweeping warm grey & gold veining',
    swatchStyle:
      'linear-gradient(128deg, #f3efe8 0%, #ebe5da 38%, #cfc7ba 44%, #f4f1ec 50%, #dfd7ca 74%, #f5f2ec 100%)',
  },
  {
    id: 'brass',
    name: 'Champagne Brass',
    category: 'Hardware',
    note: 'Brushed metallic J-channels, pulls & bronze trims',
    swatchStyle: 'linear-gradient(135deg, #d7bc80 0%, #b99755 50%, #9b7a3c 100%)',
  },
  {
    id: 'fluted-glass',
    name: 'Fluted Bronze Glass',
    category: 'Displays',
    note: 'Architectural ribbed glazing that softly diffuses warm LED light',
    swatchStyle:
      'repeating-linear-gradient(90deg, #3c342e 0px, #584c42 3px, #2b2420 6px)',
    textLight: true,
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Kitchens' | 'Bedrooms' | 'Living & Study';
  location: string;
  realBuild?: boolean;
  image: string;
  spec: string;
  description: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-obsidian-gold-island',
    title: 'Noir & Brushed Brass Kitchen',
    category: 'Kitchens',
    location: 'London',
    realBuild: true,
    image: './images/real-kitchen-island.jpg',
    spec: 'Handleless Matte Black · Calacatta Quartz Waterfall · 2700K LED',
    description:
      'Completed Touchwood installation pairing velvet-matte black cabinetry with brushed gold vertical accents, a full waterfall veined quartz peninsula, warm under-worktop LED glow, and amber glass globe lighting.',
  },
  {
    id: 'proj-obsidian-gold-hob',
    title: 'Bespoke Culinary Zone Detail',
    category: 'Kitchens',
    location: 'London',
    realBuild: true,
    image: './images/real-kitchen-corner.jpg',
    spec: 'Integrated Microwave & Gas Hob · Marble Upstand · Brass J-Channel',
    description:
      'A closer look at our completed London kitchen build—seamless marble splashback illuminated by recessed task lighting, crisp matte black doors, black swan-neck mixer tap, and precision brass channel handles.',
  },
  {
    id: 'proj-cashmere-townhouse',
    title: 'Cashmere & Fluted Walnut Kitchen',
    category: 'Kitchens',
    location: 'North London',
    image: './images/kitchen-cashmere.jpg',
    spec: 'Warm Cashmere Satin · Smoked Glass Displays · Fluted Island',
    description:
      'An expansive open-plan family kitchen uniting muted greige cabinetry, bronze-framed illuminated glassware towers, and a sculptural fluted oak island beneath warm brass pendants.',
  },
  {
    id: 'proj-master-wardrobes',
    title: 'Serene Master Suite & Wardrobes',
    category: 'Bedrooms',
    location: 'West London',
    image: './images/fitted-wardrobes.jpg',
    spec: 'Floor-to-Ceiling Matte Doors · Fluted Headboard · Walnut Slats',
    description:
      'Bespoke twin full-height wardrobes framing a tall upholstered fluted headboard washed in concealed cove lighting and suspended globe bedside lamps.',
  },
  {
    id: 'proj-boutique-dressing',
    title: 'Smoked Glass Walk-in Dressing Room',
    category: 'Bedrooms',
    location: 'Surrey',
    image: './images/walkin-dressing.jpg',
    spec: 'Fluted Bronze Glass · Velvet Watch Island · Warm Rail Lighting',
    description:
      'A serene private dressing suite finished in dark smoked walnut with a glass-topped marble jewellery island and linear warm shelf lighting on every tier.',
  },
  {
    id: 'proj-marble-media-wall',
    title: 'Bookmatched Marble Media Wall',
    category: 'Living & Study',
    location: 'Hertfordshire',
    image: './images/media-wall.jpg',
    spec: 'Dark Veined Marble · Fluted Walnut · Linear Flame Fireplace',
    description:
      'A commanding focal wall integrating recessed bronze-lit sculpture alcoves, completely hidden AV wiring, and floating matte charcoal storage cabinetry.',
  },
  {
    id: 'proj-executive-study',
    title: 'Fitted Smoked-Oak Home Office',
    category: 'Living & Study',
    location: 'London',
    image: './images/home-office.jpg',
    spec: 'Matte Anthracite & Oak · Integrated Desk · Backlit Library',
    description:
      'Floor-to-ceiling study joinery combining calm closed filing storage with warm backlit display shelving and a sculptural curved walnut executive desk.',
  },
  {
    id: 'proj-understair-hallway',
    title: 'Architectural Understair Storage',
    category: 'Living & Study',
    location: 'Essex',
    image: './images/bespoke-storage.jpg',
    spec: 'Push-to-Open Greige · Recessed Walnut Bench · Concealed Shoe Care',
    description:
      'Making every millimetre beneath a floating oak staircase work seamlessly—pairing hidden coat and shoe drawers with an illuminated walnut seating nook.',
  },
];

export interface BeforeAfterItem {
  id: string;
  label: string;
  title: string;
  location: string;
  beforeImage: string;
  afterImage: string;
  duration: string;
  summary: string;
  changes: string[];
}

export const BEFORE_AFTER_PAIRS: BeforeAfterItem[] = [
  {
    id: 'ba-kitchen',
    label: 'Kitchen Transformation',
    title: 'From Dated Honey Oak to Obsidian & Calacatta',
    location: 'London Family Home',
    beforeImage: './images/before-kitchen.jpg',
    afterImage: './images/after-kitchen.jpg',
    duration: 'Completed in 7 weeks',
    summary:
      'Keeping the exact structural footprint while elevating every surface, light line, and storage detail—re-imagined with full-height handleless joinery, marble waterfall edges, and layered warm illumination.',
    changes: [
      'Replaced tired oak doors with floor-to-ceiling matte obsidian cabinetry',
      'Added full-height Calacatta marble waterfall peninsula & splashback',
      'Installed recessed 2700K LED strips under worktops & overhead units',
      'Upgraded hardware to brushed champagne brass channels & soft-close runners',
    ],
  },
  {
    id: 'ba-bedroom',
    label: 'Bedroom Suite',
    title: 'From Blank Magnolia Wall to Bespoke Sanctuary',
    location: 'West London Residence',
    beforeImage: suiteOriginalImg,
    afterImage: './images/fitted-wardrobes.jpg',
    duration: 'Completed in 4 weeks',
    summary:
      'A single freestanding wardrobe gave way to floor-to-ceiling tailored storage, warm vertical walnut panelling, integrated floating nightstands, and an upholstered fluted headboard bathed in cove lighting.',
    changes: [
      'Built wall-to-wall, floor-to-ceiling matte cashmere fitted wardrobes',
      'Introduced warm vertical walnut slat panelling with hidden LED wash',
      'Added custom full-height fluted headboard & floating walnut bedside tables',
      'Upgraded lighting with sculptural suspended opal globe pendants',
    ],
  },
];

export const DESIGN_PROCESS = [
  {
    step: '01',
    title: 'Free Home Design Visit',
    timing: 'Within 24 Hours',
    description:
      'We visit your home anywhere in London or across the UK to take precise laser measurements, understand how you live, and discuss layouts and finishes—completely free and no-obligation.',
  },
  {
    step: '02',
    title: '3D Design to Reality',
    timing: 'Visual Clarity First',
    description:
      'Experience lifelike 3D visuals of your kitchen, bedroom, or living space alongside physical swatches for cabinetry, stone worktops, veneers, glass, and brushed hardware.',
  },
  {
    step: '03',
    title: 'Precision Bespoke Craft',
    timing: 'Made to Measure',
    description:
      'Every cabinet, drawer box, fluted panel, and storage fitting is crafted to the exact millimetre using durable moisture-resistant cores and precision soft-close European mechanisms.',
  },
  {
    step: '04',
    title: 'Master Installation & Care',
    timing: '12-Year Guarantee',
    description:
      'Our expert fitting team manages every detail cleanly and respectfully—finishing with a thorough walk-through, 24×7 support, and our 12-year mechanism guarantee.',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    quote:
      'From the very first home visit, Miheer listened carefully to how our family actually uses the kitchen. Seeing the 3D design turn into our matte black and marble space—right down to the warm LED lighting—exceeded every expectation.',
    author: 'Priya & Rohan S.',
    location: 'North London',
    project: 'Bespoke Kitchen',
    note: 'Sample review — replace with verified client quote',
  },
  {
    id: 'rev-2',
    quote:
      'We had an awkward loft bedroom where standard furniture simply never fitted. Touchwood crafted floor-to-ceiling wardrobes into every angle cleanly, with silent soft-close drawers and zero mess left behind.',
    author: 'Daniela & James H.',
    location: 'Surrey',
    project: 'Fitted Wardrobes',
    note: 'Sample review — replace with verified client quote',
  },
  {
    id: 'rev-3',
    quote:
      'Our fluted walnut media wall and home office completely transformed the ground floor. Every cable is hidden, the finishes align perfectly, and the team checked back after handover to ensure everything felt flawless.',
    author: 'Arjun & Meera K.',
    location: 'West London',
    project: 'Media Wall & Home Office',
    note: 'Sample review — replace with verified client quote',
  },
];

export const FAQS = [
  {
    q: 'What is included in the Free Home Design Visit?',
    a: 'We visit your property (often within 24 hours across London and surrounding areas), take full room measurements, listen to your brief, bring finish ideas, and follow up with tailored 3D design concepts and a transparent, no-obligation quotation.',
  },
  {
    q: 'What does the 12-Year Mechanism Guarantee cover?',
    a: 'Every moving mechanism we supply and install—including soft-close hinges, heavy-duty drawer runners, pull-out pantry frames, corner carousels, and wardrobe lift systems—is backed for 12 years against mechanical fault for complete peace of mind.',
  },
  {
    q: 'Do you only work in London?',
    a: 'We are based in London and proudly work across the UK. Share your postcode when requesting a visit or WhatsApp message and we will confirm our earliest availability for your area.',
  },
  {
    q: 'Can you design multiple rooms with matching finishes?',
    a: 'Yes. Because we handle kitchens, fitted wardrobes, walk-in dressing rooms, media walls, home offices, and bespoke storage under one roof, we can carry cohesive timbers, matte lacquers, stone, and brass accents right through your home.',
  },
  {
    q: 'How long does a typical project take from design to installation?',
    a: 'Depending on room complexity and stone fabrication, bespoke wardrobes, media walls, and home offices typically take 3–6 weeks from sign-off, while full bespoke kitchens usually complete in 6–8 weeks.',
  },
];
