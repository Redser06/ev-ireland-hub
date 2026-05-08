"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, Bot, User, Sparkles } from "lucide-react";

const FAQS = [
  {
    q: "How much could I save vs my diesel car?",
    a: "Most Irish drivers save €1,500–€2,500 per year. Use our Savings Calculator for a personalized estimate including fuel, maintenance, motor tax, and toll discounts.",
  },
  {
    q: "What EVs are available under €35k?",
    a: "Popular options include the MG MG4 (€31,495), BYD Dolphin (€26,495), Nissan Leaf (€33,495), and Opel Corsa-e (€30,495) — all after the SEAI grant.",
  },
  {
    q: "How does home charging work in Ireland?",
    a: "You'll need a home charger (€300 SEAI grant available) and a dedicated circuit. Most EVs charge overnight on a standard tariff. Smart chargers can schedule charging during off-peak hours for lower rates.",
  },
  {
    q: "Is range anxiety still a real problem?",
    a: "For most Irish drivers, no. The average commute is under 50km round-trip. Even affordable EVs now offer 300–400km real-world range. Fast chargers on motorways can add 200km in 20–30 minutes.",
  },
  {
    q: "What grants are available in 2026?",
    a: "SEAI EV grant: €3,500 for new BEVs under €60k. Home charger grant: €300. VRT relief up to €5,000. Reduced motor tax: €120/year. M50 toll discount: 50% for EVs.",
  },
  {
    q: "Can I charge an EV if I live in an apartment?",
    a: "It's more challenging but increasingly possible. Options include: requesting a charger from your management company, using workplace charging, or relying on the growing public network (ESB eCars, EasyGo, Ionity).",
  },
];

export default function EVGuidePage() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([
    {
      role: "assistant",
      content:
        "Hi! I'm your EV Ireland Guide. I can answer common questions about electric vehicles in Ireland. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    // Simple keyword matching for MVP
    setTimeout(() => {
      const lower = userMsg.toLowerCase();
      let reply =
        "That's a great question! For detailed answers, check our Savings Calculator or EV Database. You can also browse the FAQs below.";

      if (lower.includes("save") || lower.includes("cost") || lower.includes("money")) {
        reply =
          "Most Irish EV owners save €1,500–€2,500 per year compared to petrol/diesel. The biggest savings come from fuel (€800–€1,200), maintenance (€300–€500), and motor tax (€80–€180). Try our Savings Calculator for your exact numbers!";
      } else if (lower.includes("range") || lower.includes("charge") || lower.includes("anxiety")) {
        reply =
          "Modern EVs offer 300–500km real-world range. For the average Irish driver doing 50km/day, that's a week of driving on one charge. The public charging network now has 2,000+ connectors nationwide, with fast chargers every 50km on motorways.";
      } else if (lower.includes("grant") || lower.includes("incentive")) {
        reply =
          "In 2026, Irish EV buyers can get: SEAI purchase grant (€3,500), home charger grant (€300), VRT relief (up to €5,000), and reduced motor tax (€120/year vs €190–€200 for ICE). EVs also get 50% off M50 tolls.";
      } else if (lower.includes("solar") || lower.includes("pv")) {
        reply =
          "A typical 4kW solar system in Ireland generates ~3,800kWh/year. That's enough to cover 70–100% of an average EV's charging needs. Combined with a home battery, you can charge your EV almost entirely from the sun. Check our Solar + EV calculator!";
      } else if (lower.includes("battery") || lower.includes("recycle")) {
        reply =
          "EV batteries retain 70–80% capacity when retired from vehicles. They're repurposed for home/grid storage for another 5–10 years before being recycled. Companies like Redwood Materials and Northvolt recover 95%+ of valuable materials. See our Battery Lifecycle Hub for more.";
      } else if (lower.includes("model") || lower.includes("car") || lower.includes("buy")) {
        reply =
          "Popular EVs in Ireland include the Tesla Model Y, VW ID.4, Hyundai Ioniq 5, Kia EV6, and BYD Dolphin. Prices start from €26,495 after the SEAI grant. Browse our full EV Database with filters for price, range, and body type.";
      }

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setLoading(false);
    }, 800);
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-2">AI EV Guide</h1>
        <p className="text-muted-foreground">
          Ask anything about EVs in Ireland.
        </p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, i) => (
            <div
              key={i}
              className={`flex gap-3 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4 text-emerald-700" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  message.role === "user"
                    ? "bg-emerald-600 text-white"
                    : "bg-muted"
                }`}
              >
                {message.content}
              </div>
              {message.role === "user" && (
                <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4 text-emerald-700" />
              </div>
              <div className="bg-muted rounded-2xl px-4 py-3 text-sm">
                Thinking...
              </div>
            </div>
          )}
        </div>

        <div className="px-4 pb-2">
          <p className="text-xs text-muted-foreground mb-2">Try asking:</p>
          <div className="flex flex-wrap gap-2 mb-2">
            {FAQS.slice(0, 4).map((faq) => (
              <Button
                key={faq.q}
                variant="outline"
                size="sm"
                onClick={() => {
                  setInput(faq.q);
                }}
              >
                {faq.q}
              </Button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 border-t flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about EVs in Ireland..."
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>

      {/* FAQ Section */}
      <div className="mt-8 mb-12">
        <h2 className="text-xl font-bold mb-4">Common Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((faq, i) => (
            <Card key={i} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-600 mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-sm mb-1">{faq.q}</p>
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
