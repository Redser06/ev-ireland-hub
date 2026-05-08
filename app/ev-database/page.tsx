"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import vehicles from "@/content/data/vehicles.json";
import { Vehicle } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Battery, Zap, Gauge, ArrowRight } from "lucide-react";

export default function EVDatabasePage() {
  const [search, setSearch] = useState("");
  const [bodyType, setBodyType] = useState<string>("all");
  const [drivetrain, setDrivetrain] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(60000);
  const [minRange, setMinRange] = useState<number>(0);

  const filtered = useMemo(() => {
    return (vehicles as Vehicle[]).filter((v) => {
      const matchesSearch =
        `${v.brand} ${v.model}`.toLowerCase().includes(search.toLowerCase());
      const matchesBody = bodyType === "all" || v.bodyType === bodyType;
      const matchesDrivetrain =
        drivetrain === "all" || v.drivetrain === drivetrain;
      const matchesPrice = v.priceAfterGrant <= maxPrice;
      const matchesRange = v.rangeRealWorld >= minRange;
      return matchesSearch && matchesBody && matchesDrivetrain && matchesPrice && matchesRange;
    });
  }, [search, bodyType, drivetrain, maxPrice, minRange]);

  const bodyTypes = ["all", ...new Set(vehicles.map((v) => v.bodyType))];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">EV Database</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          All electric vehicles available in Ireland. Prices include SEAI grant
          where applicable.
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <Input
                placeholder="Brand or model..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Body Type</label>
              <Select value={bodyType} onValueChange={(v) => v && setBodyType(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {bodyTypes.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Drivetrain</label>
              <Select value={drivetrain} onValueChange={(v) => v && setDrivetrain(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="bev">BEV (Battery EV)</SelectItem>
                  <SelectItem value="phev">PHEV (Plug-in Hybrid)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Max Price: €{maxPrice.toLocaleString()}</label>
              <Input
                type="range"
                min={25000}
                max={70000}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Min Range: {minRange}km</label>
              <Input
                type="range"
                min={0}
                max={500}
                step={10}
                value={minRange}
                onChange={(e) => setMinRange(Number(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mb-4 text-sm text-muted-foreground">
        Showing {filtered.length} of {vehicles.length} vehicles
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((vehicle) => (
          <Link key={vehicle.id} href={`/ev-database/${vehicle.slug}`}>
            <Card className="h-full hover:shadow-md transition-shadow cursor-pointer group">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <Badge variant="outline" className="mb-2">
                      {vehicle.brand}
                    </Badge>
                    <h3 className="text-xl font-semibold group-hover:text-emerald-600 transition-colors">
                      {vehicle.model}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.variant}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-emerald-600 transition-colors" />
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Battery className="h-4 w-4" /> Range
                    </div>
                    <p className="font-medium">{vehicle.rangeRealWorld} km</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Zap className="h-4 w-4" /> Charge
                    </div>
                    <p className="font-medium">{vehicle.chargingSpeed} kW</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Gauge className="h-4 w-4" /> 0-100
                    </div>
                    <p className="font-medium">{vehicle.specs.acceleration}</p>
                  </div>
                </div>

                <div className="pt-4 border-t flex items-baseline justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">From</p>
                    <p className="text-2xl font-bold">
                      €{vehicle.priceAfterGrant.toLocaleString()}
                    </p>
                  </div>
                  {vehicle.grantEligible && (
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                      Grant included
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
