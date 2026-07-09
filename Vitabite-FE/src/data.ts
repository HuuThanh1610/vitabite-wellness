import { Expert, ShoppingItem, DayPlan, ScanResult } from "./types";

export const MOCK_EXPERTS: Expert[] = [
  {
    id: "elena-rostova",
    name: "Dr. Elena Rostova",
    title: "Clinical Nutritionist & Metabolic Researcher",
    specialty: "Clinical Nutrition",
    rate: 180,
    rating: 4.9,
    reviewsCount: 120,
    availability: "Available Today",
    degrees: ["PhD in Nutritional Biochemistry", "Registered Dietitian (RD)"],
    tags: ["Metabolic Health", "Longevity Protocols", "Gut Microbiome"],
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Rostova is a leading metabolic health scientist specializing in customized dietary biochemistry and longevity nutritional planning. Her research targets the intersection of gut-brain dynamics and cellular respiration."
  },
  {
    id: "marcus-thorne",
    name: "Marcus Thorne",
    title: "Sleep Psychologist & Chronobiology Expert",
    specialty: "Sleep Science",
    rate: 150,
    rating: 5.0,
    reviewsCount: 84,
    availability: "Waitlist: 2 days",
    degrees: ["MSc in Sleep Medicine", "Board Certified CBT-I Therapist"],
    tags: ["Circadian Rhythm", "Sleep Optimization", "Stress Resilience"],
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    bio: "Marcus combines clinical psychology with chronobiological therapies to resolve sleep dysregulation, supporting deep cellular recovery and optimal daytime cognitive bandwidth through light hygiene and sleep hygiene."
  },
  {
    id: "sarah-chen",
    name: "Dr. Sarah Chen",
    title: "Endocrinologist & Hormonal Health Specialist",
    specialty: "Hormonal Health",
    rate: 210,
    rating: 4.8,
    reviewsCount: 215,
    availability: "Available Tomorrow",
    degrees: ["MD from Stanford Medical", "Board Certified Endocrinologist"],
    tags: ["Thyroid Function", "Insulin Sensitivity", "Hormonal Balance"],
    avatarUrl: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Chen focuses on restoring metabolic and endocrine balance through therapeutic lifestyle modification and evidence-based clinical protocols. She specializes in managing metabolic syndrome and thyroid health."
  },
  {
    id: "david-okafor",
    name: "David Okafor",
    title: "Clinical Kinesiologist & Mobility Architect",
    specialty: "Integrative Medicine",
    rate: 125,
    rating: 4.9,
    reviewsCount: 310,
    availability: "Available Today",
    degrees: ["MSc in Kinesiology", "Certified Strength & Conditioning Specialist"],
    tags: ["Mobility Rehabilitation", "Posture Correction", "Bioenergetics"],
    avatarUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    bio: "David's clinical approach treats movement as medicine, developing kinetic rehabilitation protocols that integrate perfectly with nutritional pathways to restore joint longevity and optimal athletic bioenergetics."
  }
];

export const MOCK_SHOPPING_LIST: ShoppingItem[] = [
  { id: "s1", name: "Pasteurized Liquid Egg Whites", category: "Dairy & Eggs", quantity: "1 Carton", checked: false },
  { id: "s2", name: "Organic Greek Yogurt (0% Fat)", category: "Dairy & Eggs", quantity: "2 Tubs", checked: false },
  { id: "s3", name: "Almond Milk (Unsweetened)", category: "Dairy & Eggs", quantity: "1 Gallon", checked: true },
  { id: "s4", name: "Baby Spinach & Arugula Mix", category: "Produce", quantity: "2 Bags", checked: false },
  { id: "s5", name: "Avocado (Hass)", category: "Produce", quantity: "4 Units", checked: false },
  { id: "s6", name: "Fresh Blueberries & Raspberries", category: "Produce", quantity: "3 Packs", checked: true },
  { id: "s7", name: "Wild-Caught Sockeye Salmon", category: "Proteins", quantity: "1.2 lbs", checked: false },
  { id: "s8", name: "Organic Extra Firm Tofu", category: "Proteins", quantity: "2 Blocks", checked: false },
  { id: "s9", name: "Free-Range Chicken Breast", category: "Proteins", quantity: "2.5 lbs", checked: false },
  { id: "s10", name: "Quinoa (Tri-Color)", category: "Pantry", quantity: "1 Bag", checked: false },
  { id: "s11", name: "Ezekiel Sprouted Grain Bread", category: "Bakery", quantity: "1 Loaf", checked: false }
];

export const MOCK_WEEKLY_PLAN: DayPlan[] = [
  {
    dayName: "Monday",
    date: "12 Oct",
    meals: [
      { id: "m1", name: "Protein Berry Oats", type: "Breakfast", calories: 340, protein: 28, carbs: 45, fats: 6 },
      { id: "m2", name: "Wild Salmon Quinoa Salad", type: "Lunch", calories: 520, protein: 42, carbs: 38, fats: 18 },
      { id: "m3", name: "Greek Yogurt with Almonds", type: "Snack", calories: 190, protein: 18, carbs: 12, fats: 8 },
      { id: "m4", name: "Baked Tofu & Asparagus Stir Fry", type: "Dinner", calories: 410, protein: 32, carbs: 30, fats: 14 }
    ]
  },
  {
    dayName: "Tuesday",
    date: "13 Oct",
    meals: [
      { id: "m5", name: "Egg White Spinach Scramble", type: "Breakfast", calories: 280, protein: 35, carbs: 8, fats: 12 },
      { id: "m6", name: "Sesame Ginger Chicken Bowl", type: "Lunch", calories: 490, protein: 44, carbs: 42, fats: 13 },
      { id: "m7", name: "Matcha Protein Shake", type: "Snack", calories: 160, protein: 25, carbs: 5, fats: 3 },
      { id: "m8", name: "Pan-Seared Cod with Sweet Potato", type: "Dinner", calories: 430, protein: 38, carbs: 35, fats: 10 }
    ]
  },
  {
    dayName: "Wednesday",
    date: "14 Oct",
    meals: [
      { id: "m9", name: "Chia Seed Pudding with Berries", type: "Breakfast", calories: 310, protein: 12, carbs: 34, fats: 15 },
      { id: "m10", name: "Mediterranean Chickpea Salad", type: "Lunch", calories: 460, protein: 18, carbs: 55, fats: 16 },
      { id: "m11", name: "Mixed Walnuts & Goji Berries", type: "Snack", calories: 200, protein: 6, carbs: 14, fats: 15 },
      { id: "m12", name: "Grilled Salmon with Broccoli", type: "Dinner", calories: 540, protein: 46, carbs: 12, fats: 26 }
    ]
  },
  {
    dayName: "Thursday",
    date: "15 Oct",
    meals: [
      { id: "m13", name: "Avocado Toast with Poached Egg", type: "Breakfast", calories: 360, protein: 16, carbs: 28, fats: 22 },
      { id: "m14", name: "Turkey Breast & Hummus Wrap", type: "Lunch", calories: 440, protein: 34, carbs: 32, fats: 14 },
      { id: "m15", name: "Cottage Cheese & Pineapple", type: "Snack", calories: 150, protein: 15, carbs: 15, fats: 2 },
      { id: "m16", name: "High-Protein Lentil Bolognese", type: "Dinner", calories: 480, protein: 28, carbs: 62, fats: 8 }
    ]
  },
  {
    dayName: "Friday",
    date: "16 Oct",
    meals: [
      { id: "m17", name: "Vanilla Whey Green Smoothie", type: "Breakfast", calories: 290, protein: 30, carbs: 20, fats: 5 },
      { id: "m18", name: "Shrimp & Quinoa Buddha Bowl", type: "Lunch", calories: 510, protein: 38, carbs: 44, fats: 15 },
      { id: "m19", name: "Grass-Fed Beef Jerky", type: "Snack", calories: 120, protein: 16, carbs: 2, fats: 4 },
      { id: "m20", name: "Thai Green Curry with Tofu", type: "Dinner", calories: 450, protein: 22, carbs: 38, fats: 20 }
    ]
  },
  {
    dayName: "Saturday",
    date: "17 Oct",
    meals: [
      { id: "m21", name: "Fluffy Protein Pancakes", type: "Breakfast", calories: 380, protein: 32, carbs: 42, fats: 8 },
      { id: "m22", name: "Grass-Fed Beef Sirloin Salad", type: "Lunch", calories: 580, protein: 48, carbs: 15, fats: 32 },
      { id: "m23", name: "Celery Sticks with Peanut Butter", type: "Snack", calories: 180, protein: 8, carbs: 8, fats: 14 },
      { id: "m24", name: "Lemon Herb Baked Chicken & Asparagus", type: "Dinner", calories: 410, protein: 42, carbs: 12, fats: 18 }
    ]
  },
  {
    dayName: "Sunday",
    date: "18 Oct",
    meals: [
      { id: "m25", name: "Overnight Oats with Pumpkin Seeds", type: "Breakfast", calories: 330, protein: 14, carbs: 48, fats: 10 },
      { id: "m26", name: "Tuna Salad with Olive Oil Dressing", type: "Lunch", calories: 450, protein: 36, carbs: 10, fats: 28 },
      { id: "m27", name: "Hard Boiled Eggs (2)", type: "Snack", calories: 140, protein: 12, carbs: 1, fats: 10 },
      { id: "m28", name: "Miso Salmon with Bok Choy", type: "Dinner", calories: 510, protein: 44, carbs: 14, fats: 24 }
    ]
  }
];

export const PREBUILT_BUDDHA_BOWL: ScanResult = {
  imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
  name: "Antioxidant Rich Buddha Bowl",
  confidence: 98,
  macros: {
    calories: 482,
    protein: 24,
    carbs: 56,
    fats: 18
  },
  hotspots: [
    { id: "hs-quinoa", name: "Tri-Color Quinoa Base", x: 45, y: 55, calories: 120, protein: 5, carbs: 22, fats: 2, benefit: "Provides complete essential amino acids and slow-burning complex carbs." },
    { id: "hs-sweetpotato", name: "Roasted Sweet Potato", x: 25, y: 35, calories: 105, protein: 2, carbs: 24, fats: 0.5, benefit: "High in Beta-Carotene (Vitamin A) and complex dietary starches." },
    { id: "hs-avocado", name: "Hass Avocado", x: 70, y: 45, calories: 160, protein: 2, carbs: 8, fats: 15, benefit: "Excellent source of monounsaturated heart-healthy oleic fats." },
    { id: "hs-tofu", name: "Glazed Sesame Tofu", x: 50, y: 25, calories: 97, protein: 15, carbs: 2, fats: 0.5, benefit: "Dense, plant-based complete protein packed with calcium." }
  ],
  swaps: [
    { original: "Glazed Tofu", replacement: "Extra-Firm Steamed Tempeh", savingCalories: 30, addedProtein: 6, benefit: "Reduces added sugars from glazing sauce and adds gut-supporting prebiotics." },
    { original: "Hass Avocado (Full Half)", replacement: "Avocado (One Quarter) + Hemp Seeds", savingCalories: 60, addedProtein: 4, benefit: "Optimizes fats density while introducing essential Omega-3 linoleic acids." },
    { original: "Sweet Potato (Roasted in Canola)", replacement: "Sweet Potato (Steamed / Air-Fried)", savingCalories: 45, addedProtein: 0, benefit: "Eliminates highly processed seed oils to minimize inflammatory biomarkers." }
  ],
  insights: "This meal is extremely well-balanced with fiber, antioxidant-rich color pigments, and complete proteins. To optimize clinical performance, we recommend switching seed-oil based dressings with cold-pressed extra virgin olive oil or tahini.",
  protocol: [
    "Increase protein density by 10g to match your muscle-recovery cycle.",
    "Swap standard sesame dressing for Greek Yogurt Tahini.",
    "Introduce a handful of wild arugula for high-nitric oxide vascular benefits."
  ]
};
