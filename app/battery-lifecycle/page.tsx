import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Battery, Recycle, ArrowUpRight, Globe, Wrench, Leaf } from "lucide-react";
import companies from "@/content/data/battery-companies.json";
import { BatteryCompany } from "@/types";

export default function BatteryLifecyclePage() {
  const data = companies as BatteryCompany[];

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Battery Lifecycle Hub
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          What happens to EV batteries when they reach end-of-life? The answer:
          they get a second life. Discover the companies leading battery
          repurposing, refurbishment, and recycling in Europe.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardContent className="p-6 text-center">
            <Recycle className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
            <p className="text-3xl font-bold">95%+</p>
            <p className="text-sm text-muted-foreground">
              Materials recoverable with advanced recycling
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Battery className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <p className="text-3xl font-bold">70-80%</p>
            <p className="text-sm text-muted-foreground">
              Capacity remaining when retired from vehicles
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Leaf className="h-8 w-8 text-teal-600 mx-auto mb-3" />
            <p className="text-3xl font-bold">10-15 yrs</p>
            <p className="text-sm text-muted-foreground">
              Total lifespan: vehicle + second-life storage
            </p>
          </CardContent>
        </Card>
      </div>

      {/* The Lifecycle */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle>The Battery Journey</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "1. First Life",
                desc: "8-10 years in an EV. Capacity slowly degrades to ~70-80%.",
                icon: Battery,
              },
              {
                step: "2. Repurposing",
                desc: "Retired packs tested, reconfigured for stationary storage.",
                icon: Wrench,
              },
              {
                step: "3. Second Life",
                desc: "5-10 years as grid/home storage before full depletion.",
                icon: Battery,
              },
              {
                step: "4. Recycling",
                desc: "Materials recovered: lithium, cobalt, nickel, copper.",
                icon: Recycle,
              },
            ].map((s) => (
              <div key={s.step} className="text-center space-y-3">
                <s.icon className="h-8 w-8 text-emerald-600 mx-auto" />
                <h3 className="font-semibold">{s.step}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Company Directory */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">European Battery Companies</h2>
        <p className="text-muted-foreground">
          Companies working on battery recycling, repurposing, and second-life
          applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.map((company) => (
          <Card key={company.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{company.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <Globe className="h-3.5 w-3.5" />
                    {company.location}
                  </div>
                </div>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="ghost" size="sm">
                    Website <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                  </Button>
                </a>
              </div>

              <p className="text-sm text-muted-foreground">
                {company.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {company.services.map((s) => (
                  <Badge key={s} variant="secondary">
                    {s}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
