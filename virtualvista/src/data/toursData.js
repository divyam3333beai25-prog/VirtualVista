// ============================================================================
// File: src/data/toursData.js
// Purpose: Curated tour packages and bookable travel experiences for VirtualVista
// Powers the Redux Toolkit Cart and Booking Flow (Lectures 49-54)
// Prices in Indian Rupees (₹)
// ============================================================================

export const tourPackages = [
  {
    id: "tour-paris-1",
    destinationId: "paris",
    destinationName: "Paris, France",
    title: "Eiffel Tower Summit & Seine River Evening Cruise",
    duration: "4 Hours",
    price: 6999,
    rating: 4.9,
    reviewsCount: 342,
    badge: "Bestseller",
    included: ["Priority Summit Access", "1-Hour Seine River Cruise", "Audio Guide"],
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-paris-2",
    destinationId: "paris",
    destinationName: "Paris, France",
    title: "Louvre Museum Masterpieces Guided Walking Tour",
    duration: "3 Hours",
    price: 5499,
    rating: 4.8,
    reviewsCount: 219,
    badge: "Top Rated",
    included: ["Skip-the-line Admission", "Licensed Art Historian", "Headsets"],
    image: "https://images.unsplash.com/photo-1549144511-f099e773c147?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-tokyo-1",
    destinationId: "tokyo",
    destinationName: "Tokyo, Japan",
    title: "Mount Fuji, Lake Kawaguchi & Pagoda Full-Day Tour",
    duration: "10 Hours",
    price: 8999,
    rating: 4.9,
    reviewsCount: 480,
    badge: "Bestseller",
    included: ["Luxury Coach Transport", "English Speaking Guide", "Lunch Included"],
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-tokyo-2",
    destinationId: "tokyo",
    destinationName: "Tokyo, Japan",
    title: "Shibuya & Shinjuku Neon Night Food & Culture Safari",
    duration: "3.5 Hours",
    price: 5999,
    rating: 4.8,
    reviewsCount: 164,
    badge: "Popular",
    included: ["6 Food & Drink Tastings", "Local Izakaya Experience", "Local Host"],
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-dubai-1",
    destinationId: "dubai",
    destinationName: "Dubai, UAE",
    title: "Red Dunes Desert Safari with BBQ Dinner & Stargazing",
    duration: "6 Hours",
    price: 5499,
    rating: 4.9,
    reviewsCount: 520,
    badge: "Bestseller",
    included: ["Dune Bashing 4x4", "Camel Riding", "Buffet Dinner & Shows"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-taj-mahal-1",
    destinationId: "taj-mahal",
    destinationName: "Agra, India",
    title: "Sunrise Taj Mahal & Agra Fort Private Heritage Tour",
    duration: "5 Hours",
    price: 2999,
    rating: 4.9,
    reviewsCount: 390,
    badge: "Bestseller",
    included: ["Sunrise Skip-the-line Tickets", "Private Historian Guide", "Battery Bus Ride"],
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-rome-1",
    destinationId: "rome",
    destinationName: "Rome, Italy",
    title: "Colosseum Arena Floor & Roman Forum VIP Access",
    duration: "3 Hours",
    price: 6499,
    rating: 4.8,
    reviewsCount: 310,
    badge: "Top Rated",
    included: ["Gladiator Arena Entry", "Palatine Hill", "Official Archaeologist"],
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-switzerland-1",
    destinationId: "switzerland",
    destinationName: "Swiss Alps, Switzerland",
    title: "Jungfraujoch - Top of Europe Alpine Train Journey",
    duration: "8 Hours",
    price: 15999,
    rating: 5.0,
    reviewsCount: 260,
    badge: "Bucket List",
    included: ["Cogwheel Railway Pass", "Ice Palace Entry", "Alpine Sensation"],
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-bali-1",
    destinationId: "bali",
    destinationName: "Bali, Indonesia",
    title: "Ubud Waterfalls, Rice Terraces & Jungle Swing Day Trip",
    duration: "7 Hours",
    price: 4499,
    rating: 4.9,
    reviewsCount: 412,
    badge: "Bestseller",
    included: ["Private Car with Driver", "Swing Tickets", "Traditional Lunch"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "tour-london-1",
    destinationId: "london",
    destinationName: "London, UK",
    title: "Tower of London, Crown Jewels & Thames Clipper Pass",
    duration: "4 Hours",
    price: 5499,
    rating: 4.7,
    reviewsCount: 280,
    badge: "Popular",
    included: ["Crown Jewels Admission", "Beefeater Guided Talk", "River Cruise"],
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&auto=format&fit=crop&q=80"
  }
];

// Helper to find tours by destination ID
export function getToursByDestinationId(destId) {
  return tourPackages.filter((t) => t.destinationId === destId);
}
