"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import marketData from "@/content/data/market-data.json";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Car, Battery } from "lucide-react";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function MarketTrackerPage() {
  const { monthly, ytdTotal, ytdPHEV, marketShareEV, growthYoY } = marketData;

  const latest = monthly[monthly.length - 1];
  const previous = monthly[monthly.length - 2];

  const topModelsData = latest.topModels.map((m) => ({
    name: m.model,
    value: m.registrations,
  }));

  const cumulativeData = monthly.map((m) => ({
    month: m.month.slice(5),
    evs: m.cumulativeYTD,
  }));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Irish EV Market Tracker
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Monthly registration data and market trends for electric vehicles in
          Ireland.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Car className="h-8 w-8 text-emerald-600" />
              <div>
                <p className="text-sm text-muted-foreground">EVs This Month</p>
                <p className="text-2xl font-bold">
                  {latest.totalEVs.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Battery className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">PHEVs This Month</p>
                <p className="text-2xl font-bold">
                  {latest.totalPHEVs.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-emerald-600" />
              <div>
                <p className="text-sm text-muted-foreground">Market Share</p>
                <p className="text-2xl font-bold">{marketShareEV}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-amber-600" />
              <div>
                <p className="text-sm text-muted-foreground">YoY Growth</p>
                <p className="text-2xl font-bold">+{growthYoY}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <Card>
          <CardHeader>
            <CardTitle>Monthly EV Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tickFormatter={(v) => v.slice(5)} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="totalEVs" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Models — {latest.month}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={topModelsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {topModelsData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 justify-center mt-4">
              {topModelsData.map((m, i) => (
                <div key={m.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                  <span className="text-sm">
                    {m.name} ({m.value})
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle>Cumulative EV Registrations (2024-2025)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={cumulativeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="evs"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="rounded-lg border bg-muted/50 p-6">
        <p className="text-sm text-muted-foreground">
          Data sourced from SIMI monthly registration statistics. Figures are
          approximate and subject to revision. PHEV registrations are included
          separately as the Irish market transitions toward full BEV adoption.
        </p>
      </div>
    </div>
  );
}
