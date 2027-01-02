// Supported categories: agency, hotel, hotel_stay, cafe, fastfood, doctor, dental, dermatologist, pediatrician, gynecologist, orthopedic, eye_clinic, ent, physiotherapy, cardiology, ayurveda, homeopathy, gym, salon, retail, pharmacy, electronics, garage, jewellery, realestate, classes
// Supported themes (25 light gradients + auto): auto, clean, dark, warm, emerald, royal, rose, ocean, gold, sunset, sage, lavender, coral, mocha, navy, charcoal, mint, peach, bronze, aqua, slate, sky, berry, olive, sand, aurora

const CLIENTS = {
  // 1. DEFAULT BRAND (Opens automatically on https://tapngrow.github.io/card/)
  "tapngrow": {
    name: "Tap N Grow",
    slug: "",
    tagline: "Smart NFC & QR Review Cards • Digital Growth Solutions",
    category: "agency",
    theme: "auto",
    phone: "+919876543210",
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
    theme: "auto",
    phone: "+919800000001",
    googleReviewUrl: "https://g.page/r/SHREE_HOTEL_GOOGLE_LINK/review",
    instagram: "https://instagram.com/shreefamilyrestaurant",
    facebook: "https://facebook.com/shreefamilyrestaurant",
    whatsapp: "https://wa.me/919800000001",
    whatsappGroup: ""
  },

  // 3. CARD #101 (Gym Example)
  "101": {
    name: "Iron Core Fitness",
    slug: "iron-gym",
    tagline: "Strength • Cardio • Personal Training",
    category: "gym",
    theme: "auto",
    phone: "+919800000002",
    googleReviewUrl: "https://g.page/r/IRON_GYM_GOOGLE_LINK/review",
    instagram: "https://instagram.com/ironcorefitness",
    facebook: "https://facebook.com/ironcorefitness",
    whatsapp: "https://wa.me/919800000002",
    whatsappGroup: ""
  },

  // 4. CARD #102 (Cafe Sample)
  // QR/NFC link: https://tapngrow.github.io/card/?id=102
  // Browser shows: https://tapngrow.github.io/card/?id=brew-bite-cafe
  "102": {
    name: "Brew & Bite Cafe",
    slug: "brew-bite-cafe",
    tagline: "Coffee • Cold Beverages • Fresh Snacks",
    category: "cafe",
    theme: "auto",
    phone: "+919800000003",
    googleReviewUrl: "https://g.page/r/BREW_BITE_CAFE_GOOGLE_LINK/review",
    instagram: "https://instagram.com/brewandbitecafe",
    facebook: "https://facebook.com/brewandbitecafe",
    whatsapp: "https://wa.me/919800000003",
    whatsappGroup: ""
  },

  // 5. CARD #103 (Doctor Sample 1 - Dermatologist)
  // QR/NFC link: https://tapngrow.github.io/card/?id=103
  // Browser shows: https://tapngrow.github.io/card/?id=glowcare-skin-clinic
  "103": {
    name: "GlowCare Skin & Hair Clinic",
    slug: "glowcare-skin-clinic",
    tagline: "Dermatologist • Skin, Hair & Acne Care",
    category: "dermatologist",
    theme: "auto",
    phone: "+919800000004",
    googleReviewUrl: "https://g.page/r/GLOWCARE_SKIN_GOOGLE_LINK/review",
    instagram: "https://instagram.com/glowcareskinclinic",
    facebook: "https://facebook.com/glowcareskinclinic",
    whatsapp: "https://wa.me/919800000004",
    whatsappGroup: ""
  },

  // 6. CARD #104 (Doctor Sample 2 - Pediatrician)
  // QR/NFC link: https://tapngrow.github.io/card/?id=104
  // Browser shows: https://tapngrow.github.io/card/?id=little-smiles-kids-clinic
  "104": {
    name: "Little Smiles Child Care Clinic",
    slug: "little-smiles-kids-clinic",
    tagline: "Pediatrician • Vaccination & Child Wellness",
    category: "pediatrician",
    theme: "auto",
    phone: "+919800000005",
    googleReviewUrl: "https://g.page/r/LITTLE_SMILES_GOOGLE_LINK/review",
    instagram: "https://instagram.com/littlesmileskidsclinic",
    facebook: "https://facebook.com/littlesmileskidsclinic",
    whatsapp: "https://wa.me/919800000005",
    whatsappGroup: ""
  },

  // 7. CARD #105 (पुढील नवीन क्लायंटसाठी कॉपी करून वापरा)
  "105": {
    name: "Your Next Client Name",
    slug: "next-client",
    tagline: "Business Tagline Here",
    category: "retail",
    theme: "auto",
    phone: "",
    googleReviewUrl: "",
    instagram: "",
    facebook: "",
    whatsapp: "",
    whatsappGroup: ""
  }
};
