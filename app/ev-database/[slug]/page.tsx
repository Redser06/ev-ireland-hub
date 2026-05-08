import { notFound } from "next/navigation";
import Link from "next/link";
import vehicles from "@/content/data/vehicles.json";
import { Vehicle } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Battery, Zap, Gauge, Users, Package, Tag } from "lucide-react";

export function generateStaticParams() {
  return (vehicles as Vehicle[]).map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const vehicle = (vehicles as Vehicle[]).find((v) => v.slug === params.slug);
  if (!vehicle) return { title: "Vehicle Not Found" };
  return {
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.variant} — EV Ireland Hub`,
    description: `Compare specs, price, and range for the ${vehicle.brand} ${vehicle.model} in Ireland.`,
  };
}

export default function VehicleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const vehicle = (vehicles as Vehicle[]).find((v) => v.slug === params.slug);
  if (!vehicle) return notFound();

  const related = (vehicles as Vehicle[])
    .filter(
      (v) =>
        v.bodyType === vehicle.bodyType && v.id !== vehicle.id
    )
    .slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href="/ev-database">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Database
        </Button>
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div>
          <Badge variant="outline" className="mb-3">{vehicle.brand}</Badge>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            {vehicle.model}
          </h1>
          <p className="text-xl text-muted-foreground">{vehicle.variant}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">From</p>
          <p className="text-3xl font-bold">
            €{vehicle.priceAfterGrant.toLocaleString()}
          </p>
          {vehicle.grantEligible && (
            <Badge className="mt-2 bg-emerald-100 text-emerald-700">
              SEAI Grant Included
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Battery className="h-5 w-5" /> Battery & Range
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Battery Size</span>
              <span className="font-medium">{vehicle.batterySize} kWh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">WLTP Range</span>
              <span className="font-medium">{vehicle.rangeWLTP} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Real-World Range</span>
              <span className="font-medium">{vehicle.rangeRealWorld} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Charging</span>
              <span className="font-medium">{vehicle.chargingSpeed} kW DC</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="h-5 w-5" /> Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">0-100 km/h</span>
              <span className="font-medium">{vehicle.specs.acceleration}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Top Speed</span>
              <span className="font-medium">{vehicle.specs.topSpeed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Seats</span>
              <span className="font-medium">{vehicle.specs.seats}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Boot Space</span>
              <span className="font-medium">{vehicle.specs.bootSpace} L</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="h-5 w-5" /> Costs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">List Price</span>
            <span className="font-medium">€{vehicle.price.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Price After Grant</span>
            <span className="font-bold text-emerald-700">
              €{vehicle.priceAfterGrant.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Annual Motor Tax</span>
            <span className="font-medium">€{vehicle.motorTax}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Body Type</span>
            <Badge variant="secondary">
              {vehicle.bodyType.charAt(0).toUpperCase() +
                vehicle.bodyType.slice(1)}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Availability</span>
            <Badge variant="secondary">
              {vehicle.availability === "available"
                ? "In Stock"
                : vehicle.availability === "pre-order"
                ? "Pre-Order"
                : "Coming Soon"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {related.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Similar Vehicles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((v) => (
              <Link key={v.id} href={`/ev-database/${v.slug}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <Badge variant="outline" className="mb-2">
                      {v.brand}
                    </Badge>
                    <h3 className="font-semibold mb-2">{v.model}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {v.variant}
                    </p>
                    <div className="flex justify-between text-sm">
                      <span>{v.rangeRealWorld} km</span>
                      <span className="font-semibold">
                        €{v.priceAfterGrant.toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
