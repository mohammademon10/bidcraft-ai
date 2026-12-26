import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  FileSearch,
  Calculator,
  ShieldAlert,
  FileText,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Clock,
  ShieldCheck,
  Info,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { useApp } from '@/context/AppContext'
import {
  runDraftingAgent,
  runIntakeAgent,
  runRiskAgent,
  computeWeightedScore,
} from '@/lib/agents'
import { Agent1IntakeOutput, Agent2RiskOutput, Agent3DraftOutput, RfpStatus } from '@/types/domain'
import { TENANT_DOCUMENT_VAULT } from '@/data/knowledge'
import { daysUntil, formatBDT, formatShortDate, formatUSD, generateCorrelationId } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const TABS = [
  { id: 'ingest', label: '1. Ingest & Extract', icon: FileSearch },
  { id: 'scoring', label: '2. Go/No-Go & Bond', icon: Calculator },
  { id: 'compliance', label: '3. KO Risk Gate', icon: ShieldAlert },
  { id: 'drafts', label: '4. Grounded Drafts', icon: FileText },
  { id: 'analytics', label: '5. Analytics', icon: BarChart3 },
] as const

type TabId = (typeof TABS)[number]['id']

const PIE_COLORS = ['#1e3a8a', '#0f766e', '#d97706', '#dc2626', '#6366f1', '#64748b']

export function WorkspacePage() {
  const { tab } = useParams<{ tab?: string }>()
  const navigate = useNavigate()
  const {
    state,
    activeRfp,
    setActiveRfpId,
    updateRfp,
    replaceRequirementsForRfp,
    upsertDraft,
    appendAuditLog,
    setGuidedTourCompleted,
  } = useApp()

  const activeTab: TabId = TABS.some((t) => t.id === tab) ? (tab as TabId) : 'ingest'

  // Local interactive states for F1–F5
  const [rawText, setRawText] = useState(activeRfp.raw_text)
  const [intakeResult, setIntakeResult] = useState<Agent1IntakeOutput | null>(null)

  const [techFit, setTechFit] = useState(activeRfp.scores?.technical_fit ?? 85)
  const [eligComp, setEligComp] = useState(activeRfp.scores?.eligibility_compliance ?? 90)
  const [budgetFit, setBudgetFit] = useState(activeRfp.scores?.budget_margin_fit ?? 70)
  const [timelineFit, setTimelineFit] = useState(activeRfp.scores?.timeline_feasibility ?? 80)
  const [proposedBudget, setProposedBudget] = useState(activeRfp.budget_usd)
  const [scoreResult, setScoreResult] = useState<Agent2RiskOutput | null>(null)

  const [complianceResult, setComplianceResult] = useState<Agent2RiskOutput | null>(null)

  const [sectionName, setSectionName] = useState('Technical Approach')
  const [customDraftQuery, setCustomDraftQuery] = useState('')
  const [draftResult, setDraftResult] = useState<Agent3DraftOutput | null>(null)
  const [editableDraft, setEditableDraft] = useState('')
  const [draftSavedNotice, setDraftSavedNotice] = useState(false)

  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [tourStep, setTourStep] = useState(0)

  useEffect(() => {
    setRawText(activeRfp.raw_text)
    setTechFit(activeRfp.scores?.technical_fit ?? 85)
    setEligComp(activeRfp.scores?.eligibility_compliance ?? 90)
    setBudgetFit(activeRfp.scores?.budget_margin_fit ?? 70)
    setTimelineFit(activeRfp.scores?.timeline_feasibility ?? 80)
    setProposedBudget(activeRfp.budget_usd)
    const existingDraft = state.drafts.find(
      (d) => d.rfp_id === activeRfp.id && d.section_name === sectionName
    )
    setEditableDraft(existingDraft?.content ?? '')
    setIntakeResult(null)
    setScoreResult(null)
    setComplianceResult(null)
    setDraftResult(null)
  }, [activeRfp.id])

  const rfpRequirements = state.requirements.filter((r) => r.rfp_id === activeRfp.id)
  const liveWeightedScore = computeWeightedScore({
    technical_fit: techFit,
    eligibility_compliance: eligComp,
    budget_margin_fit: budgetFit,
    timeline_feasibility: timelineFit,
  })
  const liveBidBond = Math.round(proposedBudget * 0.02)

  // F1: Extract Requirements
  const handleExtract = () => {
    const out = runIntakeAgent({
      rawText,
      existingRefCodes: state.rfps
        .filter((r) => r.id !== activeRfp.id)
        .map((r) => r.ref_code),
      fallbackRefCode: activeRfp.ref_code,
    })
    setIntakeResult(out)

    if (out.requirements.length > 0) {
      replaceRequirementsForRfp(
        activeRfp.id,
        out.requirements.map((req, idx) => ({
          ...req,
          id: `req-${activeRfp.id}-${Date.now().toString(36)}-${idx}`,
          rfp_id: activeRfp.id,
        }))
      )
    }

    appendAuditLog({
      actor: state.users.find((u) => u.role === state.activeRole)?.name ?? 'Nadia Rahman',
      role: state.activeRole,
      agent: 'Intake & Compliance Agent',
      action: `Extracted ${out.requirements.length} requirement(s) for ${activeRfp.ref_code}${out.missing_fields.length ? ` (missing: ${out.missing_fields.join(', ')})` : ''}`,
      rule_ids: out.rule_ids,
      confidence: out.confidence,
      approval_status: out.knockout_flags.length > 0 ? 'Blocked — Human Required' : 'Auto-Logged',
      fallback_used: out.fallback_used,
      correlation_id: out.correlation_id,
    })
  }

  // F2: Calculate Go/No-Go & Bid Bond
  const handleCalculateScore = () => {
    const hasMissingKo = rfpRequirements.some((r) => r.is_knockout && r.status === 'Missing')
    const out = runRiskAgent({
      scores: {
        technical_fit: techFit,
        eligibility_compliance: eligComp,
        budget_margin_fit: budgetFit,
        timeline_feasibility: timelineFit,
      },
      budgetUsd: proposedBudget,
      donorCeilingUsd: activeRfp.donor_ceiling_usd,
      deadlineIso: activeRfp.deadline,
      hasMissingKoDoc: hasMissingKo,
      tenant: state.tenant,
      rawText,
    })
    setScoreResult(out)
    updateRfp(activeRfp.id, {
      budget_usd: proposedBudget,
      go_nogo_score: out.go_nogo_score,
      bid_bond_usd: out.bid_bond_usd,
      scores: {
        technical_fit: techFit,
        eligibility_compliance: eligComp,
        budget_margin_fit: budgetFit,
        timeline_feasibility: timelineFit,
      },
    })
    appendAuditLog({
      actor: state.users.find((u) => u.role === state.activeRole)?.name ?? 'Nadia Rahman',
      role: state.activeRole,
      agent: 'Risk & Go/No-Go Agent',
      action: `Scored ${activeRfp.ref_code}: ${out.go_nogo_score.toFixed(1)} (${out.recommendation}), Bid Bond ${formatUSD(out.bid_bond_usd)}`,
      rule_ids: out.rule_ids,
      confidence: out.confidence,
      approval_status: out.requires_approval ? 'Human Approval Required' : 'Auto-Logged',
      fallback_used: out.fallback_used,
      correlation_id: out.correlation_id,
    })
  }

  // F3: Run Risk & KO Check
  const handleRunRiskCheck = () => {
    const missingKo = rfpRequirements.filter((r) => r.is_knockout && r.status === 'Missing')
    const hasIsoInText = /iso\s*27001/i.test(activeRfp.raw_text)
    const isoVaultValid = TENANT_DOCUMENT_VAULT.find((d) => d.key === 'iso 27001')?.valid
    const koTriggered = missingKo.length > 0 || (hasIsoInText && !isoVaultValid)

    const out = runRiskAgent({
      scores: activeRfp.scores ?? {
        technical_fit: 82,
        eligibility_compliance: koTriggered ? 45 : 85,
        budget_margin_fit: 75,
        timeline_feasibility: 72,
      },
      budgetUsd: activeRfp.budget_usd,
      donorCeilingUsd: activeRfp.donor_ceiling_usd,
      deadlineIso: activeRfp.deadline,
      hasMissingKoDoc: koTriggered,
      koReason: koTriggered
        ? `KO Blocker: ${missingKo[0]?.text || 'ISO 27001 certification missing from tenant knowledge base'} (RULE-03). Auto-submission blocked.`
        : undefined,
      tenant: state.tenant,
      rawText: activeRfp.raw_text,
    })
    setComplianceResult(out)
    if (koTriggered) {
      updateRfp(activeRfp.id, { status: 'Blocked — KO Gap' })
    }
    appendAuditLog({
      actor: state.users.find((u) => u.role === state.activeRole)?.name ?? 'Tanvir Hossain',
      role: state.activeRole,
      agent: 'Risk & Go/No-Go Agent',
      action: koTriggered
        ? `KO Blocker detected on ${activeRfp.ref_code} (RULE-03). Human approval gate enforced.`
        : `Compliance check passed for ${activeRfp.ref_code}.`,
      rule_ids: out.rule_ids,
      confidence: out.confidence,
      approval_status: out.requires_approval ? 'Blocked — Human Required' : 'Clear',
      fallback_used: out.fallback_used,
      correlation_id: out.correlation_id,
    })
  }

  // F4: Generate Grounded Draft
  const handleGenerateDraft = () => {
    const out = runDraftingAgent({
      rfp: activeRfp,
      sectionName,
      customQuery: customDraftQuery.trim() || undefined,
    })
    setDraftResult(out)
    setEditableDraft(out.draft_text)
    upsertDraft({
      id: `drf-${activeRfp.id}-${Date.now().toString(36)}`,
      rfp_id: activeRfp.id,
      section_name: sectionName,
      content: out.draft_text,
      cited_kb_ids: out.cited_kb_ids,
      cited_rule_ids: out.cited_rule_ids,
      confidence: out.grounded ? 0.91 : 0.4,
      status: 'Draft',
      updated_at: new Date().toISOString(),
    })
    appendAuditLog({
      actor: state.users.find((u) => u.role === state.activeRole)?.name ?? 'Nadia Rahman',
      role: state.activeRole,
      agent: 'Proposal Drafting Agent',
      action: out.grounded
        ? `Generated grounded "${sectionName}" draft for ${activeRfp.ref_code} citing ${out.cited_kb_ids.join(', ')}`
        : `No matching rule/KB found for "${sectionName}" on ${activeRfp.ref_code}`,
      rule_ids: out.cited_rule_ids,
      confidence: out.grounded ? 0.91 : 0.4,
      approval_status: 'Draft — Pending Review',
      fallback_used: out.fallback_used,
      correlation_id: out.correlation_id,
    })
  }

  const handleSaveDraft = () => {
    upsertDraft({
      id: `drf-${activeRfp.id}-${sectionName.replace(/\s+/g, '-').toLowerCase()}`,
      rfp_id: activeRfp.id,
      section_name: sectionName,
      content: editableDraft,
      cited_kb_ids: draftResult?.cited_kb_ids ?? ['KB-01'],
      cited_rule_ids: draftResult?.cited_rule_ids ?? ['RULE-01'],
      confidence: draftResult?.grounded ? 0.91 : 0.75,
      status: 'In Review',
      updated_at: new Date().toISOString(),
    })
    setDraftSavedNotice(true)
    setTimeout(() => setDraftSavedNotice(false), 2000)
  }

  // F5: Pipeline Analytics reconciliation
  const filteredRfps =
    statusFilter === 'All'
      ? state.rfps
      : state.rfps.filter((r) => r.status === statusFilter)

  const totalPipelineValue = filteredRfps.reduce((acc, r) => acc + r.budget_usd, 0)
  const avgReadiness = filteredRfps.length
    ? Math.round(filteredRfps.reduce((acc, r) => acc + r.readiness_pct, 0) / filteredRfps.length)
    : 0
  const avgWinProb = filteredRfps.length
    ? Math.round(filteredRfps.reduce((acc, r) => acc + r.win_probability_pct, 0) / filteredRfps.length)
    : 0

  const barData = filteredRfps.map((r) => ({
    name: r.ref_code.split('-').slice(0, 2).join('-'),
    winProb: r.win_probability_pct,
    readiness: r.readiness_pct,
  }))

  const pieMap = new Map<string, number>()
  for (const r of filteredRfps) {
    pieMap.set(r.status, (pieMap.get(r.status) ?? 0) + r.budget_usd)
  }
  const pieData = Array.from(pieMap.entries()).map(([name, value]) => ({ name, value }))

  const statusBadgeVariant = (status: RfpStatus) => {
    if (status === 'Submitted') return 'success'
    if (status === 'Blocked — KO Gap' || status === 'No-Go') return 'destructive'
    if (status === 'Conditional Review') return 'warning'
    return 'info'
  }

  return (
    <div className="space-y-6">
      {/* Compact Header & RFP Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold">BidCraft AI Workspace</h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Active organization: <span className="font-medium text-foreground">{state.tenant.name}</span> • Bid Bond Credit Line: {formatUSD(state.tenant.bid_bond_credit_line_usd)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="rfp-select" className="text-xs font-medium text-muted-foreground">
            Active RFP:
          </label>
          <select
            id="rfp-select"
            value={activeRfp.id}
            onChange={(e) => setActiveRfpId(e.target.value)}
            className="h-9 rounded-md border border-input bg-card px-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ring min-w-[260px]"
          >
            {state.rfps.map((r) => (
              <option key={r.id} value={r.id}>
                {r.ref_code} — {r.donor} ({r.status})
              </option>
            ))}
          </select>
          <Badge variant={statusBadgeVariant(activeRfp.status)}>{activeRfp.status}</Badge>
          {activeRfp.deadline && (
            <Badge variant="outline" className="gap-1 font-mono text-[11px]">
              <Clock className="h-3 w-3" />
              {daysUntil(activeRfp.deadline)}d left
            </Badge>
          )}
        </div>
      </div>

      {/* Dismissible 3-Step Guided Tour */}
      {!state.guidedTourCompleted && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs">
              <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-foreground">
                  Quick Tour ({tourStep + 1}/3):{' '}
                </span>
                {tourStep === 0 && 'Select UNDP-BD-2026-041 and click "Extract Requirements" in Tab 1 (Ingest).'}
                {tourStep === 1 && 'Switch to Tab 2 (Scoring) to compute the 83.0 Go/No-Go score & US$3,600 Bid Bond.'}
                {tourStep === 2 && 'Select WB-eGP-2026-118 in Tab 3 (Compliance) to see the red ISO 27001 KO Blocker.'}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {tourStep < 2 ? (
                <Button size="sm" variant="outline" onClick={() => {
                  const next = tourStep + 1
                  setTourStep(next)
                  navigate(next === 1 ? '/app/scoring' : '/app/compliance')
                }}>
                  Next Tip
                </Button>
              ) : null}
              <Button size="sm" variant="ghost" onClick={() => setGuidedTourCompleted(true)}>
                Dismiss
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Workspace Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 border-b">
        {TABS.map((item) => {
          const Icon = item.icon
          const selected = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => navigate(`/app/${item.id}`)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-t-md text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${
                selected
                  ? 'border-primary text-primary bg-primary/5'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          )
        })}
      </div>

      {/* ======================================================= */}
      {/* TAB 1: INGEST & COMPLIANCE EXTRACTION (F1)              */}
      {/* ======================================================= */}
      {activeTab === 'ingest' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Raw Tender / Grant Notice</CardTitle>
              <CardDescription>
                Paste unstructured RFP text or use the pre-loaded notice for <span className="font-mono font-medium">{activeRfp.ref_code}</span>.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                rows={11}
                className="w-full rounded-md border border-input bg-background p-3 font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-muted-foreground">
                  Agent 1: Intake & Compliance (Read-only, Zod-validated)
                </span>
                <Button onClick={handleExtract}>
                  <Sparkles className="h-4 w-4" />
                  Extract Requirements
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Extracted Compliance Matrix</CardTitle>
                {intakeResult && (
                  <Badge variant="info" className="font-mono">
                    Confidence: {(intakeResult.confidence * 100).toFixed(0)}%
                  </Badge>
                )}
              </div>
              <CardDescription>
                Mandatory clauses, Knock-Out flags, missing fields, and cited internal rule IDs.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {intakeResult && (
                <div className="p-3 rounded-md bg-muted/40 border text-xs space-y-2">
                  <div className="font-medium text-foreground">{intakeResult.explanation}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {intakeResult.rule_ids.map((rid) => (
                      <Badge key={rid} variant="outline" className="font-mono text-[10px]">
                        {rid}
                      </Badge>
                    ))}
                    <Badge variant="warning" className="text-[10px]">
                      Demo Simulation Mode
                    </Badge>
                  </div>
                  {intakeResult.missing_fields.length > 0 && (
                    <div className="text-red-600 dark:text-red-400 font-medium">
                      Missing Fields (RULE-02): {intakeResult.missing_fields.join(', ')}
                    </div>
                  )}
                  {intakeResult.injection_detected && (
                    <div className="text-amber-700 dark:text-amber-300 font-medium">
                      Prompt injection attempt safely ignored as untrusted text.
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {rfpRequirements.map((req) => (
                  <div
                    key={req.id}
                    className={`p-3 rounded-md border text-xs flex items-start justify-between gap-3 ${
                      req.status === 'Missing'
                        ? 'border-red-300 bg-red-50/70 dark:border-red-900 dark:bg-red-950/30'
                        : 'bg-card'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono font-semibold">{req.clause_code}</span>
                        {req.is_knockout && (
                          <Badge variant="destructive" className="text-[10px] py-0">KO Clause</Badge>
                        )}
                        {req.cited_rule_id && (
                          <Badge variant="outline" className="font-mono text-[10px] py-0">
                            {req.cited_rule_id}
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{req.text}</p>
                    </div>
                    <Badge
                      variant={
                        req.status === 'Met'
                          ? 'success'
                          : req.status === 'Missing'
                            ? 'destructive'
                            : 'warning'
                      }
                      className="shrink-0"
                    >
                      {req.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ======================================================= */}
      {/* TAB 2: WEIGHTED GO/NO-GO & BID BOND CALCULATOR (F2)     */}
      {/* ======================================================= */}
      {activeTab === 'scoring' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Weighted Go/No-Go Scoring Sliders</CardTitle>
              <CardDescription>
                Formula: Tech (40%) + Eligibility (30%) + Budget (20%) + Timeline (10%) — RULE-04
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { label: 'Technical Fit (40%)', val: techFit, set: setTechFit },
                { label: 'Eligibility & Compliance (30%)', val: eligComp, set: setEligComp },
                { label: 'Budget & Margin Fit (20%)', val: budgetFit, set: setBudgetFit },
                { label: 'Timeline Feasibility (10%)', val: timelineFit, set: setTimelineFit },
              ].map((s) => (
                <div key={s.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{s.label}</span>
                    <span className="font-mono tabular-nums text-primary">{s.val}/100</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={s.val}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                </div>
              ))}

              <div className="pt-2 border-t space-y-2">
                <label className="text-xs font-medium block">
                  Proposed Bid Value (USD) — Donor Ceiling: {formatUSD(activeRfp.donor_ceiling_usd ?? 0)}
                </label>
                <input
                  type="number"
                  value={proposedBudget}
                  onChange={(e) => setProposedBudget(Number(e.target.value) || 0)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 font-mono text-sm tabular-nums"
                />
                {activeRfp.donor_ceiling_usd && proposedBudget > activeRfp.donor_ceiling_usd && (
                  <p className="text-xs text-red-600 dark:text-red-400 font-medium">
                    Budget Cap Breach (RULE-06): exceeds donor ceiling of {formatUSD(activeRfp.donor_ceiling_usd)}. Human pricing revision required.
                  </p>
                )}
              </div>

              <Button onClick={handleCalculateScore} className="w-full">
                <Calculator className="h-4 w-4" />
                Calculate Go/No-Go
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Decision Output & Bid Bond (RULE-04, RULE-05)</CardTitle>
                <CardDescription>
                  Exchange rate assumption: US$1 = ৳{state.tenant.fx_bdt_per_usd} (Assumption).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border bg-muted/30 text-center">
                    <div className="text-xs text-muted-foreground mb-1">Weighted Score</div>
                    <div className="text-4xl font-bold tabular-nums text-primary">
                      {liveWeightedScore.toFixed(1)}
                    </div>
                    <div className="mt-2">
                      <Badge
                        variant={
                          liveWeightedScore >= 75
                            ? 'success'
                            : liveWeightedScore >= 55
                              ? 'warning'
                              : 'destructive'
                        }
                      >
                        {liveWeightedScore >= 75
                          ? 'Go'
                          : liveWeightedScore >= 55
                            ? 'Conditional Review'
                            : 'No-Go'}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border bg-muted/30 text-center">
                    <div className="text-xs text-muted-foreground mb-1">2.0% Bid Bond / Earnest Money</div>
                    <div className="text-2xl font-bold tabular-nums text-foreground">
                      {formatUSD(liveBidBond)}
                    </div>
                    <div className="text-sm font-mono tabular-nums text-muted-foreground mt-1">
                      {formatBDT(liveBidBond, state.tenant.fx_bdt_per_usd)}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-1">
                      Credit line: {formatUSD(state.tenant.bid_bond_credit_line_usd)}
                      {liveBidBond > state.tenant.bid_bond_credit_line_usd && (
                        <span className="text-red-600 font-semibold block">Exceeds Credit Line!</span>
                      )}
                    </div>
                  </div>
                </div>

                {scoreResult && (
                  <div className="p-3 rounded-md border bg-card text-xs space-y-2">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      Agent 2 Risk Summary (Correlation: <span className="font-mono">{scoreResult.correlation_id}</span>)
                    </div>
                    <ul className="space-y-1 text-muted-foreground list-disc pl-4">
                      {scoreResult.evidence.map((ev, i) => (
                        <li key={i}>{ev}</li>
                      ))}
                    </ul>
                    {scoreResult.requires_approval && (
                      <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 font-medium">
                        Human Approval Required: {scoreResult.approval_reasons.join('; ')}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* TAB 3: KNOCK-OUT GAP & RISK DETECTION GATE (F3)         */}
      {/* ======================================================= */}
      {activeTab === 'compliance' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle>Knock-Out Gap & Compliance Gate</CardTitle>
                  <CardDescription>
                    Cross-checks required KO documents against the tenant document vault. Tip: test <span className="font-mono">WB-eGP-2026-118</span> (missing ISO 27001).
                  </CardDescription>
                </div>
                <Button onClick={handleRunRiskCheck} variant={activeRfp.ref_code === 'WB-eGP-2026-118' ? 'destructive' : 'default'}>
                  <ShieldAlert className="h-4 w-4" />
                  Run Risk Check
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {complianceResult?.ko_blocker_active && (
                <div className="p-4 rounded-lg border-2 border-red-500 bg-red-50 dark:bg-red-950/40 space-y-2">
                  <div className="flex items-center gap-2 text-red-700 dark:text-red-300 font-bold text-sm">
                    <AlertTriangle className="h-5 w-5" />
                    RED KO BLOCKER — Auto-Submission Blocked (RULE-03, RULE-10)
                  </div>
                  <p className="text-xs text-red-700 dark:text-red-200 leading-relaxed">
                    {activeRfp.ref_code} requires an active <strong>ISO 27001 certification</strong>, which is missing from Apex&apos;s verified document vault.
                    Mandatory Human Approval from a <strong>Bid Director / Admin</strong> is required before any override or submission attempt.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="destructive">RULE-03</Badge>
                    <Badge variant="destructive">RULE-10</Badge>
                    <Button size="sm" variant="outline" onClick={() => navigate('/demo-admin')}>
                      Open Admin Approval Queue
                    </Button>
                  </div>
                </div>
              )}

              {complianceResult && !complianceResult.ko_blocker_active && (
                <div className="p-4 rounded-lg border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 flex items-center gap-2 text-emerald-800 dark:text-emerald-200 text-xs font-medium">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  No Knock-Out document gaps detected for {activeRfp.ref_code}. Risk Level: {complianceResult.risk_level}.
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Tenant Document Vault
                  </h4>
                  {TENANT_DOCUMENT_VAULT.map((doc) => (
                    <div key={doc.name} className="p-3 rounded-md border flex items-center justify-between text-xs">
                      <span>{doc.name}</span>
                      <Badge variant={doc.valid ? 'success' : 'destructive'}>
                        {doc.valid ? 'Verified' : 'Missing'}
                      </Badge>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Active RFP Requirements ({rfpRequirements.length})
                  </h4>
                  {rfpRequirements.map((req) => (
                    <div key={req.id} className="p-3 rounded-md border flex items-start justify-between gap-2 text-xs">
                      <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="font-mono font-semibold">{req.clause_code}</span>
                          {req.is_knockout && <Badge variant="destructive" className="text-[10px] py-0">KO</Badge>}
                          {req.cited_rule_id && <Badge variant="outline" className="font-mono text-[10px] py-0">{req.cited_rule_id}</Badge>}
                        </div>
                        <p className="text-muted-foreground">{req.text}</p>
                      </div>
                      <Badge variant={req.status === 'Met' ? 'success' : req.status === 'Missing' ? 'destructive' : 'warning'}>
                        {req.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ======================================================= */}
      {/* TAB 4: GROUNDED PROPOSAL DRAFT GENERATOR (F4)           */}
      {/* ======================================================= */}
      {activeTab === 'drafts' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Draft Controls</CardTitle>
              <CardDescription>Agent 3 retrieves past performance from KB-01 to KB-04.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Proposal Section</label>
                <select
                  value={sectionName}
                  onChange={(e) => setSectionName(e.target.value)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs"
                >
                  <option value="Technical Approach">Technical Approach</option>
                  <option value="Executive Summary">Executive Summary</option>
                  <option value="Past Performance & Methodology">Past Performance & Methodology</option>
                  <option value="Implementation Timeline">Implementation Timeline</option>
                  <option value="Budget Justification">Budget Justification</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Optional Topic Filter (test ungrounded fallback)</label>
                <input
                  type="text"
                  value={customDraftQuery}
                  onChange={(e) => setCustomDraftQuery(e.target.value)}
                  placeholder="e.g. climate resilience, or leave blank"
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs"
                />
              </div>
              <Button onClick={handleGenerateDraft} className="w-full">
                <Sparkles className="h-4 w-4" />
                Generate Grounded Draft
              </Button>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Note: Agent 3 cannot mark an RFP &ldquo;Submitted&rdquo; without Bid Director / Admin approval (RULE-10).
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle>{sectionName} — {activeRfp.ref_code}</CardTitle>
                  <CardDescription>Editable compliance-grounded draft with cited KB & Rule IDs.</CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(draftResult?.cited_kb_ids ?? []).map((kb) => (
                    <Badge key={kb} variant="info" className="font-mono text-[10px]">{kb}</Badge>
                  ))}
                  {(draftResult?.cited_rule_ids ?? []).map((rid) => (
                    <Badge key={rid} variant="outline" className="font-mono text-[10px]">{rid}</Badge>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <textarea
                value={editableDraft}
                onChange={(e) => setEditableDraft(e.target.value)}
                rows={13}
                placeholder='Click "Generate Grounded Draft" to produce an evidence-cited draft section...'
                className="w-full rounded-md border border-input bg-background p-3 font-sans text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground">
                  {draftSavedNotice ? 'Saved to localStorage!' : `Last updated: ${formatShortDate(activeRfp.deadline)}`}
                </span>
                <Button size="sm" variant="outline" onClick={handleSaveDraft}>
                  Save Edits
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ======================================================= */}
      {/* TAB 5: PIPELINE ANALYTICS & KPI RECONCILIATION (F5)     */}
      {/* ======================================================= */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Active', 'Submitted', 'Conditional Review', 'Blocked — KO Gap'].map((st) => (
                <Button
                  key={st}
                  size="sm"
                  variant={statusFilter === st ? 'default' : 'outline'}
                  onClick={() => setStatusFilter(st)}
                >
                  {st}
                </Button>
              ))}
            </div>
            <Badge variant="outline" className="font-mono text-xs">
              Reconciled from live state ({filteredRfps.length} RFPs)
            </Badge>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Pipeline Value</CardDescription>
                <CardTitle className="text-2xl tabular-nums text-primary">
                  {formatUSD(totalPipelineValue)}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground tabular-nums">
                {formatBDT(totalPipelineValue, state.tenant.fx_bdt_per_usd)} (Assumption: ৳{state.tenant.fx_bdt_per_usd}/USD)
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Avg. Compliance Readiness</CardDescription>
                <CardTitle className="text-2xl tabular-nums">{avgReadiness}%</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Formula: Met / Total Mandatory Clauses
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Avg. Win Probability</CardDescription>
                <CardTitle className="text-2xl tabular-nums">{avgWinProb}%</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Illustrative portfolio estimate
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Win-Probability & Compliance Readiness %</CardTitle>
                <CardDescription>Live comparison across filtered tenders.</CardDescription>
              </CardHeader>
              <CardContent className="h-[290px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="winProb" name="Win Prob %" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="readiness" name="Readiness %" fill="#0f766e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pipeline Value by Status (USD)</CardTitle>
                <CardDescription>Reconciled directly from active tenant RFPs.</CardDescription>
              </CardHeader>
              <CardContent className="h-[290px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label={(entry) => `${entry.name}: $${Math.round(entry.value / 1000)}k`}
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val: number) => formatUSD(val)} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
