import React, { useState } from 'react'
import { Download, Trash2, Database, ShieldAlert } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { KNOWLEDGE_BASE, KNOWLEDGE_RULES } from '@/data/knowledge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const TABLES = [
  { name: 'tenants', pk: 'id', cols: 'id, name, country, currency, bid_bond_credit_line_usd, fx_bdt_per_usd, created_at', desc: 'Organization workspace & bonding limits.' },
  { name: 'users_roles', pk: 'id', cols: 'id, tenant_id (FK), name, role, masked_email', desc: 'RBAC assignments with masked contact emails.' },
  { name: 'rfps', pk: 'id', cols: 'id, tenant_id (FK), ref_code, title, donor, budget_usd, deadline, status, go_nogo_score, readiness_pct, bid_bond_usd', desc: 'Core tender/grant opportunities with unique (tenant_id, ref_code).' },
  { name: 'requirements', pk: 'id', cols: 'id, rfp_id (FK), clause_code, text, is_knockout, status, cited_rule_id', desc: 'Extracted mandatory & knock-out compliance clauses.' },
  { name: 'proposal_drafts', pk: 'id', cols: 'id, rfp_id (FK), section_name, content, cited_kb_ids, confidence, status, updated_at', desc: 'Evidence-grounded proposal drafts.' },
  { name: 'knowledge_rules', pk: 'rule_id', cols: 'rule_id, category, title, condition, action, source', desc: 'RULE-01 through RULE-10 internal policy rules.' },
  { name: 'approvals', pk: 'id', cols: 'id, rfp_id (FK), action_type, requested_by, risk_level, status, reviewer, decided_at', desc: 'Human-in-the-loop governance decisions.' },
  { name: 'audit_logs', pk: 'id', cols: 'id, timestamp, actor, role, agent, action, rule_ids, confidence, approval_status, fallback_used, correlation_id', desc: 'Append-only immutable decision log.' },
]

export function DataPage() {
  const { exportJsonData, deleteAllLocalData, state } = useApp()
  const [notice, setNotice] = useState<string | null>(null)

  const handleExport = () => {
    const blob = new Blob([exportJsonData()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bidcraft-ai-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setNotice('Exported tenant JSON snapshot.')
    setTimeout(() => setNotice(null), 3000)
  }

  const handleDelete = () => {
    deleteAllLocalData()
    setNotice('Cleared browser localStorage and re-seeded fresh synthetic data.')
    setTimeout(() => setNotice(null), 4000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <Badge variant="warning">Synthetic Data Notice</Badge>
          <h1 className="font-serif text-3xl font-semibold">Data Dictionary & Governance</h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            All records shown in this demo belong to fictional organization <strong>{state.tenant.name}</strong>. No real personal data, client tenders, or API keys are stored.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </Button>
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            <Trash2 className="h-3.5 w-3.5" />
            Delete Local Data & Reset
          </Button>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-md border bg-muted text-xs font-medium">{notice}</div>
      )}

      <div className="grid sm:grid-cols-3 gap-4 text-xs">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Storage Location</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Demo: browser <code className="font-mono">localStorage</code> only. Production target: regional Supabase PostgreSQL (<code className="font-mono">/supabase/schema.sql</code>).
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Retention Policy</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Active proposal drafts retained <strong>180 days</strong>; immutable audit trail retained <strong>3 years</strong> for donor & compliance verification.
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Consent & Lineage</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Every AI output links via <code className="font-mono">correlation_id</code> to source RFP text, <code className="font-mono">rule_id</code>, and <code className="font-mono">kb_id</code>.
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-primary" />
            <CardTitle>Normalized Schema Dictionary (8 Core Tables)</CardTitle>
          </div>
          <CardDescription>Full DDL with foreign keys, indexes, and RLS policies is available in <code className="font-mono">/supabase/schema.sql</code>.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="py-2 pr-3">Table</th>
                <th className="py-2 pr-3">PK</th>
                <th className="py-2 pr-3">Columns & Relationships</th>
                <th className="py-2">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {TABLES.map((t) => (
                <tr key={t.name} className="border-b last:border-0 align-top">
                  <td className="py-2.5 pr-3 font-mono font-semibold text-primary whitespace-nowrap">{t.name}</td>
                  <td className="py-2.5 pr-3 font-mono">{t.pk}</td>
                  <td className="py-2.5 pr-3 font-mono text-[11px] text-muted-foreground">{t.cols}</td>
                  <td className="py-2.5">{t.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Internal Policy Rules (RULE-01 to RULE-10)</CardTitle>
            <CardDescription>Grounded policy sources — zero invented external URLs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 max-h-[380px] overflow-y-auto pr-1 text-xs">
            {KNOWLEDGE_RULES.map((r) => (
              <div key={r.rule_id} className="p-3 rounded-md border">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-primary">{r.rule_id}</span>
                  <Badge variant="outline" className="text-[10px]">{r.category}</Badge>
                </div>
                <div className="font-semibold">{r.title}</div>
                <div className="text-muted-foreground mt-0.5">{r.condition} → {r.action}</div>
                <div className="text-[10px] text-muted-foreground mt-1 italic">Source: {r.source}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Past-Performance Knowledge Base (KB-01 to KB-04)</CardTitle>
            <CardDescription>Synthetic project outcomes cited by Agent 3 (Drafting).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs">
            {KNOWLEDGE_BASE.map((kb) => (
              <div key={kb.kb_id} className="p-3 rounded-md border">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-primary">{kb.kb_id}</span>
                  <span className="font-mono text-muted-foreground">{kb.year} • US${kb.value_usd.toLocaleString()}</span>
                </div>
                <div className="font-semibold">{kb.title}</div>
                <div className="text-muted-foreground text-[11px]">{kb.client_type}</div>
                <p className="mt-1 text-foreground">{kb.outcome}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border-amber-300 dark:border-amber-900 bg-amber-50/40 dark:bg-amber-950/20">
        <CardContent className="p-4 text-xs flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>Synthetic Data Guarantee:</strong> All sample RFPs, financial figures, user emails, and project outcomes are synthetic fixtures created solely to demonstrate BidCraft AI&apos;s workflow.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
