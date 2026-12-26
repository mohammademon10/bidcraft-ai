import React from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const FEATURE_CLAIMS = [
  {
    id: 'F1',
    title: 'AI RFP Ingestion & Compliance Extraction',
    where: '/app/ingest',
    doAction: 'Select sample tender "UNDP-BD-2026-041 (Climate Resilience Grant)" and click "Extract Requirements"',
    see: 'Structured list of mandatory/KO requirements, missing fields, confidence score, and cited rule IDs (RULE-01, RULE-02).',
    status: 'Built',
  },
  {
    id: 'F2',
    title: 'Weighted Go/No-Go & Bid Bond Calculator',
    where: '/app/scoring',
    doAction: 'Adjust Technical Fit, Eligibility, Budget, and Timeline sliders for UNDP-BD-2026-041 (presets 85/90/70/80) and click "Calculate Go/No-Go"',
    see: 'Exact weighted score (83.0 at the presets), Go/Review/No-Go badge (Go), and 2% Bid Bond of US$3,600 (৳432,000).',
    status: 'Built',
  },
  {
    id: 'F3',
    title: 'Knock-Out Gap & Risk Detection Gate',
    where: '/app/compliance',
    doAction: 'Open sample World Bank RFP "WB-eGP-2026-118" (missing ISO 27001) and click "Run Risk Check"',
    see: 'Red KO Blocker alert citing RULE-03 and mandatory Human Approval gate before proceeding.',
    status: 'Built',
  },
  {
    id: 'F4',
    title: 'Grounded Proposal Draft Generator with Citations',
    where: '/app/drafts',
    doAction: 'Choose "Technical Approach" section for UNDP-BD-2026-041 and click "Generate Grounded Draft"',
    see: 'Editable proposal draft citing specific past-performance knowledge IDs (KB-01–KB-04) and compliance rules, with "No matching rule found" fallback if ungrounded.',
    status: 'Built',
  },
  {
    id: 'F5',
    title: 'Pipeline Analytics & KPI Reconciliation',
    where: '/app/analytics',
    doAction: 'Filter pipeline by "Active" or "Submitted" status',
    see: 'Recharts bar/pie charts for Win-Probability, Compliance Readiness %, and Total Pipeline Value reconciled directly from live state.',
    status: 'Built',
  },
  {
    id: 'F6',
    title: 'One-Click Guided User Demo',
    where: '/demo-user',
    doAction: 'Click "Start Guided Demo" and complete Step 1 (Extract & Draft)',
    see: 'Live RFP status update persisted in localStorage across page refresh.',
    status: 'Built',
  },
  {
    id: 'F7',
    title: 'One-Click Admin Oversight & Approval Queue',
    where: '/demo-admin',
    doAction: 'Open a pending high-value bid approval item and click "Approve" or "Reject"',
    see: 'Decision status updates immediately and an immutable entry is appended to /audit.',
    status: 'Built',
  },
  {
    id: 'F8',
    title: 'Automated AI Self-Evaluation & Audit Trail',
    where: '/audit',
    doAction: 'Click "Run AI Test Suite"',
    see: 'Pass/fail score across 8 synthetic test cases (schema validation, KO detection, rule citation, prompt-injection defense, approval gate) plus timestamped decision log.',
    status: 'Built',
  },
]

export function FeaturesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Badge variant="info">Verified Feature Claims Matrix</Badge>
        <h1 className="font-serif text-3xl font-semibold">Feature Claims (F1–F8)</h1>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Every feature below is live, interactive, and backed by pre-loaded synthetic data in Demo Simulation Mode (Local Seeded Data).
          Click any deep link to test the exact Where / Do / See flow.
        </p>
      </div>

      <div className="grid gap-4">
        {FEATURE_CLAIMS.map((f) => (
          <Card key={f.id}>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-primary text-primary-foreground">
                      {f.id}
                    </span>
                    <CardTitle>{f.title}</CardTitle>
                  </div>
                  <CardDescription>
                    Route:{' '}
                    <Link to={f.where} className="font-mono text-primary hover:underline">
                      {f.where}
                    </Link>
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="success" className="gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    {f.status}
                  </Badge>
                  <Button asChild size="sm" variant="outline">
                    <Link to={f.where}>
                      Open <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-md bg-muted/40 border">
                  <div className="font-semibold text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Where</div>
                  <div className="font-mono text-foreground">{f.where}</div>
                </div>
                <div className="p-3 rounded-md bg-muted/40 border">
                  <div className="font-semibold text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Do</div>
                  <div className="text-foreground leading-relaxed">{f.doAction}</div>
                </div>
                <div className="p-3 rounded-md bg-muted/40 border">
                  <div className="font-semibold text-muted-foreground uppercase tracking-wider text-[10px] mb-1">See</div>
                  <div className="text-foreground leading-relaxed">{f.see}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
