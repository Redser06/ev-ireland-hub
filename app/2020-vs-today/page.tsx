import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Battery, Zap, Car, Euro } from "lucide-react";

const comparisons = [
  {
    label: "Models Available in Ireland",
    icon: Car,
    y2020: 12,
    y2026: 48,
    unit: "",
    description: "4x more choice than 2020",
  },
  {
    label: "Average Real-World Range",
    icon: Battery,
    y2020: 280,
    y2026: 420,
    unit: "km",
    description: "50% more range on average",
  },
  {
    label: "Average Charging Speed",
    icon: Zap,
    y2020: 75,
    y2026: 150,
    unit: "kW",
    description: "2x faster DC charging",
  },
  {
    label: "Starting Price (after grant)",
    icon: Euro,
    y2020: 32000,
    y2026: 26500,
    unit: "€",
    description: "17% more affordable entry point",
  },
];

const milestones = [
  {
    year: "2020",
    title: "Early Adopter Phase",
    points: [
      "12 BEV models available",
      "Average range: ~280 km",
      "Home charging dominant",
      "SEAI grant: €5,000",
      "Public charging: ~1,000 connectors",
      "V2G not commercially available",
    ],
  },
  {
    year: "2022",
    title: "Acceleration Begins",
    points: [
      "25+ models on market",
      "800V architecture debuts (Hyundai Ioniq 5)",
      "Public charging network expands",
      "SEAI grant reduced to €3,500",
      "Tesla Model 3/Y dominate sales",
      "First Irish solar + EV pilots",
    ],
  },
  {
    year: "2024",
    title: "Mainstream Arrival",
    points: [
      "40+ models available",
      "Chinese brands enter (BYD, MG)",
      "Average charging: 130+ kW",
      "NACS connector adopted by Ford, GM",
      "Vehicle-to-Load (V2L) becomes standard",
      "Bi-directional chargers hit market",
    ],
  },
  {
    year: "2026",
    title: "Maturing Market",
    points: [
      "48+ models, €25k entry point",
      "Solid-state batteries in pilot",
      "Solar + EV bundles common",
      "Second-life battery storage grows",
      "Autonomous features (L3) emerging",
      "Grid-integrated smart charging standard",
    ],
  },
];

export default function ComparisonPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          2020 vs Today
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          The electric vehicle landscape in Ireland has transformed dramatically.
          Here's how far we've come in just six years.
        </p>
      </div>

      {/* Big Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
        {comparisons.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <item.icon className="h-6 w-6 text-emerald-600" />
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-end justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground">2020</p>
                  <p className="text-2xl font-bold text-muted-foreground">
                    {item.unit === "€"
                      ? `€${item.y2020.toLocaleString()}`
                      : `${item.y2020} ${item.unit}`}
                  </p>
                </div>
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">2026</p>
                  <p className="text-2xl font-bold text-emerald-700">
                    {item.unit === "€"
                      ? `€${item.y2026.toLocaleString()}`
                      : `${item.y2026} ${item.unit}`}
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="w-full justify-center">
                {item.description}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Timeline */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-center">The Journey</h2>
        <div className="space-y-6">
          {milestones.map((m) => (
            <Card key={m.year}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="shrink-0">
                    <Badge className="text-lg px-4 py-1">{m.year}</Badge>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-3">{m.title}</h3>
                    <ul className="space-y-2">
                      {m.points.map((p, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-emerald-600 mt-1">•</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8">
        <h2 className="text-2xl font-bold mb-3">Ready to make the switch?</h2>
        <p className="mb-6 opacity-90">
          The technology, infrastructure, and economics have never been better.
        </p>
      </div>
    </div>
  );
}
