import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-lg">EV Ireland Hub</h3>
            <p className="text-sm text-muted-foreground">
              Ireland's independent resource for electric vehicle buyers, owners, and enthusiasts.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/calculator" className="hover:text-foreground">Savings Calculator</Link></li>
              <li><Link href="/ev-database" className="hover:text-foreground">EV Database</Link></li>
              <li><Link href="/market-tracker" className="hover:text-foreground">Market Tracker</Link></li>
              <li><Link href="/ev-guide" className="hover:text-foreground">AI EV Guide</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Learn</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/2020-vs-today" className="hover:text-foreground">2020 vs Today</Link></li>
              <li><Link href="/solar-ev" className="hover:text-foreground">Solar + EV</Link></li>
              <li><Link href="/battery-lifecycle" className="hover:text-foreground">Battery Lifecycle</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Disclaimer</h4>
            <p className="text-xs text-muted-foreground">
              All calculations are estimates for illustrative purposes. Always verify grants, prices, and specifications with official sources.
            </p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} EV Ireland Hub. Independent and consumer-first.
        </div>
      </div>
    </footer>
  );
}
