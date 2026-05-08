"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sun, Zap, Home, Calculator, Info } from "lucide-react";

export default function SolarEVPage() {
  const [roofSize, setRoofSize] = useState(30); // m2
  const [orientation, setOrientation] = useState("south");
  const [shading, setShading] = useState(0); // %
  const [annualKM, setAnnualKM] = useState(15000);
  const [electricityRate, setElectricityRate] = useState(0.35);

  const systemSizeKW = Math.round((roofSize * 0.18 * (1 - shading / 100)) * 10) / 10;
  const annualGeneration = Math.round(systemSizeKW * 950); // Irish avg: ~950 kWh/kW
  const evConsumption = (annualKM / 100) * 18; // kWh
  const evCoverage = Math.min(100, Math.round((annualGeneration / evConsumption) * 100));
  const annualSavings = Math.round(annualGeneration * electricityRate);
  const systemCost = Math.round(systemSizeKW * 1800);
  const paybackYears = parseFloat((systemCost / annualSavings).toFixed(1));

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Solar + EV
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Combine rooftop solar with your electric vehicle for near-zero running
          costs. Calculate your potential.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Calculator */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" /> Solar Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Roof Size: {roofSize} m²</label>
              <Slider
                value={[roofSize]}
                onValueChange={(v) => setRoofSize(Array.isArray(v) ? v[0] : v)}
                min={10}
                max={60}
                step={1}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Shading: {shading}%</label>
              <Slider
                value={[shading]}
                onValueChange={(v) => setShading(Array.isArray(v) ? v[0] : v)}
                max={50}
                step={5}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Annual KM Driven</label>
              <Input
                type="number"
                value={annualKM}
                onChange={(e) => setAnnualKM(Number(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Electricity Rate (€/kWh)</label>
              <Input
                type="number"
                step="0.01"
                value={electricityRate}
                onChange={(e) => setElectricityRate(Number(e.target.value))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          <Card className="border-amber-500/20 bg-amber-50/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <Sun className="h-5 w-5" /> Your System
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">System Size</span>
                <span className="font-semibold">{systemSizeKW} kW</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Annual Generation</span>
                <span className="font-semibold">{annualGeneration.toLocaleString()} kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Cost</span>
                <span className="font-semibold">€{systemCost.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-50/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-700">
                <Zap className="h-5 w-5" /> EV Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">EV Charging Need</span>
                <span className="font-semibold">{evConsumption.toLocaleString()} kWh/yr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Solar Coverage</span>
                <span className="font-bold text-emerald-700">{evCoverage}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Annual Savings</span>
                <span className="font-semibold">€{annualSavings.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payback Period</span>
                <span className="font-bold">{paybackYears} years</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Educational Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardContent className="p-6">
            <Home className="h-8 w-8 text-amber-600 mb-4" />
            <h3 className="font-semibold mb-2">Home Battery Storage</h3>
            <p className="text-sm text-muted-foreground">
              Add a home battery to store excess solar for nighttime EV charging.
              Popular options: Tesla Powerwall, Huawei Luna, BYD Battery-Box.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <Zap className="h-8 w-8 text-emerald-600 mb-4" />
            <h3 className="font-semibold mb-2">Smart Charging</h3>
            <p className="text-sm text-muted-foreground">
              Use a smart charger to automatically charge when solar production is
              highest or when grid rates are lowest.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <Sun className="h-8 w-8 text-orange-600 mb-4" />
            <h3 className="font-semibold mb-2">Feed-in Tariff</h3>
            <p className="text-sm text-muted-foreground">
              Sell excess solar back to the grid. Irish micro-generation scheme
              pays ~€0.20/kWh. Better to self-consume for EV charging.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-lg border bg-muted/50 p-6 flex items-start gap-3">
        <Info className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
        <div className="text-sm text-muted-foreground">
          <p className="font-medium mb-1">Assumptions</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>Solar irradiance: ~950 kWh/kW/year (Irish average)</li>
            <li>System cost: ~€1,800/kW installed (after SEAI grant)</li>
            <li>EV consumption: ~18 kWh/100km</li>
            <li>Figures are estimates — get quotes from MCS-certified installers</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
