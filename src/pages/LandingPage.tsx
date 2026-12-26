import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  ShieldAlert,
  Sparkles,
  FileSearch,
  Calculator,
  FileText,
  Clock,
  Target,
  Users,
  Megaphone,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { t } from '@/data/i18n'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const LAUNCH_POST = `Launching BidCraft AI (Demo) — built for NGOs, consultancies, and development contractors in Dhaka bidding on World Bank, UNDP, ADB, FCDO, JICA, and Bangladesh e-GP tenders.

Teams routinely spend 40–60 hours manually extracting mandatory clauses from 50+ page RFPs—and ~28% of bids still get disqualified on technicalities (Assumption).

BidCraft AI automates the compliance bottleneck using a 3-agent harness:
1. Extracts every "shall / must / mandatory" clause & flags missing fields (RULE-01, RULE-02)
2. Computes Go/No-Go weighted scores & 2% Bid Bond in USD/BDT (RULE-04, RULE-05)
3. Catches Knock-Out gaps like missing ISO 27001 before submission (RULE-03)
4. Generates grounded proposal drafts citing verified past performance (KB-01–KB-04)

Try the live, zero-login interactive demo with pre-loaded Dhaka tender scenarios.`

export function LandingPage() {
  const { state } = useApp()
  const copy = t(state.language)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(LAUNCH_POST)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-12">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden rounded-xl border bg-card editorial-grid p-6 sm:p-10 lg:p-14">
        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="info">AI Grant & RFP Response Automation Platform</Badge>
            <Badge variant="outline">Dhaka • World Bank • UNDP • ADB • e-GP</Badge>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-foreground">
            {copy.heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {copy.heroSubtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link to="/demo-user">
                <Sparkles className="h-4 w-4" />
                {copy.startUserDemo}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/app">
                {copy.openWorkspace}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/demo-admin">{copy.openAdminDemo}</Link>
            </Button>
          </div>
        </div>

        {/* Assumption-labelled Impact Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-10 pt-8 border-t">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold tabular-nums text-primary">45h → 6h</div>
            <div className="text-xs font-medium text-foreground">Prep time per RFP (86% reduction)</div>
            <Badge variant="outline" className="text-[10px]">Assumption</Badge>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold tabular-nums text-primary">28% → &lt;5%</div>
            <div className="text-xs font-medium text-foreground">Compliance-driven disqualifications</div>
            <Badge variant="outline" className="text-[10px]">Assumption</Badge>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold tabular-nums text-primary">US$15k–40k</div>
            <div className="text-xs font-medium text-foreground">Monthly cost of missed bids/org</div>
            <Badge variant="outline" className="text-[10px]">Assumption</Badge>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold tabular-nums text-primary">48 hrs</div>
            <div className="text-xs font-medium text-foreground">Mandatory pre-deadline lock SLA</div>
            <Badge variant="info" className="text-[10px]">RULE-07</Badge>
          </div>
        </div>
      </section>

      {/* Workflow Overview */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold">End-to-End 6-Stage Bid Automation Workflow</h2>
            <p className="text-sm text-muted-foreground">Coordinated by an Orchestrator and 3 schema-validated specialist agents.</p>
          </div>
          <Button asChild variant="link" className="px-0">
            <Link to="/features">View all 8 feature claims (F1–F8) <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: FileSearch, step: '01', title: 'RFP / Grant Ingestion', desc: 'Paste or select donor tender notices. Extracts every mandatory "shall / must" clause and detects duplicates.', link: '/app/ingest' },
            { icon: ShieldAlert, step: '02', title: 'KO Gap & Risk Gate', desc: 'Flags missing ISO 27001, TIN/BIN, or 3-year audited financials with red KO Blockers (RULE-03).', link: '/app/compliance' },
            { icon: Calculator, step: '03', title: 'Go/No-Go & Bid Bond', desc: 'Weighted score formula (40/30/20/10) + 2% bid bond calculator in USD and ৳ (US$1 = ৳120 Assumption).', link: '/app/scoring' },
            { icon: FileText, step: '04', title: 'Grounded Drafting', desc: 'Generates editable proposal sections citing verified past-performance records (KB-01 to KB-04).', link: '/app/drafts' },
            { icon: CheckCircle2, step: '05', title: 'Human Risk Approval', desc: 'Bid Director approves KO overrides, bids above US$250,000, and final submission locks (RULE-10).', link: '/demo-admin' },
            { icon: Clock, step: '06', title: '48h SLA & Audit Trail', desc: 'Append-only audit log with correlation IDs and an executable 8-case AI self-evaluation suite.', link: '/audit' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.step} to={item.link} className="group">
                <Card className="h-full transition-colors group-hover:border-primary/60">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-muted-foreground">STEP {item.step}</span>
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <CardTitle className="text-base group-hover:text-primary transition-colors">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Launch Post Copy + Channel Plan + First-100-Customers Plan */}
      <section className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Megaphone className="h-4 w-4 text-primary" />
                <CardTitle>Ready-to-Copy Launch Post (LinkedIn / Facebook)</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Post'}
              </Button>
            </div>
            <CardDescription>Pre-written announcement aligned with our illustrative planning assumptions.</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed bg-muted/50 border rounded-md p-4 text-foreground">
              {LAUNCH_POST}
            </pre>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <CardTitle>Go-To-Market Channel Plan</CardTitle>
              </div>
              <CardDescription>Planned distribution strategy (no existing real customers claimed).</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <div className="p-3 rounded-md border bg-muted/20">
                <span className="font-semibold text-foreground">1. Direct Outreach:</span> Targeted outreach to Dhaka NGOAB, BASIS, and e-GP tender teams submitting 3+ RFPs/quarter.
              </div>
              <div className="p-3 rounded-md border bg-muted/20">
                <span className="font-semibold text-foreground">2. Lead Magnet:</span> Free &ldquo;RFP Knock-Out Checker&rdquo; tool distributed via LinkedIn to capture bid-team signups.
              </div>
              <div className="p-3 rounded-md border bg-muted/20">
                <span className="font-semibold text-foreground">3. Channel Partnerships:</span> Co-delivery with independent bid-writing consultants and university grant offices.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <CardTitle>First-100-Customers Rollout Plan</CardTitle>
                </div>
                <Badge variant="warning">Rollout Plan</Badge>
              </div>
              <CardDescription>Illustrative target sequence — not current sales data.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-md border">
                  <div className="font-mono text-[11px] text-primary font-semibold">WEEK 1–4</div>
                  <div className="text-lg font-bold tabular-nums mt-0.5">10 teams</div>
                  <div className="text-muted-foreground mt-1">Design partners across Dhaka consultancies & NGOs.</div>
                </div>
                <div className="p-3 rounded-md border">
                  <div className="font-mono text-[11px] text-primary font-semibold">MONTH 2–3</div>
                  <div className="text-lg font-bold tabular-nums mt-0.5">35 teams</div>
                  <div className="text-muted-foreground mt-1">BASIS & donor-contractor hands-on workshops.</div>
                </div>
                <div className="p-3 rounded-md border">
                  <div className="font-mono text-[11px] text-primary font-semibold">MONTH 4–6</div>
                  <div className="text-lg font-bold tabular-nums mt-0.5">55 teams</div>
                  <div className="text-muted-foreground mt-1">Referral loop & donor template-pack rollout.</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
