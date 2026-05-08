"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { calculateSavings, formatCurrency } from "@/lib/calculator";
import { CalculatorInputs, CalculatorResults } from "@/types";
import {
  Fuel,
  Zap,
  TrendingDown,
  TrendingUp,
  Calculator,
  Info,
} from "lucide-react";

export default function CalculatorPage() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    annualKM: 15000,
    fuelType: "petrol",
    fuelEfficiency: 6.5,
    electricityRate: 0.35,
    homeChargingPercentage: 80,
    publicChargingCost: 0.55,
    yearsOfOwnership: 5,
  });

  const [results, setResults] = useState<CalculatorResults | null>(null);

  function handleCalculate() {
    setResults(calculateSavings(inputs));
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          EV Savings Calculator
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          See how much you could save by switching to an electric vehicle in
          Ireland. Includes fuel, maintenance, motor tax, tolls, and grants.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" /> Your Driving
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Annual Kilometres</label>
              <Input
                type="number"
                value={inputs.annualKM}
                onChange={(e) =>
                  setInputs({ ...inputs, annualKM: Number(e.target.value) })
                }
              />
              <p className="text-xs text-muted-foreground">
                Average Irish driver: 17,000 km/year
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Fuel Type</label>
              <Select
                value={inputs.fuelType}
                onValueChange={(v) =>
                  setInputs({
                    ...inputs,
                    fuelType: v as "petrol" | "diesel",
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="petrol">Petrol</SelectItem>
                  <SelectItem value="diesel">Diesel</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Fuel Efficiency (L/100km)</label>
              <Input
                type="number"
                step="0.1"
                value={inputs.fuelEfficiency}
                onChange={(e) =>
                  setInputs({
                    ...inputs,
                    fuelEfficiency: Number(e.target.value),
                  })
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Home Electricity Rate (€/kWh)</label>
              <Input
                type="number"
                step="0.01"
                value={inputs.electricityRate}
                onChange={(e) =>
                  setInputs({
                    ...inputs,
                    electricityRate: Number(e.target.value),
                  })
                }
              />
              <p className="text-xs text-muted-foreground">
                Irish average: ~€0.35/kWh
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Home Charging: {inputs.homeChargingPercentage}%
              </label>
              <Slider
                value={[inputs.homeChargingPercentage]}
                onValueChange={(v) =>
                  setInputs({ ...inputs, homeChargingPercentage: Array.isArray(v) ? v[0] : v })
                }
                max={100}
                step={5}
              />
              <p className="text-xs text-muted-foreground">
                Remainder uses public charging at €0.55/kWh
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Years of Ownership</label>
              <Input
                type="number"
                value={inputs.yearsOfOwnership}
                onChange={(e) =>
                  setInputs({
                    ...inputs,
                    yearsOfOwnership: Number(e.target.value),
                  })
                }
              />
            </div>

            <Button onClick={handleCalculate} className="w-full" size="lg">
              Calculate Savings
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {!results && (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="text-center py-16">
                <Calculator className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Enter your details and click Calculate to see your savings.
                </p>
              </CardContent>
            </Card>
          )}

          {results && (
            <>
              <Card className="border-emerald-500/20 bg-emerald-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-700">
                    <TrendingDown className="h-5 w-5" /> Your Annual Savings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-emerald-700">
                    {formatCurrency(results.totalAnnualSavings)}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Based on {inputs.annualKM.toLocaleString()} km/year
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{inputs.yearsOfOwnership}-Year Outlook</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Savings</span>
                    <span className="font-semibold">
                      {formatCurrency(results.fiveYearSavings)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Payback Period</span>
                    <span className="font-semibold">
                      {results.breakEvenYears
                        ? `${results.breakEvenYears} years`
                        : "N/A"}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="h-4 w-4" /> Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Fuel className="h-4 w-4" /> Current Fuel Cost
                    </span>
                    <span>{formatCurrency(results.annualFuelCost)}/yr</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Zap className="h-4 w-4" /> EV Electricity Cost
                    </span>
                    <span>{formatCurrency(results.annualElectricityCost)}/yr</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Maintenance Savings</span>
                    <Badge variant="secondary">
                      +{formatCurrency(results.annualMaintenanceSavings)}/yr
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Motor Tax Savings</span>
                    <Badge variant="secondary">
                      +{formatCurrency(results.annualMotorTaxSavings)}/yr
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Toll Savings (M50)</span>
                    <Badge variant="secondary">
                      +{formatCurrency(results.annualTollSavings)}/yr
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <div className="flex items-start gap-3 rounded-lg border bg-muted/50 p-4">
                <Info className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  Figures include SEAI grant (€3,500) and home charger grant
                  (€300). Actual savings vary by model, driving style, and
                  electricity tariff. EVs typically cost more upfront but save
                  significantly over time.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
