import { z } from 'zod'

export type UserRole = 'Proposal Manager' | 'Compliance Reviewer' | 'Bid Director / Admin'
export type RfpStatus = 'Draft' | 'Active' | 'Conditional Review' | 'Blocked — KO Gap' | 'Submitted' | 'No-Go'
export type RequirementStatus = 'Met' | 'Missing' | 'Pending Review' | 'Waived'
export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical'
export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected'
export type Language = 'en' | 'bn'

export interface Tenant {
  id: string
  name: string
  country: string
  currency: string
  bid_bond_credit_line_usd: number
  fx_bdt_per_usd: number
  created_at: string
}

export interface UserRoleRecord {
  id: string
  tenant_id: string
  name: string
  role: UserRole
  masked_email: string
}

export interface Rfp {
  id: string
  tenant_id: string
  ref_code: string
  title: string
  donor: string
  budget_usd: number
  donor_ceiling_usd: number | null
  deadline: string | null
  status: RfpStatus
  go_nogo_score: number | null
  readiness_pct: number
  bid_bond_usd: number
  win_probability_pct: number
  raw_text: string
  missing_fields: string[]
  scores?: {
    technical_fit: number
    eligibility_compliance: number
    budget_margin_fit: number
    timeline_feasibility: number
  }
}

export interface Requirement {
  id: string
  rfp_id: string
  clause_code: string
  text: string
  is_knockout: boolean
  status: RequirementStatus
  cited_rule_id: string | null
}

export interface ProposalDraft {
  id: string
  rfp_id: string
  section_name: string
  content: string
  cited_kb_ids: string[]
  cited_rule_ids: string[]
  confidence: number
  status: 'Draft' | 'In Review' | 'Approved'
  updated_at: string
}

export interface KnowledgeRule {
  rule_id: string
  category: string
  title: string
  condition: string
  action: string
  source: string
}

export interface KnowledgeBaseItem {
  kb_id: string
  title: string
  client_type: string
  year: number
  value_usd: number
  sector: string
  outcome: string
  keywords: string[]
}

export interface ApprovalItem {
  id: string
  rfp_id: string
  rfp_ref_code: string
  rfp_title: string
  action_type: string
  requested_by: string
  risk_level: RiskLevel
  amount_usd: number
  status: ApprovalStatus
  reviewer: string | null
  notes?: string
  decided_at: string | null
  created_at: string
}

export interface AuditLogEntry {
  id: string
  timestamp: string
  actor: string
  role: UserRole | 'System'
  agent: string
  action: string
  rule_ids: string[]
  confidence: number | null
  approval_status: string
  fallback_used: boolean
  correlation_id: string
}

// ============================================================
// Zod Schemas for the 3-Agent Harness (Strict Output Validation)
// ============================================================

export const ExtractedRequirementSchema = z.object({
  clause_code: z.string(),
  text: z.string(),
  is_knockout: z.boolean(),
  status: z.enum(['Met', 'Missing', 'Pending Review', 'Waived']),
  cited_rule_id: z.string().nullable(),
})

export const Agent1IntakeOutputSchema = z.object({
  ref_code: z.string(),
  requirements: z.array(ExtractedRequirementSchema),
  knockout_flags: z.array(z.string()),
  missing_fields: z.array(z.string()),
  rule_ids: z.array(z.string()),
  confidence: z.number().min(0).max(1),
  explanation: z.string(),
  duplicate_detected: z.boolean(),
  injection_detected: z.boolean(),
  fallback_used: z.boolean(),
  correlation_id: z.string(),
})

export type Agent1IntakeOutput = z.infer<typeof Agent1IntakeOutputSchema>

export const Agent2RiskOutputSchema = z.object({
  go_nogo_score: z.number().min(0).max(100),
  recommendation: z.enum(['Go', 'Conditional Review', 'No-Go']),
  bid_bond_usd: z.number().min(0),
  bid_bond_exceeds_credit_line: z.boolean(),
  budget_cap_breached: z.boolean(),
  sla_locked_48h: z.boolean(),
  ko_blocker_active: z.boolean(),
  risk_level: z.enum(['Low', 'Medium', 'High', 'Critical']),
  evidence: z.array(z.string()),
  rule_ids: z.array(z.string()),
  requires_approval: z.boolean(),
  approval_reasons: z.array(z.string()),
  confidence: z.number().min(0).max(1),
  fallback_used: z.boolean(),
  correlation_id: z.string(),
})

export type Agent2RiskOutput = z.infer<typeof Agent2RiskOutputSchema>

export const Agent3DraftOutputSchema = z.object({
  section_name: z.string(),
  draft_text: z.string(),
  cited_kb_ids: z.array(z.string()),
  cited_rule_ids: z.array(z.string()),
  compliance_coverage_pct: z.number().min(0).max(100),
  grounded: z.boolean(),
  fallback_used: z.boolean(),
  correlation_id: z.string(),
})

export type Agent3DraftOutput = z.infer<typeof Agent3DraftOutputSchema>

export interface AppState {
  tenant: Tenant
  users: UserRoleRecord[]
  activeRole: UserRole
  activeRfpId: string
  language: Language
  darkMode: boolean
  rfps: Rfp[]
  requirements: Requirement[]
  drafts: ProposalDraft[]
  approvals: ApprovalItem[]
  auditLogs: AuditLogEntry[]
  guidedTourCompleted: boolean
  userDemoStep: number
  lastUpdated: string
}
