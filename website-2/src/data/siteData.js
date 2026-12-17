export const siteData = {
  name: "Sand Studio",
  descriptor: "INTERIOR DESIGN STUDIO",
  parentBrand: "A venture by Spaces & Dimension",
  parentUrl: "https://spacesanddimension.com",
  location: "Kozhikode, Kerala, India",
  email: "hello@sandstudio.in",
  phones: ["+91 98470 00000", "+91 495 243 0000"],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Works", href: "/works" },
    { label: "Services", href: "/services" },
    { label: "Studio", href: "/studio" },
    { label: "Clients & Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ],
  heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90",
};

export const services = [
  {
    no: "01",
    title: "Residential & Villa Interiors",
    description: "Bespoke luxury interiors for private residences, villas, and apartments. Tailored space planning, modular kitchens, custom woodwork, lighting, and curated styling.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85",
  },
  {
    no: "02",
    title: "Commercial & Retail Spaces",
    description: "Inspiring, functional offices, retail showrooms, boutique cafes, and commercial spaces designed to maximize efficiency and brand identity.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=85",
  },
  {
    no: "03",
    title: "Space Planning & 3D Design",
    description: "Detailed space layout planning, material selection, moodboards, architectural lighting design, and photorealistic 3D visualization prior to execution.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=85",
  },
  {
    no: "04",
    title: "Turnkey Execution & Site Supervision",
    description: "End-to-end project management, site supervision, custom carpentry, civil works, procurement, and handover with uncompromising craftsmanship.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=85",
  },
];

export const projects = [
  { title: "Luxury Villa, Kozhikode", category: "Residential Villas", type: "Residential / Turnkey Execution", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" },
  { title: "Waterfront Residence, Kochi", category: "Apartments", type: "Residential / Interior Architecture", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85" },
  { title: "Modern Apartment, Bengaluru", category: "Apartments", type: "Residential / Bespoke Interior", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" },
  { title: "Heritage Courtyard Home, Malappuram", category: "Residential Villas", type: "Residential / Turnkey Interior", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85" },
  { title: "Executive Workspace, Kozhikode", category: "Commercial & Retail", type: "Commercial / Office Design", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85" },
  { title: "Coastal Residence, Ernakulam", category: "Apartments", type: "Residential / Turnkey Execution", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" },
];

export const reviews = [
  { type: "Residential Villas", tag: "RESIDENTIAL VILLA", quote: "Consistent quality, exceptional craftsmanship, and seamless turnkey execution on our villa. The team brought our dream home to life with utmost care.", name: "Rajesh Kumar", place: "Courtyard Villa, Kozhikode", image: projects[0].image },
  { type: "Apartments", tag: "APARTMENT INTERIOR", quote: "Transforming our apartment into a serene, light-filled home was effortless with Sand Studio. Outstanding attention to spatial flow and custom woodwork.", name: "Dr. Sneha Menon", place: "Waterfront Apartment, Kochi", image: projects[1].image },
  { type: "Residential Villas", tag: "RESIDENTIAL VILLA", quote: "Professional, transparent with budgets, and truly bespoke. The team understood our lifestyle and translated it into every corner of our home.", name: "Arjun Nair", place: "Modern Residence, Bengaluru", image: projects[2].image },
  { type: "Residential Villas", tag: "RESIDENTIAL VILLA", quote: "From initial concepts to execution, their dedication to craftsmanship was stellar. A masterpiece of natural materials and lighting.", name: "Villa Homeowner", place: "Calicut (Private Client)", image: projects[3].image },
  { type: "Apartments", tag: "RESIDENTIAL VILLA", quote: "Sand Studio managed everything end-to-end. Our family is delighted with the functional layouts and warm aesthetic.", name: "Faisal & Family", place: "Contemporary Home, Malappuram", image: projects[5].image },
  { type: "Commercial & Retail", tag: "COMMERCIAL SPACE", quote: "A fantastic partner for our boutique. They created a functional, beautiful space that our customers love.", name: "Retail Founder", place: "Boutique Studio, Kochi", image: projects[4].image },
];
