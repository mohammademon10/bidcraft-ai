import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, XCircle, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { formatDateTime, formatUSD } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function DemoAdminPage() {
  const { state, decideApproval } = useApp()
  const [notice, setNotice] = useState<string | null>(null)

  const handleDecision = (id: string, refCode: string, decision: 'Approved' | 'Rejected') => {
    decideApproval(id, decision)
    setNotice(`${decision} approval item for ${refCode}. Immutable audit log entry appended to /audit.`)
    setTimeout(() => setNotice(null), 5000)
  }

  const pendingCount = state.approvals.filter((a) => a.status === 'Pending').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-2">
          <Badge variant="info">One-Click Admin Oversight Demo (F7)</Badge>
          <h1 className="font-serif text-3xl font-semibold">Bid Director Approval Queue</h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Human-in-the-loop governance gate enforcing <strong>RULE-10</strong>: KO Blocker overrides, high-value bids (&gt; US$250,000), and final submission locks.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={pendingCount > 0 ? 'warning' : 'success'} className="text-xs px-3 py-1">
            {pendingCount} Pending Decision{pendingCount === 1 ? '' : 's'}
          </Badge>
          <Button asChild variant="outline" size="sm">
            <Link to="/audit">Open /audit <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-md border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 text-xs font-medium text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          {notice}
        </div>
      )}

      <div className="grid gap-4">
        {state.approvals.map((item) => (
          <Card key={item.id} className={item.risk_level === 'Critical' && item.status === 'Pending' ? 'border-red-300 dark:border-red-900' : ''}>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">{item.rfp_ref_code}</span>
                    <Badge
                      variant={
                        item.risk_level === 'Critical'
                          ? 'destructive'
                          : item.risk_level === 'High'
                            ? 'warning'
                            : 'info'
                      }
                    >
                      {item.risk_level} Risk
                    </Badge>
                    <Badge
                      variant={
                        item.status === 'Approved'
                          ? 'success'
                          : item.status === 'Rejected'
                            ? 'destructive'
                            : 'outline'
                      }
                    >
                      {item.status}
                    </Badge>
                    {item.amount_usd > 250000 && (
                      <Badge variant="destructive" className="text-[10px]">
                        &gt; US$250k Gate (RULE-10)
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-base">{item.action_type}</CardTitle>
                  <CardDescription>
                    {item.rfp_title} • Bid Value: <span className="font-mono font-medium text-foreground">{formatUSD(item.amount_usd)}</span> • Requested by {item.requested_by}
                  </CardDescription>
                </div>

                {item.status === 'Pending' ? (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleDecision(item.id, item.rfp_ref_code, 'Approved')}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDecision(item.id, item.rfp_ref_code, 'Rejected')}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Reject
                    </Button>
                  </div>
                ) : (
                  <div className="text-xs text-right text-muted-foreground">
                    <div>Decided by <span className="font-medium text-foreground">{item.reviewer}</span></div>
                    {item.decided_at && <div className="font-mono text-[10px]">{formatDateTime(item.decided_at)}</div>}
                  </div>
                )}
              </div>
            </CardHeader>
            {item.notes && (
              <CardContent className="pt-0">
                <div className="p-2.5 rounded-md bg-muted/40 border text-xs flex items-start gap-2 text-muted-foreground">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" />
                  <span>{item.notes}</span>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
