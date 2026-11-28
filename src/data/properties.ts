export interface Property {
  id: string;
  title: string;
  location: string;
  area: string;
  type: "Private Room with Ensuite" | "Entire House" | "Serviced Apartment" | "Shared House Ensuite";
  pricePerNight: number;
  pricePerWeek: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  parking: string;
  image: string;
  gallery: string[];
  features: string[];
  description: string;
  suitableFor: string[];
  distanceToKeySites: { name: string; time: string }[];
}

export const PROPERTIES: Property[] = [
  {
    id: "salford-quays-ensuite",
    title: "Comfortable Double Ensuite | Free Van Parking",
    location: "Salford Quays / MediaCityUK, Manchester",
    area: "Salford Quays",
    type: "Private Room with Ensuite",
    pricePerNight: 52,
    pricePerWeek: 364,
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    parking: "Free On-Site Gated Parking (Van friendly)",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
    ],
    features: [
      "Private Ensuite Shower Room",
      "High-Pressure Power Shower",
      "350Mbps Fibre Broadband",
      "Full Shared Kitchen & Dining",
      "Commercial Washing & Drying",
      "Cleaning Every 2 Days",
      "Self Keyless Check-In",
    ],
    description:
      "A spacious, quiet double ensuite room designed specifically for working professionals, engineers, and contractors. Located moments from MediaCityUK and the M602 motorway, featuring premium orthopaedic mattress, dedicated workstation desk, blackout blinds, and secure commercial van parking.",
    suitableFor: ["Contractors", "Engineers", "Media Professionals", "Project Workers"],
    distanceToKeySites: [
      { name: "MediaCityUK / BBC", time: "5 mins" },
      { name: "M602 Motorway Junction", time: "3 mins" },
      { name: "Trafford Park Industrial Zone", time: "8 mins" },
      { name: "Manchester City Centre", time: "12 mins" },
    ],
  },
  {
    id: "trafford-park-contractor-house",
    title: "Trafford Park 5-Bed Contractor House | Multi-Van Driveway",
    location: "Trafford Park / Urmston, Manchester",
    area: "Trafford",
    type: "Entire House",
    pricePerNight: 125,
    pricePerWeek: 875,
    bedrooms: 5,
    bathrooms: 3,
    maxGuests: 7,
    parking: "Private Driveway for 3 Commercial Vans",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1502005229762-ae1b46000216?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
    ],
    features: [
      "Entire 5-Bedroom Property",
      "3 Full Bathrooms (2 Ensuites)",
      "Huge Chef Kitchen + Air Fryer",
      "Double Washer & Tumble Dryer",
      "Secure Private Rear Yard for Equipment",
      "Weekly Linen & Towel Refresh",
      "Consolidated B2B Invoicing",
    ],
    description:
      "The premier accommodation choice for contractor crews, civil engineers, and construction teams working in Trafford Park and Greater Manchester. Features 5 separate bedrooms, generous communal lounge with Smart TV, fully equipped kitchen with dining table for 8, and secure parking for multiple work vans.",
    suitableFor: ["Contractor Teams", "Construction Crews", "Agency Bookings", "Project Managers"],
    distanceToKeySites: [
      { name: "Trafford Park Industrial Estate", time: "4 mins" },
      { name: "M60 Junction 9 & 10", time: "4 mins" },
      { name: "Trafford Centre", time: "6 mins" },
      { name: "Manchester Airport", time: "15 mins" },
    ],
  },
  {
    id: "castlefield-serviced-apartment",
    title: "City Centre & Castlefield 2-Bed Serviced Apartment",
    location: "Deansgate / Castlefield, Manchester",
    area: "City Centre",
    type: "Serviced Apartment",
    pricePerNight: 85,
    pricePerWeek: 595,
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    parking: "Secure Allocated Underground Parking",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7ede433c4ef3?auto=format&fit=crop&w=1000&q=80",
    ],
    features: [
      "2 Double Bedrooms with Wardrobes",
      "2 Luxury Bathrooms",
      "Open-Plan Lounge & Kitchen",
      "Dishwasher & Washing Machine",
      "Ultra-Fast 500Mbps Broadband",
      "Balcony with Canal Views",
      "Weekly Professional Housekeeping",
    ],
    description:
      "A stylish, high-spec modern serviced apartment ideal for consulting engineers, IT project contractors, and corporate relocations. Features two double bedrooms, sleek fitted kitchen, dedicated sit-stand desk setup, and tranquil canal views near Manchester's financial district.",
    suitableFor: ["Corporate Clients", "Consultants", "Healthcare Specialists", "Relocations"],
    distanceToKeySites: [
      { name: "Deansgate Station", time: "4 mins walk" },
      { name: "Spinningfields Business District", time: "8 mins walk" },
      { name: "Manchester Royal Infirmary", time: "10 mins drive" },
      { name: "M602 Access", time: "5 mins" },
    ],
  },
  {
    id: "old-trafford-ensuite-lodge",
    title: "Private Ensuite Room in Old Trafford | Free Parking",
    location: "Old Trafford / Stretford, Manchester",
    area: "Trafford",
    type: "Shared House Ensuite",
    pricePerNight: 48,
    pricePerWeek: 336,
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    parking: "Free Off-Street Parking",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
    ],
    features: [
      "Private Attached Ensuite",
      "Double Bed with Luxury Mattress",
      "High-Speed Wi-Fi & Work Desk",
      "Communal Kitchen Cleaned Every 2 Days",
      "Free Laundry Room Facilities",
      "Keyless Digital Door Entry",
      "All Utility Bills Included",
    ],
    description:
      "Clean, quiet, and reliable accommodation situated conveniently between Trafford Park and Manchester City Centre. Great transport connectivity via Metrolink, walking distance to local supermarkets, and off-street parking for commercial vehicles.",
    suitableFor: ["Contractors", "Tradesmen", "Site Supervisors", "Agency Workers"],
    distanceToKeySites: [
      { name: "Trafford Park", time: "5 mins" },
      { name: "Old Trafford Metrolink", time: "6 mins walk" },
      { name: "City Centre", time: "10 mins" },
      { name: "M60 Motorway", time: "7 mins" },
    ],
  },
  {
    id: "south-manchester-didsbury-suite",
    title: "South Manchester Executive Suite | Airport & Hospital Access",
    location: "Didsbury / Wythenshawe, South Manchester",
    area: "South Manchester",
    type: "Private Room with Ensuite",
    pricePerNight: 55,
    pricePerWeek: 385,
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    parking: "Free Private Parking",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
    ],
    features: [
      "Quiet Residential Cul-de-sac",
      "Large Private Ensuite",
      "Desk & Ergonomic Chair",
      "Superfast Wi-Fi",
      "Microwave & Fridge in Room",
      "Access to Main Kitchen",
      "Weekly Linen Change",
    ],
    description:
      "A peaceful retreat for healthcare professionals, NHS locums, airport staff, and aviation engineers. Located with swift access to Wythenshawe Hospital, Manchester Airport, and the M56 motorway.",
    suitableFor: ["NHS & Medical Staff", "Aviation & Airport Staff", "Visiting Engineers", "Corporate Guests"],
    distanceToKeySites: [
      { name: "Wythenshawe Hospital (NHS)", time: "6 mins" },
      { name: "Manchester Airport (MAN)", time: "9 mins" },
      { name: "M56 Motorway", time: "4 mins" },
      { name: "East Didsbury Train & Metro", time: "5 mins" },
    ],
  },
  {
    id: "etihad-east-manchester-house",
    title: "East Manchester 4-Bed House | Co-op Live & Etihad Campus",
    location: "Beswick / Etihad Campus, East Manchester",
    area: "East Manchester",
    type: "Entire House",
    pricePerNight: 110,
    pricePerWeek: 770,
    bedrooms: 4,
    bathrooms: 2,
    maxGuests: 6,
    parking: "Free On-Street & Driveway Parking",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1502005229762-ae1b46000216?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    ],
    features: [
      "Whole 4-Bedroom House",
      "2 Modern Bathrooms",
      "Fully Kitted Kitchen & Dining",
      "Smart 50-inch 4K TV with Netflix",
      "Weekly Housekeeping Included",
      "Keyless Digital Pad Check-In",
      "High Capacity Washer & Dryer",
    ],
    description:
      "Ideal for contractors working on stadium upgrades, entertainment venues, and major East Manchester construction schemes. Spacious layout with 4 private bedrooms, quiet neighborhood, fast M60 ring road access, and private secure parking.",
    suitableFor: ["Project Workers", "Events & AV Crew", "Construction Teams", "Companies"],
    distanceToKeySites: [
      { name: "Co-op Live & Etihad Stadium", time: "4 mins" },
      { name: "Manchester Piccadilly Station", time: "8 mins" },
      { name: "M60 Junction 23", time: "7 mins" },
      { name: "Asda Eastlands Supercentre", time: "3 mins" },
    ],
  },
];

export const WHO_ITS_FOR = [
  {
    id: "contractors",
    title: "Contractors & Trades Accommodation",
    badge: "Most Popular",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    shortDesc:
      "MKSO Properties offers comfortable, reliable accommodation tailored for contractors and trades — ideal for project work, extended stays, and site teams.",
    bulletPoints: [
      "Easy parking for work vans and tool safety",
      "Flexible weekly rolling extensions",
      "Flexible self check-in after late shifts",
      "Communal kitchen & on-site laundry",
    ],
  },
  {
    id: "engineers",
    title: "Engineers & Technicians Accommodation",
    badge: "Quiet & High-Speed",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    shortDesc:
      "Well-located, high-standard accommodation for technical engineers and specialists, combining peaceful rest, ergonomic workstations, and high-speed Wi-Fi.",
    bulletPoints: [
      "Superfast 350Mbps+ fibre broadband",
      "Dedicated desk and quiet environment",
      "Ensuite rooms with power showers",
      "Close to Manchester tech & industrial hubs",
    ],
  },
  {
    id: "project-workers",
    title: "Project & Site Workers Accommodation",
    badge: "Multi-Crew Rates",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    shortDesc:
      "Practical, affordable, and durable accommodation for infrastructure, construction, and plant shutdowns across Greater Manchester.",
    bulletPoints: [
      "Discounted group & long-stay rates",
      "Spacious houses sleeping 4 to 8 workers",
      "Regular cleaning every 2 days included",
      "No tenancy lock-ins or hidden utility fees",
    ],
  },
  {
    id: "company-agency",
    title: "Company & Agency Accommodation",
    badge: "B2B Billing",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
    shortDesc:
      "Reliable workforce housing solutions for corporate companies, recruitment agencies, and main contractors managing project personnel.",
    bulletPoints: [
      "Direct company accounts & 30-day invoicing",
      "Single consolidated VAT receipts",
      "Dedicated account manager (Direct with Kyle)",
      "Instant room replacement & flexibility",
    ],
  },
  {
    id: "medical-healthcare",
    title: "Medical & Healthcare Accommodation",
    badge: "NHS Friendly",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    shortDesc:
      "Quiet, sanitized, hassle-free accommodation for locum doctors, traveling nurses, and healthcare consultants near Manchester hospitals.",
    bulletPoints: [
      "Near Manchester Royal Infirmary & Salford Royal",
      "Blackout blinds for day sleeping after night shifts",
      "Sterile, hotel-grade cleanliness protocols",
      "Quiet residential settings with privacy",
    ],
  },
];
