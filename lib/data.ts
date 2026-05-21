export const studySites = [
  {
    country: "South Africa",
    flag: "ZA",
    place: "Mopani District",
    area: "Greater Letaba Municipality, Limpopo",
    language: "KheLobedu language",
    speakers: "~2 million speakers",
    color: "bg-dpneutral-800",
    accent: "text-brand",
    body:
      "Home to the Mamaila Tribal Authority community. NCDs are the leading cause of death in the 50+ age group, accounting for 64% of deaths in women. KheLobedu is not an official South African language, deepening health access inequity.",
  },
  {
    country: "Rwanda",
    flag: "RW",
    place: "National reach",
    area: "Whole of Rwanda",
    language: "Kinyarwanda language",
    speakers: "20+ million speakers",
    color: "bg-dpteal-900",
    accent: "text-dpteal-600",
    body:
      "Kinyarwanda has an existing digital health data foundation which dp4health expands. The project produces NCD-focused health content and dietary guidance relevant to Rwanda's chronic disease burden.",
  },
  {
    country: "Kenya",
    flag: "KE",
    place: "Taita Hills",
    area: "South East Kenya",
    language: "Kidaw'ida language",
    speakers: "~500,000 speakers",
    color: "bg-saffron-700",
    accent: "text-saffron-700",
    body:
      "Kidaw'ida is one of the most under-resourced languages in the project. Data collection focuses on building the first digital health language corpus for this community, alongside co-created NCD dietary content for Taita Hills communities.",
  },
];

export const resources = [
  ["WHO", "Global NCD Prevention Guidelines", "World Health Organization guidelines on preventing and managing non-communicable diseases through diet and lifestyle.", "bg-dpteal-50 text-dpteal-700"],
  ["Mayo Clinic", "Diabetes Diet & Nutrition", "Evidence-based recommendations for meal planning, carbohydrate counting, and blood sugar management.", "bg-saffron-50 text-saffron-700"],
  ["Mayo Clinic", "High Blood Pressure (Hypertension)", "DASH diet guidance, sodium reduction strategies, and lifestyle modifications for hypertension management.", "bg-saffron-50 text-saffron-700"],
  ["Arthritis Foundation", "Anti-Inflammatory Diet Guide", "Foods that fight inflammation, omega-3 sources, and exercise recommendations for joint health.", "bg-dpred-50 text-dpred-600"],
  ["RDA", "Rwanda Diabetes Association", "Local resources, support groups, and region-specific guidance for people living with diabetes in Rwanda.", "bg-saffron-50 text-saffron-900"],
  ["FoodOn", "FoodOn - Food Ontology", "A comprehensive food ontology that maps local African foods to global nutritional standards.", "bg-dpblue-50 text-dpblue-600"],
  ["DOID", "Disease Ontology", "The Human Disease Ontology maps disease terms so dp4health can use medically accurate classifications.", "bg-dpblue-50 text-dpblue-600"],
  ["SYMP / EXMO", "Symptom & Exercise Ontologies", "SYMP and EXMO structure the symptom and exercise guidance used in dp4health.", "bg-dpblue-50 text-dpblue-600"],
] as const;

export const historyItems = [
  ["Foods for blood sugar control", "bg-saffron-600"],
  ["Low-sodium local recipes", "bg-dpteal-400"],
  ["Exercises for knee pain", "bg-dpred-400"],
  ["What is hypertension?", "bg-dpblue-400"],
  ["Githeri and diabetes diet", "bg-saffron-600"],
] as const;

export const exampleQuestions = [
  "What local foods should I eat if I have Type 2 diabetes?",
  "I have high blood pressure. What should I avoid eating?",
  "What exercises are safe for someone with osteoarthritis?",
  "Is githeri good for diabetics?",
];
