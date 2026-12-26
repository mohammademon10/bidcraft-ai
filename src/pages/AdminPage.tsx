import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Building2, Activity, RotateCcw, ArrowRight, ShieldCheck } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { UserRole } from '@/types/domain'
import { formatUSD } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const ROLES: { role: UserRole; perms: string }[] = [
  { role: 'Proposal Manager', perms: 'Ingest RFPs, extract requirements, generate grounded drafts.' },
  { role: 'Compliance Reviewer', perms: 'Verify clauses, flag KO document gaps, review 48h SLA readiness.' },
  { role: 'Bid Director / Admin', perms: 'Approve KO overrides, high-value bids (> US$250k), and inspect audit/governance.' },
]

export function AdminPage() {
  const { state, setActiveRole, resetDemoData } = useApp()

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge variant="info">Tenant & Governance Console</Badge>
          <h1 className="font-serif text-3xl font-semibold mt-1">Admin Control Center</h1>
          <p className="text-sm text-muted-foreground">Switch active RBAC roles, inspect tenant configuration, and reset synthetic data.</p>
        </div>
        <Button variant="outline" onClick={resetDemoData}>
          <RotateCcw className="h-4 w-4" />
          Reset Demo Data
        </Button>
      </div>

      {/* Role Switcher */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <CardTitle>Active Role Switcher (Simulated RBAC)</CardTitle>
          </div>
          <CardDescription>Remembered in tenant-scoped localStorage for this session.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
          {ROLES.map((item) => {
            const active = state.activeRole === item.role
            return (
              <button
                key={item.role}
                onClick={() => setActiveRole(item.role)}
                className={`text-left p-4 rounded-lg border transition-all ${
                  active
                    ? 'border-primary bg-primary/5 ring-1 ring-primary'
                    : 'hover:border-primary/40 bg-card'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-semibold text-sm">{item.role}</span>
                  {active && <Badge variant="default" className="text-[10px]">Active</Badge>}
                </div>
                <p className="text-xs text-muted-foreground">{item.perms}</p>
              </button>
            )
          })}
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" />
              <CardTitle>Tenant Overview</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Organization</span>
              <span className="font-medium">{state.tenant.name}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Country / Primary Market</span>
              <span className="font-medium">{state.tenant.country}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Bid-Bond Credit Line</span>
              <span className="font-mono font-medium">{formatUSD(state.tenant.bid_bond_credit_line_usd)}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Demo FX Rate (Assumption)</span>
              <span className="font-mono font-medium">US$1 = ৳{state.tenant.fx_bdt_per_usd}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">Data Backend Mode</span>
              <Badge variant="warning">Local Demo Mode (localStorage)</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <CardTitle>System Health & Governance Snapshot</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-md border bg-muted/30">
                <div className="text-muted-foreground">Seeded RFPs</div>
                <div className="text-2xl font-bold tabular-nums">{state.rfps.length}</div>
              </div>
              <div className="p-3 rounded-md border bg-muted/30">
                <div className="text-muted-foreground">Requirements</div>
                <div className="text-2xl font-bold tabular-nums">{state.requirements.length}</div>
              </div>
              <div className="p-3 rounded-md border bg-muted/30">
                <div className="text-muted-foreground">Pending Approvals</div>
                <div className="text-2xl font-bold tabular-nums">
                  {state.approvals.filter((a) => a.status === 'Pending').length}
                </div>
              </div>
              <div className="p-3 rounded-md border bg-muted/30">
                <div className="text-muted-foreground">Audit Events</div>
                <div className="text-2xl font-bold tabular-nums">{state.auditLogs.length}</div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                <ShieldCheck className="h-4 w-4" /> Zod Harness & RLS Schema Ready
              </span>
              <Button asChild size="sm" variant="outline">
                <Link to="/demo-admin">Manage Queue <ArrowRight className="h-3.5 w-3.5" /></Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
