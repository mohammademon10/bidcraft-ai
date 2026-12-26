import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, CheckCircle2, ArrowRight, Sparkles, FileText, Calculator } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { runDraftingAgent, runIntakeAgent, runRiskAgent } from '@/lib/agents'
import { formatUSD } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function DemoUserPage() {
  const {
    state,
    setUserDemoStep,
    setActiveRfpId,
    updateRfp,
    upsertDraft,
    appendAuditLog,
  } = useApp()

  const undp = state.rfps.find((r) => r.ref_code === 'UNDP-BD-2026-041') ?? state.rfps[0]
  const [step1Output, setStep1Output] = useState<string | null>(null)
  const [step2Output, setStep2Output] = useState<string | null>(null)
  const [started, setStarted] = useState(state.userDemoStep > 0)

  const handleStart = () => {
    setStarted(true)
    setActiveRfpId(undp.id)
    if (state.userDemoStep === 0) setUserDemoStep(1)
  }

  const handleStep1 = () => {
    const intake = runIntakeAgent({
      rawText: undp.raw_text,
      existingRefCodes: state.rfps.filter((r) => r.id !== undp.id).map((r) => r.ref_code),
      fallbackRefCode: undp.ref_code,
    })
    const draft = runDraftingAgent({ rfp: undp, sectionName: 'Technical Approach' })

    upsertDraft({
      id: `drf-demo-${undp.id}`,
      rfp_id: undp.id,
      section_name: 'Technical Approach',
      content: draft.draft_text,
      cited_kb_ids: draft.cited_kb_ids,
      cited_rule_ids: draft.cited_rule_ids,
      confidence: 0.91,
      status: 'In Review',
      updated_at: new Date().toISOString(),
    })

    updateRfp(undp.id, { readiness_pct: 100, status: 'Active' })
    setUserDemoStep(2)

    appendAuditLog({
      actor: 'Nadia Rahman',
      role: 'Proposal Manager',
      agent: 'Orchestrator (Guided User Demo)',
      action: `Step 1 complete: extracted ${intake.requirements.length} clauses & generated grounded draft (${draft.cited_kb_ids.join(', ')}) for ${undp.ref_code}`,
      rule_ids: Array.from(new Set([...intake.rule_ids, ...draft.cited_rule_ids])),
      confidence: intake.confidence,
      approval_status: 'In Review',
      fallback_used: true,
      correlation_id: intake.correlation_id,
    })

    setStep1Output(
      `Extracted ${intake.requirements.length} mandatory requirements (RULE-01, RULE-03) and generated a Technical Approach draft citing ${draft.cited_kb_ids.join(', ')}. Status persisted in localStorage.`
    )
  }

  const handleStep2 = () => {
    const risk = runRiskAgent({
      scores: { technical_fit: 85, eligibility_compliance: 90, budget_margin_fit: 70, timeline_feasibility: 80 },
      budgetUsd: undp.budget_usd,
      donorCeilingUsd: undp.donor_ceiling_usd,
      deadlineIso: undp.deadline,
      hasMissingKoDoc: false,
      tenant: state.tenant,
    })
    updateRfp(undp.id, { go_nogo_score: risk.go_nogo_score, bid_bond_usd: risk.bid_bond_usd })
    setUserDemoStep(3)
    appendAuditLog({
      actor: 'Nadia Rahman',
      role: 'Proposal Manager',
      agent: 'Risk & Go/No-Go Agent',
      action: `Step 2 complete: ${undp.ref_code} scored ${risk.go_nogo_score.toFixed(1)} (${risk.recommendation}), Bid Bond ${formatUSD(risk.bid_bond_usd)}`,
      rule_ids: risk.rule_ids,
      confidence: risk.confidence,
      approval_status: 'Ready for Director Approval',
      fallback_used: true,
      correlation_id: risk.correlation_id,
    })
    setStep2Output(
      `Weighted Score: ${risk.go_nogo_score.toFixed(1)} (${risk.recommendation}). 2% Bid Bond: ${formatUSD(risk.bid_bond_usd)} (৳${(risk.bid_bond_usd * state.tenant.fx_bdt_per_usd).toLocaleString()}). Ready for Admin sign-off.`
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="space-y-2">
        <Badge variant="info">One-Click Guided User Demo (F6)</Badge>
        <h1 className="font-serif text-3xl font-semibold">Proposal Manager Journey</h1>
        <p className="text-sm text-muted-foreground">
          Experience the full Proposal Manager flow on <span className="font-mono font-medium text-foreground">{undp.ref_code}</span> ({undp.title}).
          Every action updates live state persisted in browser <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">localStorage</code>.
        </p>
      </div>

      {!started ? (
        <Card className="border-primary/40 bg-primary/5">
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="font-serif text-2xl font-semibold">Ready to run the guided demo?</h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              In two clicks, BidCraft AI will extract mandatory clauses, verify compliance, draft a KB-grounded Technical Approach, and compute the Go/No-Go score & Bid Bond.
            </p>
            <Button size="lg" onClick={handleStart}>
              <Play className="h-4 w-4" />
              Start Guided Demo
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <Card className={state.userDemoStep >= 2 ? 'border-emerald-300 dark:border-emerald-900' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  <CardTitle>Step 1: Extract Clauses & Draft Grounded Proposal</CardTitle>
                </div>
                {state.userDemoStep >= 2 ? (
                  <Badge variant="success" className="gap-1"><CheckCircle2 className="h-3 w-3" /> Completed</Badge>
                ) : (
                  <Badge variant="warning">Next Action</Badge>
                )}
              </div>
              <CardDescription>Runs Agent 1 (Intake) + Agent 3 (Drafting) against UNDP-BD-2026-041.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleStep1}>
                <Sparkles className="h-4 w-4" />
                Complete Step 1 (Extract & Draft)
              </Button>
              {step1Output && (
                <div className="p-3 rounded-md bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200">
                  {step1Output}
                </div>
              )}
              <div className="text-xs text-muted-foreground">
                Live persisted status for {undp.ref_code}: <Badge variant="info">{undp.status}</Badge> • Readiness: <span className="font-mono font-semibold text-foreground">{undp.readiness_pct}%</span>
              </div>
            </CardContent>
          </Card>

          <Card className={state.userDemoStep >= 3 ? 'border-emerald-300 dark:border-emerald-900' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-primary" />
                  <CardTitle>Step 2: Score Go/No-Go & Calculate 2% Bid Bond</CardTitle>
                </div>
                {state.userDemoStep >= 3 && (
                  <Badge variant="success" className="gap-1"><CheckCircle2 className="h-3 w-3" /> Completed</Badge>
                )}
              </div>
              <CardDescription>Runs Agent 2 (Risk & Go/No-Go) using the 85/90/70/80 preset weights.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleStep2} variant={state.userDemoStep >= 2 ? 'default' : 'outline'}>
                Run Step 2 (Score & Bond)
              </Button>
              {step2Output && (
                <div className="p-3 rounded-md bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200">
                  {step2Output}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="outline">
              <Link to="/app/drafts">Inspect Draft in Workspace <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/audit">View Append-Only Audit Entry <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild>
              <Link to="/demo-admin">Proceed to Admin Approval Demo <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
