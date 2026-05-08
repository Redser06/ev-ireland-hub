import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import vehicles from "@/content/data/vehicles.json";
import marketData from "@/content/data/market-data.json";
import {
  Calculator,
  Zap,
  TrendingUp,
  Car,
  ArrowRight,
  Battery,
  Sun,
  MessageCircle,
} from "lucide-react";

export default function HomePage() {
  const featuredVehicles = (vehicles as any[]).slice(0, 3);
  const { ytdTotal, marketShareEV } = marketData;

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2 mb-8">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-medium">
              Ireland's Independent EV Resource
            </span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6 max-w-4xl mx-auto">
            Discover Electric Vehicles in Ireland
          </h1>

          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Compare every EV on the Irish market, calculate your savings, track
            market trends, and get answers from our AI guide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/calculator">
              <Button
                size="lg"
                className="bg-white text-emerald-700 hover:bg-white/90 font-semibold"
              >
                <Calculator className="h-5 w-5 mr-2" />
                Calculate Your Savings
              </Button>
            </Link>
            <Link href="/ev-database">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 font-semibold"
              >
                <Car className="h-5 w-5 mr-2" />
                Browse EV Database
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Car className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-3xl font-bold">{(vehicles as any[]).length}</p>
                <p className="text-sm text-muted-foreground">Models Available</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-3xl font-bold">{marketShareEV}%</p>
                <p className="text-sm text-muted-foreground">Market Share</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Zap className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-3xl font-bold">{ytdTotal.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">EVs This Year</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Battery className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-3xl font-bold">€3,500</p>
                <p className="text-sm text-muted-foreground">SEAI Grant</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Popular EVs</h2>
              <p className="text-muted-foreground">
                Top models on the Irish market
              </p>
            </div>
            <Link href="/ev-database">
              <Button variant="ghost">
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredVehicles.map((vehicle) => (
              <Link key={vehicle.id} href={`/ev-database/${vehicle.slug}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-6">
                    <Badge variant="outline" className="mb-3">
                      {vehicle.brand}
                    </Badge>
                    <h3 className="text-xl font-semibold mb-1 group-hover:text-emerald-600 transition-colors">
                      {vehicle.model}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {vehicle.variant}
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-muted-foreground">Range</p>
                        <p className="font-medium">{vehicle.rangeRealWorld} km</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Charge</p>
                        <p className="font-medium">{vehicle.chargingSpeed} kW</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Price</p>
                        <p className="font-medium">
                          €{vehicle.priceAfterGrant.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything You Need to Know
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Savings Calculator",
                desc: "See exactly how much you could save by switching to an EV.",
                icon: Calculator,
                href: "/calculator",
                color: "bg-emerald-100 text-emerald-700",
              },
              {
                title: "Market Tracker",
                desc: "Monthly registration data and market trends for Irish EVs.",
                icon: TrendingUp,
                href: "/market-tracker",
                color: "bg-blue-100 text-blue-700",
              },
              {
                title: "Solar + EV",
                desc: "Calculate how rooftop solar could power your EV for free.",
                icon: Sun,
                href: "/solar-ev",
                color: "bg-amber-100 text-amber-700",
              },
              {
                title: "2020 vs Today",
                desc: "See how EV technology, range, and choice have evolved.",
                icon: Zap,
                href: "/2020-vs-today",
                color: "bg-purple-100 text-purple-700",
              },
              {
                title: "Battery Lifecycle",
                desc: "Learn what happens to EV batteries and who's recycling them.",
                icon: Battery,
                href: "/battery-lifecycle",
                color: "bg-teal-100 text-teal-700",
              },
              {
                title: "AI EV Guide",
                desc: "Ask our AI anything about EVs in Ireland.",
                icon: MessageCircle,
                href: "/ev-guide",
                color: "bg-rose-100 text-rose-700",
              },
            ].map((feature) => (
              <Link key={feature.title} href={feature.href}>
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer group">
                  <CardContent className="p-6">
                    <div
                      className={`h-10 w-10 rounded-lg ${feature.color} flex items-center justify-center mb-4`}
                    >
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-emerald-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to go electric?</h2>
            <p className="text-muted-foreground mb-8">
              Start with our savings calculator to see how much you could save,
              then browse the full database of EVs available in Ireland.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/calculator">
                <Button size="lg" className="font-semibold">
                  <Calculator className="h-5 w-5 mr-2" />
                  Calculate Savings
                </Button>
              </Link>
              <Link href="/ev-guide">
                <Button size="lg" variant="outline" className="font-semibold">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Ask AI Guide
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
