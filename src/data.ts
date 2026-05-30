/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VillaProperty, AmenityItem, GalleryImage, Review, Attraction, FaqItem } from './types';

export const villasData: VillaProperty[] = [
  {
    id: "4bhk",
    name: "The Meadow Villa",
    bhk: "4 BHK",
    tagline: "Serenity meets design under open skies.",
    description: "An elegant, light-filled sanctuary featuring an expansive poolside deck, warm wooden accents, and rolling private lawns perfect for intimate family gatherings.",
    bedrooms: 4,
    bathrooms: 4,
    guests: "Up to 12 guests",
    sqft: "~3,000 sq ft",
    amenities: ["Pool", "AC", "WiFi", "Caretaker", "Parking", "Kitchen"],
    gradient: "linear-gradient(135deg, #1B3A2D 0%, #4A7C59 50%, #B8882A 100%)",
  },
  {
    id: "5bhk",
    name: "The Garden Villa",
    bhk: "5 BHK",
    tagline: "Our signature property overlooking forest trails.",
    description: "A gorgeous luxury villa layout with a state-of-the-art climate-controlled swimming pool, double-height living room, private bar counter, and manicured terrace gardens.",
    bedrooms: 5,
    bathrooms: 5,
    guests: "Up to 15 guests",
    sqft: "~4,500 sq ft",
    isPopular: true,
    amenities: ["Pool", "AC", "WiFi", "Caretaker", "Parking", "Kitchen"],
    gradient: "linear-gradient(135deg, #4A7C59 0%, #204D39 40%, #8B5E3C 100%)",
  },
  {
    id: "6bhk",
    name: "The Estate Villa",
    bhk: "6 BHK",
    tagline: "The pinnacle of private Sahyadri luxury.",
    description: "Our grandest estate designed for massive family reunions, corporate milestones, or luxury retreats. Sprawling balconies, grand sunken sit-outs, and unparalleled mountain views.",
    bedrooms: 6,
    bathrooms: 6,
    guests: "Up to 20+ guests",
    sqft: "~6,200 sq ft",
    amenities: ["Pool", "AC", "WiFi", "Caretaker", "Parking", "Kitchen"],
    gradient: "linear-gradient(135deg, #1B3A2D 0%, #8B5E3C 50%, #D4AA50 100%)",
  },
];

export const amenitiesData: AmenityItem[] = [
  { icon: "🏊", title: "Private Swimming Pool", description: "Exclusively yours, no sharing" },
  { icon: "🍖", title: "BBQ & Bonfire Setup", description: "Pre-arranged on request" },
  { icon: "🧑‍🍳", title: "Cook / Chef on Request", description: "Fresh homemade meals" },
  { icon: "📶", title: "High-Speed WiFi", description: "Uninterrupted connectivity" },
  { icon: "❄️", title: "Fully Air-Conditioned", description: "All bedrooms & living areas" },
  { icon: "🚗", title: "Free Private Parking", description: "Space for 4–6 vehicles" },
  { icon: "🎮", title: "Indoor Games", description: "Carrom, cards & more" },
  { icon: "🌄", title: "Mountain / Valley Views", description: "Wake up to the Sahyadris" },
  { icon: "🔌", title: "24/7 Power Backup", description: "Never an interruption" },
  { icon: "🍳", title: "Equipped Kitchen", description: "Cook your own meals too" },
  { icon: "🛁", title: "Geysers & Hot Water", description: "Every bathroom, always ready" },
  { icon: "🎵", title: "Music System", description: "Set the mood" },
  { icon: "🛡️", title: "Gated & Secure", description: "Fully private property" },
  { icon: "🧹", title: "Daily Housekeeping", description: "Every morning, pristine" },
  { icon: "🧑‍⚕️", title: "Doctor on Call", description: "Your safety, our priority" },
  { icon: "☀️", title: "Outdoor Lawn & Garden", description: "Open-air lounging space" },
];

export const useCasesData = [
  {
    icon: "🎂",
    title: "Birthday Celebrations",
    description: "Surprise parties, pool gatherings, BBQ nights — make their day truly unforgettable.",
  },
  {
    icon: "💑",
    title: "Anniversary & Romance",
    description: "Private dinners, moonlit pool evenings, and absolute seclusion for two.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family Vacations",
    description: "Spacious rooms, safe grounds, and enough space for every generation.",
  },
  {
    icon: "🧑‍💼",
    title: "Corporate Retreats",
    description: "Team offsites, strategy sessions, and team bonding in nature's embrace.",
  },
  {
    icon: "🥂",
    title: "Friend Getaways",
    description: "Weekend escapes, pool parties, late nights, and mountain mornings.",
  },
  {
    icon: "🧘",
    title: "Wellness & Rejuvenation",
    description: "Quiet, clean air, open lawns, and a pace that lets you truly breathe.",
  },
];

export const galleryImagesData: GalleryImage[] = [
  {
    id: 1,
    tag: "Pool",
    title: "Signature Infinity Pool",
    gradient: "linear-gradient(135deg, #1d4330 0%, #4a8060 50%, #d5ab56 100%)",
    aspect: "landscape",
  },
  {
    id: 2,
    tag: "Exterior",
    title: "Bungalow Facade at Sunset",
    gradient: "linear-gradient(135deg, #3d2314 0%, #85532f 50%, #173b2a 100%)",
    aspect: "portrait",
  },
  {
    id: 3,
    tag: "Bedrooms",
    title: "Master Suite with Mountain View",
    gradient: "linear-gradient(135deg, #FAF7F2 0%, #e2dac9 50%, #8a5a3a 100%)",
    aspect: "landscape",
  },
  {
    id: 4,
    tag: "Living Area",
    title: "Double-Height Lounge",
    gradient: "linear-gradient(135deg, #1b3d2b 0%, #4a7558 50%, #f4eee2 100%)",
    aspect: "square",
  },
  {
    id: 5,
    tag: "Views",
    title: "Misty Sahyadri Valleys",
    gradient: "linear-gradient(135deg, #153225 0%, #588767 50%, #e0ebd9 100%)",
    aspect: "portrait",
  },
  {
    id: 6,
    tag: "Celebrations",
    title: "Lawn BBQ & Bonfire Setup",
    gradient: "linear-gradient(135deg, #240a02 0%, #822e11 50%, #cfa04c 100%)",
    aspect: "landscape",
  },
  {
    id: 7,
    tag: "Exterior",
    title: "Evening Lawn & Gated Entrance",
    gradient: "linear-gradient(135deg, #10261c 0%, #3a6b4e 70%, #dcaa45 100%)",
    aspect: "square",
  },
  {
    id: 8,
    tag: "Pool",
    title: "Deck Loungers & Floating Trays",
    gradient: "linear-gradient(135deg, #0e2920 0%, #3c7d5c 50%, #2cb6e0 100%)",
    aspect: "portrait",
  },
  {
    id: 9,
    tag: "Bedrooms",
    title: "Cozy Loft Bedroom",
    gradient: "linear-gradient(135deg, #362215 0%, #7d5236 60%, #e8dec9 100%)",
    aspect: "landscape",
  },
  {
    id: 10,
    tag: "Living Area",
    title: "Gourmet Kitchen & Dining Table",
    gradient: "linear-gradient(135deg, #1A3A2D 0%, #9E7D43 50%, #FAF7F2 100%)",
    aspect: "landscape",
  },
  {
    id: 11,
    tag: "Views",
    title: "Golden Hour Mountain Ridge",
    gradient: "linear-gradient(135deg, #7c4819 0%, #c49231 60%, #153a25 100%)",
    aspect: "landscape",
  },
  {
    id: 12,
    tag: "Celebrations",
    title: "Luxury Birthday Dining",
    gradient: "linear-gradient(135deg, #320f2b 0%, #b8882a 50%, #e8f0e4 100%)",
    aspect: "portrait",
  }
];

export const reviewsData: Review[] = [
  {
    id: 1,
    rating: 4.2,
    stars: 5,
    text: "An absolutely stunning property. The pool was pristine, the caretaker made us feel so at home. We celebrated my mother's 60th birthday here — we'll remember it forever.",
    author: "Priya S., Mumbai",
    details: "Family of 12 · December",
  },
  {
    id: 2,
    rating: 4.2,
    stars: 5,
    text: "The vibe is unbeatable. Green hills, quiet mornings, and a staff that anticipated every need. Came for a friend's trip and already planning to return.",
    author: "Rahul M., Pune",
    details: "Group of 10 · October",
  },
  {
    id: 3,
    rating: 4.2,
    stars: 5,
    text: "Booked the 6BHK for a corporate offsite. The space was perfect — everyone had room to breathe and we got so much done. Excellent value for a group booking.",
    author: "Anjali T., Mumbai",
    details: "Corporate Group · February",
  },
  {
    id: 4,
    rating: 4.2,
    stars: 5,
    text: "Very clean, well-maintained property. The caretaker was responsive and the mountain view from the lawn is something you simply cannot get enough of.",
    author: "Vikram D., Pune",
    details: "Family · August",
  },
  {
    id: 5,
    rating: 4.2,
    stars: 5,
    text: "The BBQ setup was a highlight! The team arranged everything perfectly. The pool is private and the rooms are spacious and airy. Highly recommended.",
    author: "Sneha K., Mumbai",
    details: "Friends · November",
  }
];

export const attractionsData: Attraction[] = [
  { icon: "🏔️", name: "Tiger Point", distance: "~20 min drive" },
  { icon: "💧", name: "Kune Waterfalls", distance: "~15 min drive" },
  { icon: "🏛️", name: "Bhaja Caves", distance: "~10 min drive" },
  { icon: "🚉", name: "Malavali Station", distance: "~5 min drive" },
  { icon: "🌊", name: "Pawna Lake", distance: "~35 min drive" },
  { icon: "🎢", name: "Wet N Joy Waterpark", distance: "~20 min drive" },
  { icon: "🧘", name: "Kaivalyadham Ashram", distance: "~5 min drive" },
  { icon: "✈️", name: "Pune Airport", distance: "~70 min drive" },
];

export const faqsData: FaqItem[] = [
  {
    id: "faq-1",
    question: "What are check-in and check-out times?",
    answer: "Check-in is from 12:00 PM and check-out is by 11:00 AM. Early check-in and late check-out may be available on request subject to availability.",
  },
  {
    id: "faq-2",
    question: "Is a caretaker present throughout our stay?",
    answer: "Yes, a dedicated caretaker is available on-site from 8 AM to 10 PM daily. For late-night emergencies, a emergency contact number is always provided.",
  },
  {
    id: "faq-3",
    question: "Can we arrange a cook or homemade meals?",
    answer: "Absolutely. A professional cook can be arranged on request for an additional charge. Please inform us in advance so we can plan your meals and customize your menu.",
  },
  {
    id: "faq-4",
    question: "Is the swimming pool exclusive to our group?",
    answer: "Yes, the swimming pool is completely private to your booking party. No other groups or guests share any part of the villa or grounds during your stay.",
  },
  {
    id: "faq-5",
    question: "Can we host a birthday party or celebration?",
    answer: "Yes! We regularly host family events, milestone birthdays, and anniversaries. Custom flower decoration, catering coordination, cake, and BBQ setups can be beautifully arranged on request.",
  },
  {
    id: "faq-6",
    question: "Is the property pet-friendly?",
    answer: "Some of our villas are premium pet-friendly properties. Please mention details about your pet when making an enquiry and we will confirm arrangements accordingly.",
  },
  {
    id: "faq-7",
    question: "How many cars can be parked?",
    answer: "Each villa offers secure private parking space inside the gated personal compound for 4 to 6 vehicles.",
  },
  {
    id: "faq-8",
    question: "What is the cancellation policy?",
    answer: "Cancellations made 7+ days before check-in receive a full refund of the booking advance. Cancellations within 7 days are subject to partial charges. We recommend WhatsApp-ing us directly for any dates changes.",
  },
  {
    id: "faq-9",
    question: "Are outside guests allowed for day visits?",
    answer: "For the absolute security and privacy of our primary guests, outside visitors are generally not permitted on-premises without prior registration and approval.",
  },
  {
    id: "faq-10",
    question: "Is the property close to Lonavala market?",
    answer: "The villa is in Malavali, approximately 10–12 km from central Lonavala market—roughly a picturesque 15-minute drive away from tourist hustle.",
  },
];
