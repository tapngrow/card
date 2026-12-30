// Supported categories: agency, hotel, hotel_stay, doctor, dental, gym, salon, retail, pharmacy, electronics, garage, jewellery, realestate, classes
// Supported themes: clean, dark, warm

const CLIENTS = {
  // 1. DEFAULT BRAND (Opens automatically on https://tapngrow.github.io/card/)
  "tapngrow": {
    name: "Tap N Grow",
    slug: "",
    tagline: "Smart NFC & QR Review Cards • Digital Growth Solutions",
    category: "agency",
    theme: "clean",
    googleReviewUrl: "https://g.page/r/YOUR_TAPNGROW_GOOGLE_LINK/review",
    instagram: "https://instagram.com/tapngrow",
    facebook: "https://facebook.com/tapngrow",
    whatsapp: "https://wa.me/919876543210",
    whatsappGroup: ""
  },

  // 2. CARD #100
  // QR/NFC link: https://tapngrow.github.io/card/?id=100
  // Browser shows: https://tapngrow.github.io/card/?id=shree-hotel
  "100": {
    name: "Shree Family Restaurant",
    slug: "shree-hotel",
    tagline: "Authentic Veg & Non-Veg • Family Dining",
    category: "hotel",
    theme: "warm",
    googleReviewUrl: "https://g.page/r/SHREE_HOTEL_GOOGLE_LINK/review",
    instagram: "https://instagram.com/shreefamilyrestaurant",
    facebook: "https://facebook.com/shreefamilyrestaurant",
    whatsapp: "https://wa.me/919800000001",
    whatsappGroup: ""
  },

  // 3. CARD #101 (Example)
  "101": {
    name: "Iron Core Fitness",
    slug: "iron-gym",
    tagline: "Strength • Cardio • Personal Training",
    category: "gym",
    theme: "dark",
    googleReviewUrl: "https://g.page/r/IRON_GYM_GOOGLE_LINK/review",
    instagram: "https://instagram.com/ironcorefitness",
    facebook: "https://facebook.com/ironcorefitness",
    whatsapp: "https://wa.me/919800000002",
    whatsappGroup: ""
  },

  // 4. CARD #102 (पुढील नवीन क्लायंटसाठी कॉपी करून वापरा)
  "102": {
    name: "Your Next Client Name",
    slug: "next-client",
    tagline: "Business Tagline Here",
    category: "retail",
    theme: "clean",
    googleReviewUrl: "",
    instagram: "",
    facebook: "",
    whatsapp: "",
    whatsappGroup: ""
  }
};
