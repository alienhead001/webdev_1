import {
  Flame, Leaf, Wifi, UtensilsCrossed, Mountain, Car,
  Camera, Music, ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const SITE_CONFIG = {
  name:      "Neelay's Nest",
  tagline:   "A luxury farmhouse retreat where every detail is nature, every moment is yours.",
  checkIn:   "2:00 PM",
  checkOut:  "11:00 AM",
};

export const CONTACT_INFO = {
  phone:     "+91 98765 43210",
  email:     "hello@neelaynest.com",
  address:   "Village Ambe, Mulshi Taluka, Pune District, Maharashtra 412108",
  instagram: "https://instagram.com/neelaynest",
  facebook:  "https://facebook.com/neelaynest",
  whatsapp:  "+919876543210",
};

export const NAV_LINKS = [
  { label: "Home",           href: "/" },
  { label: "Accommodations", href: "/accommodations" },
  { label: "Experiences",    href: "/experiences" },
  { label: "Gallery",        href: "/gallery" },
  { label: "Contact",        href: "/contact" },
];

export interface Room {
  id:        string;
  name:      string;
  type:      "Suite" | "Cottage" | "Villa";
  image:     string;
  occupancy: { min: number; max: number };
  area:      string;
  view:      string;
  inclusions: string[];
  slug:      string;
}

export const ROOMS: Room[] = [
  {
    id:        "meadow-suite",
    name:      "Meadow Suite",
    type:      "Suite",
    image:     "https://placehold.co/800x600/245227/faf7ed?text=Meadow+Suite",
    occupancy: { min: 2, max: 2 },
    area:      "480 sq ft",
    view:      "Meadow & mountain view",
    inclusions: ["Breakfast", "Evening tea", "Bonfire access", "Wi-Fi"],
    slug:      "meadow-suite",
  },
  {
    id:        "forest-cottage",
    name:      "Forest Cottage",
    type:      "Cottage",
    image:     "https://placehold.co/800x600/1e421f/faf7ed?text=Forest+Cottage",
    occupancy: { min: 2, max: 4 },
    area:      "620 sq ft",
    view:      "Forest canopy view",
    inclusions: ["Breakfast", "Lunch & dinner", "Bonfire access", "Wi-Fi", "Nature trail guide"],
    slug:      "forest-cottage",
  },
  {
    id:        "harvest-villa",
    name:      "Harvest Villa",
    type:      "Villa",
    image:     "https://placehold.co/800x600/0c1f0d/faf7ed?text=Harvest+Villa",
    occupancy: { min: 4, max: 8 },
    area:      "1,200 sq ft",
    view:      "360° landscape view",
    inclusions: ["All meals", "Private chef", "Bonfire", "Airport transfer", "Wi-Fi", "Dedicated concierge"],
    slug:      "harvest-villa",
  },
];

export interface Amenity {
  icon:  LucideIcon;
  label: string;
  desc:  string;
}

export const AMENITIES: Amenity[] = [
  { icon: Flame,           label: "Bonfire Pit",         desc: "Starlit evenings around the fire" },
  { icon: Leaf,            label: "Organic Garden",      desc: "Farm-to-table dining experience" },
  { icon: Wifi,            label: "High-Speed Wi-Fi",    desc: "Stay connected when you need to" },
  { icon: UtensilsCrossed, label: "Private Chef",        desc: "Curated meals on request" },
  { icon: Mountain,        label: "Nature Trails",       desc: "Guided hikes at sunrise" },
  { icon: Car,             label: "Airport Transfers",   desc: "Seamless arrival from the city" },
  { icon: Camera,          label: "Photography Spots",   desc: "Golden hour frames everywhere" },
  { icon: Music,           label: "Events & Gatherings", desc: "Corporate or intimate celebrations" },
  { icon: ShieldCheck,     label: "24/7 Concierge",      desc: "Your comfort, always attended to" },
];

export interface Activity {
  iconName?:    string;
  image?:       string;
  title:        string;
  description:  string;
  tag?:         string;
}

export const ON_PROPERTY_ACTIVITIES: Activity[] = [
  { iconName: "Flame",    title: "Bonfire Nights",   description: "Gather under the stars with chai and stories.", tag: "Nightly" },
  { iconName: "Leaf",     title: "Garden Walks",     description: "Tour our organic kitchen garden at sunrise.",   tag: "Free" },
  { iconName: "Camera",   title: "Photography",      description: "Sunrise golden hour guided shoots.",            tag: "On request" },
  { iconName: "ChefHat",  title: "Cooking Sessions", description: "Learn farm-to-table recipes with our chef.",    tag: "~1.5 hrs" },
];

export const NEARBY_EXCURSIONS: Activity[] = [
  { image: "https://placehold.co/800x600/245227/faf7ed?text=Sunrise+Trek",    title: "Sunrise Trek",  description: "8 km trail to the summit — a guide included.", tag: "~3 hrs" },
  { image: "https://placehold.co/800x600/1e421f/faf7ed?text=Bird+Watching",   title: "Bird Watching", description: "Over 60 endemic species spotted year-round.",  tag: "~2 hrs" },
  { image: "https://placehold.co/800x600/2d6630/faf7ed?text=Village+Walk",    title: "Village Walk",  description: "Local culture, crafts, and chai with farmers.", tag: "~2 hrs" },
];

export interface GalleryImage {
  src: string;
  alt: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { src: "https://placehold.co/800x600/245227/faf7ed?text=Gallery+1",   alt: "Morning mist over the meadow" },
  { src: "https://placehold.co/600x800/1e421f/faf7ed?text=Gallery+2",   alt: "The main farmhouse facade" },
  { src: "https://placehold.co/800x600/2d6630/faf7ed?text=Gallery+3",   alt: "Bonfire under the stars" },
  { src: "https://placehold.co/800x600/19371a/faf7ed?text=Gallery+4",   alt: "Organic garden at sunrise" },
  { src: "https://placehold.co/600x800/0c1f0d/faf7ed?text=Gallery+5",   alt: "Forest cottage interior" },
  { src: "https://placehold.co/800x600/245227/faf7ed?text=Gallery+6",   alt: "Valley view from the suite" },
  { src: "https://placehold.co/600x800/1e421f/faf7ed?text=Gallery+7",   alt: "Sunrise trek summit" },
  { src: "https://placehold.co/800x600/2d6630/faf7ed?text=Gallery+8",   alt: "Farm-to-table breakfast" },
  { src: "https://placehold.co/800x600/19371a/faf7ed?text=Gallery+9",   alt: "Bird watching trail" },
  { src: "https://placehold.co/600x800/0c1f0d/faf7ed?text=Gallery+10",  alt: "Harvest villa terrace" },
  { src: "https://placehold.co/800x600/245227/faf7ed?text=Gallery+11",  alt: "Village cultural walk" },
  { src: "https://placehold.co/800x600/2d6630/faf7ed?text=Gallery+12",  alt: "Golden hour photography" },
];

export interface Testimonial {
  quote:    string;
  name:     string;
  location: string;
  rating:   5;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:    "Neelay's Nest gave us exactly what we needed — total disconnection from the city chaos. The forest cottage is magical at dawn. We've already booked again.",
    name:     "Priya & Rohan Mehta",
    location: "Mumbai",
    rating:   5,
  },
  {
    quote:    "The attention to detail is extraordinary. From the organic breakfast to the bonfire sessions, every moment felt curated. This is luxury without pretense.",
    name:     "Arjun Sharma",
    location: "Pune",
    rating:   5,
  },
  {
    quote:    "We hosted our team retreat here and it exceeded every expectation. The concierge handled everything flawlessly. The Harvest Villa is worth every rupee.",
    name:     "Sneha Kulkarni",
    location: "Bangalore",
    rating:   5,
  },
];
