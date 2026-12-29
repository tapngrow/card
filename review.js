// review.js - Industry-wise simple, human-written English reviews

const REVIEWS_DB = {
  // Restaurants and cafés
  hotel: [
    "Good food and really nice atmosphere. Staff was polite and service was quick. Will definitely visit again with family.",
    "Tried their dinner last weekend and loved the taste. Clean place, reasonable prices, and friendly staff.",
    "One of the better places around here. Food came out hot and fresh, and we didn't have to wait long.",
    "Nice ambience and tasty food. Parking was easy and the staff checked on us regularly. Worth a visit.",
    "Visited with friends and had a great time. Portion sizes are good and the quality is consistent.",
    "Simple, clean, and very tasty food. Good spot for both family dinners and quick lunches.",
    "Really liked the vibe here. Service was smooth even though it was a busy evening.",
    "Everything we ordered tasted fresh and well made. Happy with the overall experience."
  ],

  // Hotels (stay / lodging)
  hotel_stay: [
    "Clean and comfortable rooms with a quiet atmosphere. Check-in was quick and the staff was very polite.",
    "Had a pleasant stay here. Good housekeeping, clean washrooms, and helpful room service.",
    "Nice location and well-maintained property. Worth the price for a comfortable stay.",
    "Beds were comfortable and everything worked fine in the room. Staff made us feel welcome.",
    "Smooth check-in and check-out process. Would definitely stay here again next time I'm in town.",
    "Really clean place, safe environment, and good hospitality. No complaints at all.",
    "Great value for money. The rooms looked just like the photos and were kept very neat.",
    "Polite front desk team and quick service whenever we asked for anything."
  ],

  // General doctors / clinics
  doctor: [
    "Doctor listens very patiently and explains everything clearly. Didn't feel rushed at all. Staff is helpful too.",
    "Clean clinic and proper appointment timing. The treatment worked well and I'm feeling much better now.",
    "Very polite and honest doctor. Doesn't suggest unnecessary tests and gives practical advice.",
    "Had a good experience here. Waiting time was minimal and the clinic is well maintained.",
    "Really satisfied with the consultation. Everything about the medicines was explained in simple words.",
    "Friendly staff and a calm environment. The doctor took time to understand the problem properly.",
    "Always get reliable care here. Easy to book an appointment and the follow-up was great.",
    "Good doctor with a reassuring nature. Felt comfortable during the whole checkup."
  ],

  // Dental clinics
  dental: [
    "Very gentle dentist and a clean clinic. Explained the treatment clearly before starting and made me feel comfortable.",
    "Had a painless experience here. The staff is polite and appointment timings were followed properly.",
    "Great dental clinic with neat equipment. No unnecessary procedures suggested, just honest advice.",
    "Was quite nervous about my tooth issue, but the doctor handled it very patiently. Feeling much better now.",
    "Clean setup, friendly team, and fair charges. Happy with the overall dental care.",
    "Everything from check-in to treatment was smooth. The doctor explained post-care steps in simple words.",
    "Really satisfied with my visit. Good hygiene standards and very reassuring doctor.",
    "Quick relief and proper follow-up. Definitely a reliable clinic for dental work."
  ],

  // Gyms and fitness centres
  gym: [
    "Clean gym with all the basic and modern machines you need. Trainers are friendly and ready to help.",
    "Great workout vibe here. Equipment is well maintained and it doesn't feel overly crowded.",
    "Joined a few months ago and I'm really enjoying it. The trainers actually pay attention to your form.",
    "Good space, proper ventilation, and helpful staff. Keeps me motivated to show up every day.",
    "Best gym in the area for the price. Machines are in good condition and music isn't too loud.",
    "Very supportive environment, especially if you're a beginner. Trainers guide you without pushing too hard.",
    "Clean changing rooms and good dumbbells/racks setup. Overall a solid place to train.",
    "Consistent maintenance and polite staff. Really happy with my membership here."
  ],

  // Salons and spas
  salon: [
    "Really happy with my haircut. The stylist actually listened to what I wanted and did a neat job.",
    "Clean place and polite staff. Service was on time and the pricing is very fair.",
    "Good hygiene and quality products used. Felt relaxed throughout the session.",
    "My go-to spot now. They don't rush the work and take care of the small details.",
    "Friendly staff and a comfortable setup. Walked out feeling fresh and satisfied.",
    "Tried their services for the first time and had a nice experience. Will come back again.",
    "Neat work and reasonable rates. No pushy upselling, which I really appreciate.",
    "Quick service, clean tools, and great results. Definitely recommend this place."
  ],

  // Retail stores
  retail: [
    "Good collection and fair prices. Staff was polite and let us browse without rushing.",
    "Found everything I needed in one place. Neat store layout and quick billing.",
    "Nice quality products and helpful staff. They gladly showed different options in my budget.",
    "Clean shop with good variety. Always a smooth shopping experience whenever I visit.",
    "Honest pricing and genuine products. Much better than ordering blindly online.",
    "Staff is friendly and easy to ask for help. Checkout didn't take long at all.",
    "Well-organized store and fresh stock. Happy with what I picked up today.",
    "Good value for money and decent service. Will definitely come back for future shopping."
  ],

  // Pharmacies / medical stores
  pharmacy: [
    "Most medicines are always in stock here. Staff is polite and service is quick.",
    "Reliable medical store. They even arrange rare medicines within a day if not available.",
    "Good service and genuine products. Staff explains the dosage clearly when you ask.",
    "Always open on time and very helpful during emergencies. Fair pricing too.",
    "Clean store and organized setup. Never have to wait long at the counter.",
    "Very cooperative staff. They gave proper billing and even offered home delivery.",
    "Trusted place for our family's regular medicines. Never had any issues with expiry or stock.",
    "Quick billing and helpful staff. Easy to find everything you need."
  ],

  // Electronics / mobile shops
  electronics: [
    "Got a good deal on my purchase here. Staff explained the features honestly without rushing.",
    "Genuine products with proper warranty and billing. Happy with the overall buying experience.",
    "Good collection of models to compare before buying. Prices were better than most nearby shops.",
    "Very helpful staff. They set up the device properly and answered all my questions patiently.",
    "Reliable shop for electronics. Even after-sales support has been smooth whenever I called.",
    "Bought a product for my home and it's working great. Fair pricing and quick billing.",
    "No fake promises, straight pricing and original items. Worth checking out before buying online.",
    "Polite staff and decent stock. Got exactly what I was looking for."
  ],

  // Automobile workshops / garages
  garage: [
    "Honest mechanic and fair charges. They fixed the exact issue without adding unnecessary work.",
    "Got my vehicle serviced here and it's running very smoothly now. Delivered on time as promised.",
    "Reliable service center. They explain what needs to be replaced before starting the job.",
    "Good workmanship and genuine spare parts used. Much better experience than before.",
    "Quick pickup and smooth delivery. Pricing was transparent and reasonable.",
    "Always bring my vehicle here for regular servicing. Trustworthy team and neat work.",
    "Solved a nagging issue that another shop couldn't fix. Really satisfied with their service.",
    "Polite staff and clean workshop. They keep you updated while the work is going on."
  ],

  // Jewellery shops
  jewellery: [
    "Nice collection with both simple and traditional designs. Staff was very patient while showing pieces.",
    "Good finishing and transparent pricing. Making charges were clearly explained before billing.",
    "Clean showroom and polite staff. Didn't feel pressured to buy anything quickly.",
    "Always find good designs here for family functions. Trusted quality and smooth billing.",
    "Very helpful team. They helped us pick the right piece within our budget.",
    "Happy with the purchase. Everything was weighed and billed properly in front of us.",
    "Great variety and good service. We've been buying from here for a while now.",
    "Neat designs and a comfortable shopping experience. Will visit again."
  ],

  // Real estate agencies
  realestate: [
    "Transparent dealing and very helpful throughout the whole process. Answered every call and question patiently.",
    "Showed us properties that actually matched our budget and requirement. Saved a lot of time.",
    "Smooth experience from site visit to paperwork. Honest guidance without hidden surprises.",
    "Very professional and easy to talk to. Helped clarify all documents clearly.",
    "Reliable service and good knowledge of the local area. Happy with the deal we got.",
    "Guided us properly at every step. Made the whole buying process stress-free.",
    "Honest advice and timely updates. Good people to deal with for property work.",
    "Appreciated their straightforward approach. Everything was handled neatly."
  ],

  // Coaching classes / academies
  classes: [
    "Teachers explain concepts in a very simple way. Good personal attention for students.",
    "Positive learning environment and regular tests. Really helped build confidence.",
    "Very supportive faculty. Doubts are cleared patiently without making students hesitate.",
    "Well-organized study material and proper timing. Worth joining.",
    "Noticeable improvement after joining here. Teachers actually track student progress.",
    "Friendly atmosphere and practical teaching style. Easy to follow along.",
    "Consistent classes and good communication with parents. Happy with the overall setup.",
    "Clear explanations and regular revision sessions. Definitely a good place to learn."
  ]
};
