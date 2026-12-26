import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function PresentationPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="space-y-2">
        <Badge variant="info">Executive Summary</Badge>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold">BidCraft AI — Executive Brief</h1>
        <p className="text-base text-muted-foreground">
          AI Grant & RFP Response Automation Platform built for Dhaka NGOs, engineering/IT consultancies, and development contractors.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>The Problem & Target User</CardTitle>
            <CardDescription>Proposal Managers & Bid Directors in Dhaka, Bangladesh</CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
            <p>Teams spend <strong>40–60 hours per RFP</strong> manually reading 50+ page World Bank, UNDP, ADB, FCDO, JICA, and Bangladesh e-GP notices.</p>
            <p>Roughly <strong>28% of bids</strong> are disqualified on technicalities (missed tax/audit certificates, expired bid bonds, or unaddressed mandatory clauses), wasting <strong>US$15,000–US$40,000/month</strong> per org. <Badge variant="outline" className="text-[10px]">Assumption</Badge></p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>The Solution & Measured Target</CardTitle>
            <CardDescription>Why AI is specifically required</CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
            <p>Reduce compliance extraction & first-draft prep from <strong>45h to 6h (86% reduction)</strong> and cut disqualifications from <strong>28% to &lt;5%</strong>. <Badge variant="outline" className="text-[10px]">Assumption</Badge></p>
            <p>Unstructured, multi-clause donor notices require semantic extraction, cross-referencing past-performance knowledge, knock-out gap detection, and grounded proposal drafting—far beyond a static form.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Depth, Architecture & Governance</CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3 rounded-md border bg-muted/20">
            <div className="font-semibold mb-1">3-Agent Harness</div>
            <p className="text-muted-foreground">Intake & Compliance, Risk & Go/No-Go, and Proposal Drafting agents with strict Zod schema validation and deterministic fallback.</p>
          </div>
          <div className="p-3 rounded-md border bg-muted/20">
            <div className="font-semibold mb-1">Grounded Citations</div>
            <p className="text-muted-foreground">Every requirement and draft cites exact <code className="font-mono">RULE-01..10</code> and <code className="font-mono">KB-01..04</code> records—zero hallucinated citations.</p>
          </div>
          <div className="p-3 rounded-md border bg-muted/20">
            <div className="font-semibold mb-1">Human-in-the-Loop</div>
            <p className="text-muted-foreground">Bid Director approval mandatory for KO Blocker overrides, bids &gt; US$250,000, and final submission locks (RULE-10).</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Roadmap & Known Limits</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <div className="font-semibold">Roadmap</div>
            <div className="flex items-start gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 mt-0.5 shrink-0" /><span><strong>Phase 1 (Now):</strong> Full 12-route interactive platform with Local Demo Mode & 8/8 AI self-eval tests.</span></div>
            <div className="flex items-start gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" /><span><strong>Phase 2 (Q1):</strong> Connect live Supabase PostgreSQL, PDF/DOCX OCR ingestion, and encrypted API-key LLM gateway.</span></div>
            <div className="flex items-start gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" /><span><strong>Phase 3 (Y2–Y5):</strong> All 8 divisions of Bangladesh, then UK, Kenya, and India procurement packs.</span></div>
          </div>
          <div className="space-y-1.5 text-muted-foreground">
            <div className="font-semibold text-foreground">Known Limits</div>
            <p>Current public demo runs deterministic Demo Simulation Mode persisted in browser <code className="font-mono">localStorage</code>. Production multi-tenant deployment uses the included <code className="font-mono">/supabase/schema.sql</code>.</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button asChild><Link to="/demo-user">Try User Demo <ArrowRight className="h-4 w-4" /></Link></Button>
        <Button asChild variant="outline"><Link to="/demo-admin">Try Admin Approval Demo</Link></Button>
        <Button asChild variant="outline"><Link to="/pitchdeck">View US$100M Pitch Deck</Link></Button>
      </div>
    </div>
  )
}
