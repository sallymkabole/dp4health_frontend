import SiteFooter from "@/components/SiteFooter";

// ── Types ────────────────────────────────────────────────────────────────────
type TagVariant = "who" | "mayo" | "rda" | "af" | "food";

interface ResourceCard {
  tag: TagVariant;
  tagLabel: string;
  title: string;
  description: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────
const RESOURCES: ResourceCard[] = [
  {
    tag: "who",
    tagLabel: "WHO",
    title: "Global NCD Prevention Guidelines",
    description:
      "World Health Organization guidelines on preventing and managing non-communicable diseases through diet and lifestyle.",
  },
  {
    tag: "mayo",
    tagLabel: "Mayo Clinic",
    title: "Diabetes Diet & Nutrition",
    description:
      "Evidence-based recommendations for meal planning, carbohydrate counting, and blood sugar management.",
  },
  {
    tag: "mayo",
    tagLabel: "Mayo Clinic",
    title: "High Blood Pressure (Hypertension)",
    description:
      "DASH diet guidance, sodium reduction strategies, and lifestyle modifications for hypertension management.",
  },
  {
    tag: "af",
    tagLabel: "Arthritis Foundation",
    title: "Anti-Inflammatory Diet Guide",
    description:
      "Foods that fight inflammation, omega-3 sources, and exercise recommendations for joint health.",
  },
  {
    tag: "rda",
    tagLabel: "Rwanda Diabetes Assoc.",
    title: "Rwanda Diabetes Association",
    description:
      "Local resources, support groups, and region-specific guidance for people living with diabetes in Rwanda.",
  },
  {
    tag: "food",
    tagLabel: "FoodOn Ontology",
    title: "FoodOn — Food Ontology",
    description:
      "A comprehensive food ontology that maps local African foods to global nutritional standards.",
  },
  {
    tag: "food",
    tagLabel: "DOID",
    title: "Disease Ontology (DOID)",
    description:
      "The Human Disease Ontology — used to precisely map disease terms, ensuring dp4health uses medically accurate classifications.",
  },
  {
    tag: "food",
    tagLabel: "SYMP / EXMO",
    title: "Symptom & Exercise Ontologies",
    description:
      "SYMP (Symptom Ontology) and EXMO (Exercise and physical activity ontology) structure the symptom and exercise guidance in dp4health.",
  },
];

// ── Subcomponents ────────────────────────────────────────────────────────────
function ResourceCardItem({ card }: { card: ResourceCard }) {
  return (
    <div className="res-card">
      <span className={`res-tag res-tag-${card.tag}`}>
        {card.tagLabel}
      </span>
      <h3 className="res-card-title">{card.title}</h3>
      <p className="res-card-desc">{card.description}</p>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function ResourcesPage() {
  return (
    <>
      <div className="res-page">
        <h1>Resources</h1>
        <p className="res-intro">
          Curated medical sources, food databases, and educational materials that power dp4health.
        </p>
        <div className="res-grid">
          {RESOURCES.map((card, i) => (
            <ResourceCardItem key={i} card={card} />
          ))}
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
