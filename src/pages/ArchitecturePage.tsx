import React from 'react'
import { ArrowDown, ArrowRight, Cpu, Database, ShieldCheck, Layers, BookOpen, ScrollText } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function ArchitecturePage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Badge variant="info">System Design & Agent Harness</Badge>
        <h1 className="font-serif text-3xl font-semibold">System Architecture</h1>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Data-flow diagram showing how the React frontend, Local Demo / Supabase layer, 3-agent Zod-validated harness, knowledge retrieval, and append-only audit log interact.
        </p>
      </div>

      {/* Layered Visual Flow */}
      <div className="grid gap-4">
        <Card className="border-primary/40 bg-primary/5">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Layers className="h-4 w-4 text-primary" /><CardTitle>1. Presentation Layer (React + TypeScript + Vite + Tailwind)</CardTitle></div>
              <Badge variant="outline">12 Public Routes</Badge>
            </div>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-4 gap-2 text-xs">
            <div className="p-2.5 rounded bg-card border">Landing & Marketing (/)</div>
            <div className="p-2.5 rounded bg-card border">5-Tab Workspace (/app/*)</div>
            <div className="p-2.5 rounded bg-card border">Guided Demos (/demo-*)</div>
            <div className="p-2.5 rounded bg-card border">Governance & Pitch (/audit, /security, /pitchdeck)</div>
          </CardContent>
        </Card>

        <div className="flex justify-center"><ArrowDown className="h-5 w-5 text-muted-foreground" /></div>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Cpu className="h-4 w-4 text-primary" /><CardTitle>2. Coordinated Orchestrator & 3-Agent Harness (Zod-Validated)</CardTitle></div>
              <Badge variant="warning">Demo Simulation Fallback</Badge>
            </div>
            <CardDescription>Strict JSON schema validation before rendering; prompt-injection sanitizer active on all untrusted inputs.</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-md border bg-muted/30 space-y-1">
              <div className="font-semibold text-primary">Agent 1: Intake & Compliance</div>
              <div className="text-muted-foreground">Extracts mandatory & KO clauses, flags missing_fields, masks PII.</div>
              <div className="font-mono text-[10px]">Tools: read_rfps, search_knowledge (max 1 retry)</div>
            </div>
            <div className="p-3 rounded-md border bg-muted/30 space-y-1">
              <div className="font-semibold text-primary">Agent 2: Risk & Go/No-Go</div>
              <div className="text-muted-foreground">Computes 40/30/20/10 score, 2% Bid Bond, budget cap & KO blockers.</div>
              <div className="font-mono text-[10px]">Tools: read_rfps, calculate_score, flag_risk</div>
            </div>
            <div className="p-3 rounded-md border bg-muted/30 space-y-1">
              <div className="font-semibold text-primary">Agent 3: Proposal Drafting</div>
              <div className="text-muted-foreground">Generates compliance-grounded drafts citing KB-01–KB-04.</div>
              <div className="font-mono text-[10px]">Tools: create_draft, append_audit_log</div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center"><ArrowDown className="h-5 w-5 text-muted-foreground" /></div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /><CardTitle className="text-sm">3. Knowledge Retrieval</CardTitle></div>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Keyword & category lookup over <code className="font-mono">RULE-01..RULE-10</code>, <code className="font-mono">KB-01..KB-04</code>, and tenant document vault. Returns <em>&ldquo;No matching rule found&rdquo;</em> when ungrounded.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2"><Database className="h-4 w-4 text-primary" /><CardTitle className="text-sm">4. Persistence Layer</CardTitle></div>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Active Demo: tenant-scoped browser <code className="font-mono">localStorage</code>.<br />
              Production: Supabase PostgreSQL (<code className="font-mono">/supabase/schema.sql</code>) with JWT tenant isolation RLS.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2"><ScrollText className="h-4 w-4 text-primary" /><CardTitle className="text-sm">5. Append-Only Audit Log</CardTitle></div>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Every agent decision and Bid Director approval logs timestamp, actor, rule_ids, confidence, fallback_used, and <code className="font-mono">correlation_id</code>.
            </CardContent>
          </Card>
        </div>

        <Card className="border-emerald-300 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20">
          <CardContent className="p-4 flex flex-wrap items-center gap-2 text-xs">
            <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            <span className="font-semibold">Security Boundaries:</span>
            <span>XSS Sanitization</span><ArrowRight className="h-3 w-3" />
            <span>PII Redaction (RULE-09)</span><ArrowRight className="h-3 w-3" />
            <span>Prompt-Injection Guard</span><ArrowRight className="h-3 w-3" />
            <span>Human Approval Gate (RULE-10)</span>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
