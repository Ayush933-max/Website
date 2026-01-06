import { Language, Destination, Review, BlogPost, Translation, Experience } from './types';

export const TEXTS: Translation = {
  heroTitle: {
    en: "Madagascar: Untamed. Unfiltered. Unforgettable.",
    fr: "Madagascar: Indomptée. Sans filtre. Inoubliable.",
    de: "Madagaskar: Ungezähmt. Ungefiltert. Unvergesslich."
  },
  heroSubtitle: {
    en: "Experience the Eighth Continent through curated, ultra-private journeys.",
    fr: "Découvrez le huitième continent à travers des voyages ultra-privés et organisés.",
    de: "Erleben Sie den achten Kontinent durch kuratierte, ultraprivate Reisen."
  },
  ctaBook: {
    en: "Plan Your Journey",
    fr: "Planifiez Votre Voyage",
    de: "Planen Sie Ihre Reise"
  },
  ctaContact: {
    en: "Concierge",
    fr: "Conciergerie",
    de: "Concierge"
  },
  aboutTitle: {
    en: "Our Heritage",
    fr: "Notre Héritage",
    de: "Unser Erbe"
  },
  aboutText: {
    en: "We bridge the gap between raw adventure and refined comfort, while preserving the delicate pulse of Malagasy biodiversity. Our mission is to reveal the true magic of the Red Island through sustainable luxury.",
    fr: "Nous comblons le fossé entre l'aventure brute et le confort raffiné, tout en préservant le pouls délicat de la biodiversité malgache.",
    de: "Wir überbrücken die Lücke zwischen rohem Abenteuer und raffiniertem Komfort und bewahren dabei den zarten Puls der biologischen Vielfalt Madagaskars."
  },
  aiFeatureTitle: {
    en: "AI Trip Planner",
    fr: "Planificateur IA",
    de: "KI-Reiseplaner"
  },
  aiFeatureDesc: {
    en: "Not sure where to start? Ask our AI concierge to build your perfect itinerary.",
    fr: "Vous ne savez pas par où commencer ? Demandez à notre concierge IA de créer votre itinéraire parfait.",
    de: "Nicht sicher, wo Sie anfangen sollen? Bitten Sie unseren KI-Concierge, Ihre perfekte Reiseroute zu erstellen."
  }
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'wildlife',
    title: { en: 'Wildlife Encounters', fr: 'Rencontres Sauvages', de: 'Wildtierbegegnungen' },
    description: { en: 'Face-to-face with lemurs and chameleons.', fr: 'Face-à-face avec lémuriens et caméléons.', de: 'Auge in Auge mit Lemuren.' },
    image: 'https://picsum.photos/600/800?random=101'
  },
  {
    id: 'coastal',
    title: { en: 'Coastal Escapes', fr: 'Évasions Côtières', de: 'Küstenfluchten' },
    description: { en: 'Pristine waters of the Indian Ocean.', fr: 'Eaux cristallines de l\'Océan Indien.', de: 'Kristallklares Wasser.' },
    image: 'https://picsum.photos/600/800?random=102'
  },
  {
    id: 'aerial',
    title: { en: 'Aerial Safaris', fr: 'Safaris Aériens', de: 'Luftsafaris' },
    description: { en: 'Witness the landscape from above.', fr: 'Témoin du paysage vu d\'en haut.', de: 'Die Landschaft von oben.' },
    image: 'https://picsum.photos/600/800?random=103'
  },
  {
    id: 'culture',
    title: { en: 'Cultural Immersion', fr: 'Immersion Culturelle', de: 'Kulturelle Immersion' },
    description: { en: 'Connect with the soul of the island.', fr: 'Connectez-vous à l\'âme de l\'île.', de: 'Verbinden Sie sich mit der Seele.' },
    image: 'https://picsum.photos/600/800?random=104'
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'nosy-be',
    name: 'Nosy Be',
    shortDesc: { en: 'The Perfume Island', fr: "L'Île aux Parfums", de: 'Die Parfüminsel' },
    fullDesc: { en: 'Home to Ylang-Ylang plantations and world-class diving. Experience private yacht charters and seasonal whale shark encounters.', fr: 'Abritant des plantations d\'Ylang-Ylang et une plongée de classe mondiale.', de: 'Heimat von Ylang-Ylang-Plantagen und Weltklasse-Tauchen.' },
    image: 'https://picsum.photos/800/600?random=1',
    activities: ['Yachting', 'Diving', 'Luxury'],
    duration: '5-7 Days',
    priceRange: '$$$$',
    coordinates: { x: 75, y: 10 }
  },
  {
    id: 'tsingy',
    name: 'Tsingy de Bemaraha',
    shortDesc: { en: 'Walking on Needles', fr: 'Marcher sur des Aiguilles', de: 'Auf Nadeln Gehen' },
    fullDesc: { en: 'A UNESCO site of dramatic limestone formations. Accessible via helicopter transfers for private canopy walks.', fr: 'Un site UNESCO de formations calcaires spectaculaires.', de: 'Ein UNESCO-Weltkulturerbe mit dramatischen Kalksteinformationen.' },
    image: 'https://picsum.photos/800/600?random=2',
    activities: ['Helicopter', 'Hiking', 'Nature'],
    duration: '3-4 Days',
    priceRange: '$$$$',
    coordinates: { x: 30, y: 45 }
  },
  {
    id: 'isalo',
    name: 'Isalo National Park',
    shortDesc: { en: 'The Jurassic Highland', fr: 'Les Hautes Terres Jurassiques', de: 'Das Jurassische Hochland' },
    fullDesc: { en: 'Sandstone canyons, oasis pools, and sunset sundowners on the rocks. The perfect blend of rugged terrain and luxury lodges.', fr: 'Canyons de grès, piscines oasis et couchers de soleil sur les rochers.', de: 'Sandsteinschluchten, Oasenbecken und Sonnenuntergänge.' },
    image: 'https://picsum.photos/800/600?random=6',
    activities: ['Hiking', 'Wellness', 'Sunset'],
    duration: '3 Days',
    priceRange: '$$$',
    coordinates: { x: 40, y: 70 }
  },
  {
    id: 'sainte-marie',
    name: 'Île Sainte-Marie',
    shortDesc: { en: 'The Pirate Retreat', fr: 'Le Repaire des Pirates', de: 'Der Piraten-Rückzugsort' },
    fullDesc: { en: 'A sanctuary for humpback whales and history lovers. Stay in boutique eco-lodges accessible only by boat.', fr: 'Un sanctuaire pour les baleines à bosse et les amateurs d\'histoire.', de: 'Ein Zufluchtsort für Buckelwale und Geschichtsliebhaber.' },
    image: 'https://picsum.photos/800/600?random=4',
    activities: ['Whales', 'History', 'Beach'],
    duration: '4-6 Days',
    priceRange: '$$$',
    coordinates: { x: 80, y: 30 }
  }
];

export const REVIEWS: Review[] = [
  { id: 1, name: "Eleanor R.", rating: 5, text: "The definition of quiet luxury. Every detail was handled with precision.", image: "https://picsum.photos/100/100?random=10" },
  { id: 2, name: "Jean-Pierre L.", rating: 5, text: "Un voyage inoubliable. Les lodges étaient sublimes.", image: "https://picsum.photos/100/100?random=11" },
  { id: 3, name: "Markus H.", rating: 5, text: "Authentic yet comfortable. The perfect balance.", image: "https://picsum.photos/100/100?random=12" }
];

export const BLOG_POSTS: BlogPost[] = [
  { id: 1, title: "The Luxury of Disconnecting", summary: "Why Madagascar is the ultimate digital detox destination for the modern executive.", date: "Nov 12, 2023", image: "https://picsum.photos/600/400?random=20" },
  { id: 2, title: "Gourmet Guide: Vanilla & Cacao", summary: "Exploring the flavors of the north with private plantation tours.", date: "Oct 28, 2023", image: "https://picsum.photos/600/400?random=21" },
  { id: 3, title: "Saving the Lemurs", summary: "How your luxury visit directly contributes to Andasibe reforestation efforts.", date: "Sep 15, 2023", image: "https://picsum.photos/600/400?random=22" }
];
