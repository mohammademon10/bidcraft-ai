import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { TrendingUp, Globe2, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const PROJECTIONS = [
  { year: 'Year 1', starter: 120, mid: 25, ent: 4, sRev: 0.3, mRev: 0.3, eRev: 0.2, total: 0.8 },
  { year: 'Year 2', starter: 600, mid: 150, ent: 24, sRev: 1.5, mRev: 1.8, eRev: 1.2, total: 4.5 },
  { year: 'Year 3', starter: 2400, mid: 500, ent: 120, sRev: 6.0, mRev: 6.0, eRev: 6.0, total: 18.0 },
  { year: 'Year 4', starter: 6000, mid: 1250, ent: 360, sRev: 15.0, mRev: 15.0, eRev: 18.0, total: 48.0 },
  { year: 'Year 5', starter: 12000, mid: 2500, ent: 800, sRev: 30.0, mRev: 30.0, eRev: 40.0, total: 100.0 },
]

export function PitchDeckPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Badge variant="warning">All Figures Explicitly Labelled &ldquo;Projection&rdquo;</Badge>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold">Business Model & US$100M 5-Year Path</h1>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Pricing tiers, unit economics, exact customers × price arithmetic, and Local → National → Global expansion plan.
        </p>
      </div>

      {/* Pricing & Unit Economics */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { tier: 'Starter / NGO Tier', price: 'US$2,500/yr', sub: '৳300,000/yr (Assumption)', cost: 'US$320/yr', margin: '87% GM' },
          { tier: 'Mid-Market Consultancy', price: 'US$12,000/yr', sub: 'Engineering & IT Firms', cost: 'US$1,800/yr', margin: '85% GM' },
          { tier: 'Enterprise GovCon / INGO', price: 'US$50,000/yr', sub: 'Multi-country bid teams', cost: 'US$7,500/yr', margin: '85% GM' },
        ].map((p) => (
          <Card key={p.tier}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription className="font-medium text-foreground">{p.tier}</CardDescription>
                <Badge variant="warning" className="text-[10px]">Projection</Badge>
              </div>
              <CardTitle className="text-2xl tabular-nums text-primary">{p.price}</CardTitle>
              <CardDescription>{p.sub}</CardDescription>
            </CardHeader>
            <CardContent className="text-xs flex items-center justify-between pt-2 border-t mt-2">
              <span className="text-muted-foreground">Cost to serve: {p.cost}</span>
              <Badge variant="success">{p.margin}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 5-Year Projection Chart + Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <CardTitle>5-Year Revenue Trajectory to US$100M ARR (Projection)</CardTitle>
            </div>
            <Badge variant="warning">Projection</Badge>
          </div>
          <CardDescription>Stacked annual recurring revenue (US$ Millions) across Starter, Mid-Market, and Enterprise tiers.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PROJECTIONS}>
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `$${v}M`} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val: number) => `$${val.toFixed(1)}M (Projection)`} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="sRev" stackId="a" name="Starter ($2.5k)" fill="#6366f1" />
                <Bar dataKey="mRev" stackId="a" name="Mid-Market ($12k)" fill="#0f766e" />
                <Bar dataKey="eRev" stackId="a" name="Enterprise ($50k)" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="py-2 pr-3">Year (Projection)</th>
                  <th className="py-2 pr-3">Starter (× $2,500)</th>
                  <th className="py-2 pr-3">Mid-Market (× $12,000)</th>
                  <th className="py-2 pr-3">Enterprise (× $50,000)</th>
                  <th className="py-2 text-right">Total ARR (Projection)</th>
                </tr>
              </thead>
              <tbody>
                {PROJECTIONS.map((r) => (
                  <tr key={r.year} className="border-b last:border-0 font-mono tabular-nums">
                    <td className="py-2.5 pr-3 font-sans font-semibold">{r.year}</td>
                    <td className="py-2.5 pr-3">{r.starter.toLocaleString()} → ${r.sRev.toFixed(1)}M</td>
                    <td className="py-2.5 pr-3">{r.mid.toLocaleString()} → ${r.mRev.toFixed(1)}M</td>
                    <td className="py-2.5 pr-3">{r.ent.toLocaleString()} → ${r.eRev.toFixed(1)}M</td>
                    <td className="py-2.5 text-right font-bold text-primary">US${r.total.toFixed(1)}M</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Assumptions Box */}
      <Card className="border-amber-300 dark:border-amber-900 bg-amber-50/40 dark:bg-amber-950/20">
        <CardContent className="p-4 text-xs flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-semibold text-foreground">Assumptions</div>
            <p className="text-muted-foreground">
              All revenue, customer count, and cost-to-serve figures on this page are <strong>Projections</strong>. Tier prices remain flat over Years 1–5, customer counts are planning targets rather than sales data, and <strong>no real paying customers exist today</strong>.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Local to Global Expansion */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-primary" />
            <CardTitle>Local → National → Global Expansion Roadmap</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-md border space-y-1.5">
            <Badge variant="info">Local • Year 1</Badge>
            <div className="font-semibold text-sm">Dhaka, Bangladesh</div>
            <p className="text-muted-foreground">English/বাংলা UI, Bangladesh e-GP, NGOAB, World Bank & UNDP Dhaka templates, BDT/USD dual billing, mobile-ready low-bandwidth review.</p>
          </div>
          <div className="p-4 rounded-md border space-y-1.5">
            <Badge variant="info">National • Year 2</Badge>
            <div className="font-semibold text-sm">All 8 Divisions of Bangladesh</div>
            <p className="text-muted-foreground">Regional infrastructure contractors, university grant offices, local bank bid-bond templates, national procurement compliance.</p>
          </div>
          <div className="p-4 rounded-md border space-y-1.5">
            <Badge variant="info">Global • Years 3–5</Badge>
            <div className="font-semibold text-sm">UK, Kenya & India</div>
            <ul className="text-muted-foreground space-y-1 list-disc pl-4">
              <li><strong>United Kingdom:</strong> GBP (£), UK Procurement Act 2023, UK GDPR / London residency.</li>
              <li><strong>Kenya:</strong> English/Swahili, KES/USD, PPADA & East Africa donor grants, Kenya DPA residency.</li>
              <li><strong>India:</strong> English/Hindi, INR (₹), GeM & CSR grants, India DPDP Act rules.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
