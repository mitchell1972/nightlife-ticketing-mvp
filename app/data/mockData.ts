export interface Event {
  id: string;
  title: string;
  venue: string;
  venueId: string;
  date: string;
  time: string;
  price: number;
  category: 'club' | 'concert' | 'festival' | 'lounge';
  description: string;
  capacity: number;
  sold: number;
  featured: boolean;
  lineup: string[];
  location: string;
  gradient: string;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  capacity: number;
  rating: number;
  gradient: string;
}

export interface TicketType {
  id: string;
  name: string;
  label: string;
  priceMultiplier: number;
  description: string;
}

export interface PurchasedTicket {
  id: string;
  eventId: string;
  eventTitle: string;
  venue: string;
  date: string;
  time: string;
  ticketType: string;
  quantity: number;
  totalPrice: number;
  qrCode: string;
  gradient: string;
}

export const categories = [
  { id: 'all', label: 'All', icon: '✦' },
  { id: 'club', label: 'Clubs', icon: '♫' },
  { id: 'concert', label: 'Concerts', icon: '♪' },
  { id: 'festival', label: 'Festivals', icon: '★' },
  { id: 'lounge', label: 'Lounges', icon: '◆' },
] as const;

export const ticketTypes: TicketType[] = [
  { id: 'general', name: 'general', label: 'General Admission', priceMultiplier: 1, description: 'Standard entry to the event' },
  { id: 'vip', name: 'vip', label: 'VIP', priceMultiplier: 2.5, description: 'Priority entry, VIP area access, complimentary drink' },
  { id: 'backstage', name: 'backstage', label: 'Backstage Pass', priceMultiplier: 5, description: 'Full backstage access, meet & greet, exclusive merch' },
  { id: 'table', name: 'table', label: 'Table Service', priceMultiplier: 8, description: 'Reserved table for 6, bottle service, dedicated waitstaff' },
];

export const venues: Venue[] = [
  {
    id: 'v1',
    name: 'Neon Underground',
    address: '420 Sunset Blvd, Los Angeles, CA',
    capacity: 2000,
    rating: 4.8,
    gradient: 'from-violet-600 via-purple-600 to-indigo-700',
  },
  {
    id: 'v2',
    name: 'The Prism',
    address: '88 Collins St, Miami, FL',
    capacity: 3500,
    rating: 4.9,
    gradient: 'from-fuchsia-600 via-pink-600 to-rose-600',
  },
  {
    id: 'v3',
    name: 'Echo Chamber',
    address: '156 Broadway, New York, NY',
    capacity: 1500,
    rating: 4.7,
    gradient: 'from-cyan-600 via-teal-600 to-emerald-600',
  },
  {
    id: 'v4',
    name: 'Skyline Terrace',
    address: '900 Michigan Ave, Chicago, IL',
    capacity: 800,
    rating: 4.6,
    gradient: 'from-amber-500 via-orange-600 to-red-600',
  },
  {
    id: 'v5',
    name: 'Velvet Room',
    address: '222 Pike St, Seattle, WA',
    capacity: 600,
    rating: 4.5,
    gradient: 'from-rose-500 via-pink-600 to-fuchsia-700',
  },
];

export const events: Event[] = [
  {
    id: 'e1',
    title: 'Neon Dreams Festival',
    venue: 'Neon Underground',
    venueId: 'v1',
    date: '2026-04-18',
    time: '20:00',
    price: 85,
    category: 'festival',
    description: 'The biggest electronic music festival of the spring. Three stages, 20+ artists, and an immersive light show experience that will transport you to another dimension. Featuring world-class sound systems and production.',
    capacity: 2000,
    sold: 1750,
    featured: true,
    lineup: ['Aethon', 'Nova Pulse', 'DJ Cipher', 'Synthwave Collective', 'Luna Bass', 'Echo Drift'],
    location: 'Los Angeles',
    gradient: 'from-violet-600 via-fuchsia-500 to-cyan-400',
  },
  {
    id: 'e2',
    title: 'Midnight Mirage',
    venue: 'The Prism',
    venueId: 'v2',
    date: '2026-04-25',
    time: '22:00',
    price: 45,
    category: 'club',
    description: 'An exclusive night of deep house and techno in Miami\'s most prestigious underground venue. World-renowned DJs spinning until sunrise with a state-of-the-art Funktion-One sound system.',
    capacity: 3500,
    sold: 2800,
    featured: true,
    lineup: ['DJ Phantom', 'Velvet Groove', 'Bassline Betty'],
    location: 'Miami',
    gradient: 'from-pink-500 via-rose-500 to-orange-400',
  },
  {
    id: 'e3',
    title: 'Electric Horizon',
    venue: 'Echo Chamber',
    venueId: 'v3',
    date: '2026-05-02',
    time: '21:00',
    price: 65,
    category: 'concert',
    description: 'A live electronic concert experience featuring cutting-edge visual projections mapped across the entire venue. An evening of progressive electronic music that pushes boundaries.',
    capacity: 1500,
    sold: 900,
    featured: true,
    lineup: ['Horizon', 'Crystal Method', 'Neon Architects'],
    location: 'New York',
    gradient: 'from-cyan-400 via-blue-500 to-violet-600',
  },
  {
    id: 'e4',
    title: 'Velvet Nights',
    venue: 'Velvet Room',
    venueId: 'v5',
    date: '2026-04-12',
    time: '20:00',
    price: 35,
    category: 'lounge',
    description: 'An intimate evening of smooth jazz-infused electronic music. Craft cocktails, plush seating, and a curated sonic journey through ambient and downtempo soundscapes.',
    capacity: 600,
    sold: 420,
    featured: false,
    lineup: ['Smooth Operator', 'Ambient Dreams'],
    location: 'Seattle',
    gradient: 'from-rose-600 via-purple-600 to-indigo-700',
  },
  {
    id: 'e5',
    title: 'Bass Cathedral',
    venue: 'Neon Underground',
    venueId: 'v1',
    date: '2026-05-10',
    time: '22:00',
    price: 55,
    category: 'club',
    description: 'The heaviest bass music night in LA. Dubstep, drum & bass, and riddim collide in an underground cathedral of sound. Expect earth-shaking subs and relentless energy.',
    capacity: 2000,
    sold: 1200,
    featured: false,
    lineup: ['SubZero', 'Wrecking Crew', 'Bass Monk', 'Riddim Queen'],
    location: 'Los Angeles',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
  },
  {
    id: 'e6',
    title: 'Starlight Soiree',
    venue: 'Skyline Terrace',
    venueId: 'v4',
    date: '2026-05-16',
    time: '19:00',
    price: 75,
    category: 'lounge',
    description: 'A rooftop experience under the stars. Premium cocktails, gourmet bites, and a carefully curated soundtrack from Chicago\'s finest selectors. Dress code: upscale chic.',
    capacity: 800,
    sold: 650,
    featured: false,
    lineup: ['DJ Stellar', 'Rooftop Collective'],
    location: 'Chicago',
    gradient: 'from-amber-400 via-orange-500 to-rose-600',
  },
  {
    id: 'e7',
    title: 'Rave Revival',
    venue: 'The Prism',
    venueId: 'v2',
    date: '2026-05-23',
    time: '23:00',
    price: 40,
    category: 'club',
    description: 'A throwback to the golden era of rave culture. Classic trance, acid house, and hardcore anthems remixed for a new generation. Glow sticks and good vibes mandatory.',
    capacity: 3500,
    sold: 1500,
    featured: false,
    lineup: ['Acid Jack', 'Trance Master', 'Rave Spirit', 'Glow Kid'],
    location: 'Miami',
    gradient: 'from-yellow-400 via-lime-500 to-emerald-500',
  },
  {
    id: 'e8',
    title: 'Sonic Bloom',
    venue: 'Echo Chamber',
    venueId: 'v3',
    date: '2026-06-06',
    time: '20:00',
    price: 95,
    category: 'concert',
    description: 'An audiovisual masterpiece featuring a full orchestra merged with electronic production. A once-in-a-lifetime concert experience where classical meets the future of music.',
    capacity: 1500,
    sold: 1350,
    featured: true,
    lineup: ['Symphonic Pulse', 'Orchestral Glitch', 'Bloom Ensemble'],
    location: 'New York',
    gradient: 'from-fuchsia-500 via-violet-600 to-blue-600',
  },
  {
    id: 'e9',
    title: 'Afterglow',
    venue: 'Velvet Room',
    venueId: 'v5',
    date: '2026-06-13',
    time: '21:00',
    price: 30,
    category: 'lounge',
    description: 'Wind down with deep melodic house and organic electronica. A sensory journey through sound and light in an intimate setting. The perfect weekend escape.',
    capacity: 600,
    sold: 200,
    featured: false,
    lineup: ['Melodic Mind', 'Sunset Theory'],
    location: 'Seattle',
    gradient: 'from-indigo-500 via-purple-500 to-pink-500',
  },
  {
    id: 'e10',
    title: 'Prism Festival',
    venue: 'The Prism',
    venueId: 'v2',
    date: '2026-06-20',
    time: '16:00',
    price: 120,
    category: 'festival',
    description: 'Miami\'s premier multi-genre festival. From house to hip-hop, techno to trap — four stages of non-stop music from afternoon until dawn. Food trucks, art installations, and pure magic.',
    capacity: 3500,
    sold: 2100,
    featured: false,
    lineup: ['Prism All-Stars', 'Trap Nation', 'House Heads', 'Techno Titans', 'Vibe Check', 'Sunset Chasers'],
    location: 'Miami',
    gradient: 'from-red-500 via-pink-500 to-violet-600',
  },
];

export const purchasedTickets: PurchasedTicket[] = [
  {
    id: 't1',
    eventId: 'e1',
    eventTitle: 'Neon Dreams Festival',
    venue: 'Neon Underground',
    date: '2026-04-18',
    time: '20:00',
    ticketType: 'VIP',
    quantity: 2,
    totalPrice: 425,
    qrCode: 'NDF-2026-VIP-001',
    gradient: 'from-violet-600 via-fuchsia-500 to-cyan-400',
  },
  {
    id: 't2',
    eventId: 'e2',
    eventTitle: 'Midnight Mirage',
    venue: 'The Prism',
    date: '2026-04-25',
    time: '22:00',
    ticketType: 'General Admission',
    quantity: 1,
    totalPrice: 45,
    qrCode: 'MM-2026-GA-042',
    gradient: 'from-pink-500 via-rose-500 to-orange-400',
  },
  {
    id: 't3',
    eventId: 'e8',
    eventTitle: 'Sonic Bloom',
    venue: 'Echo Chamber',
    date: '2026-06-06',
    time: '20:00',
    ticketType: 'Table Service',
    quantity: 1,
    totalPrice: 760,
    qrCode: 'SB-2026-TBL-007',
    gradient: 'from-fuchsia-500 via-violet-600 to-blue-600',
  },
];

export function getEventById(id: string): Event | undefined {
  return events.find((e) => e.id === id);
}

export function getEventsByCategory(category: string): Event[] {
  if (category === 'all') return events;
  return events.filter((e) => e.category === category);
}

export function getFeaturedEvents(): Event[] {
  return events.filter((e) => e.featured);
}

export function searchEvents(query: string): Event[] {
  const q = query.toLowerCase();
  return events.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.lineup.some((a) => a.toLowerCase().includes(q))
  );
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  const h = parseInt(hours);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${minutes} ${ampm}`;
}

export function getAvailabilityPercent(event: Event): number {
  return Math.round((event.sold / event.capacity) * 100);
}
