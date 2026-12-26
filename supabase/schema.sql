-- BidCraft AI — Normalized PostgreSQL Schema (Supabase)
-- Production database schema with foreign keys, indexes, and Row Level Security (RLS).
-- Note: Local Demo Mode mirrors these exact tables in browser localStorage when live credentials are absent.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Tenants
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'Bangladesh',
  currency TEXT NOT NULL DEFAULT 'USD',
  bid_bond_credit_line_usd NUMERIC(14,2) NOT NULL DEFAULT 25000.00,
  fx_bdt_per_usd NUMERIC(10,4) NOT NULL DEFAULT 120.0000,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Users & Roles
CREATE TABLE users_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Proposal Manager', 'Compliance Reviewer', 'Bid Director / Admin')),
  masked_email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_users_roles_tenant ON users_roles(tenant_id);

-- 3. RFPs & Grants
CREATE TABLE rfps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  ref_code TEXT NOT NULL,
  title TEXT NOT NULL,
  donor TEXT NOT NULL,
  budget_usd NUMERIC(14,2) NOT NULL CHECK (budget_usd >= 0),
  donor_ceiling_usd NUMERIC(14,2),
  deadline TIMESTAMPTZ,
  status TEXT NOT NULL CHECK (status IN ('Draft', 'Active', 'Conditional Review', 'Blocked — KO Gap', 'Submitted', 'No-Go')),
  go_nogo_score NUMERIC(5,2),
  readiness_pct NUMERIC(5,2) NOT NULL DEFAULT 0,
  bid_bond_usd NUMERIC(14,2) NOT NULL DEFAULT 0,
  raw_text TEXT,
  missing_fields JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(tenant_id, ref_code)
);
CREATE INDEX idx_rfps_tenant_status ON rfps(tenant_id, status);
CREATE INDEX idx_rfps_deadline ON rfps(deadline);

-- 4. Requirements
CREATE TABLE requirements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rfp_id UUID NOT NULL REFERENCES rfps(id) ON DELETE CASCADE,
  clause_code TEXT NOT NULL,
  text TEXT NOT NULL,
  is_knockout BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL CHECK (status IN ('Met', 'Missing', 'Pending Review', 'Waived')),
  cited_rule_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_requirements_rfp ON requirements(rfp_id);
CREATE INDEX idx_requirements_ko ON requirements(rfp_id, is_knockout);

-- 5. Proposal Drafts
CREATE TABLE proposal_drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rfp_id UUID NOT NULL REFERENCES rfps(id) ON DELETE CASCADE,
  section_name TEXT NOT NULL,
  content TEXT NOT NULL,
  cited_kb_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  cited_rule_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence NUMERIC(4,3) NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('Draft', 'In Review', 'Approved')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_proposal_drafts_rfp ON proposal_drafts(rfp_id);

-- 6. Knowledge Rules
CREATE TABLE knowledge_rules (
  rule_id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  condition TEXT NOT NULL,
  action TEXT NOT NULL,
  source TEXT NOT NULL
);

-- 7. Past-Performance Knowledge Base
CREATE TABLE knowledge_base (
  kb_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  client_type TEXT NOT NULL,
  year INT NOT NULL,
  value_usd NUMERIC(14,2) NOT NULL,
  sector TEXT NOT NULL,
  outcome TEXT NOT NULL,
  keywords JSONB NOT NULL DEFAULT '[]'::jsonb
);

-- 8. Approvals (Human-in-the-loop)
CREATE TABLE approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rfp_id UUID NOT NULL REFERENCES rfps(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL,
  requested_by TEXT NOT NULL,
  risk_level TEXT NOT NULL CHECK (risk_level IN ('Low', 'Medium', 'High', 'Critical')),
  status TEXT NOT NULL CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  reviewer TEXT,
  notes TEXT,
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_approvals_rfp_status ON approvals(rfp_id, status);

-- 9. Audit Logs (Append-Only)
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) ON DELETE SET NULL,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT now(),
  actor TEXT NOT NULL,
  role TEXT NOT NULL,
  agent TEXT NOT NULL,
  action TEXT NOT NULL,
  rule_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence NUMERIC(4,3),
  approval_status TEXT NOT NULL,
  fallback_used BOOLEAN NOT NULL DEFAULT false,
  correlation_id TEXT NOT NULL
);
CREATE INDEX idx_audit_logs_ts ON audit_logs(timestamp DESC);
CREATE INDEX idx_audit_logs_corr ON audit_logs(correlation_id);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE users_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rfps ENABLE ROW LEVEL SECURITY;
ALTER TABLE requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposal_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_base ENABLE ROW LEVEL SECURITY;
ALTER TABLE approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Tenant-scoped read policies (authenticated users scoped via JWT tenant_id claim)
CREATE POLICY "tenant_isolation_select" ON rfps
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid);

CREATE POLICY "tenant_isolation_insert" ON rfps
  FOR INSERT WITH CHECK (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid);

CREATE POLICY "tenant_isolation_update" ON rfps
  FOR UPDATE USING (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid);

CREATE POLICY "requirements_by_tenant" ON requirements
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM rfps
      WHERE rfps.id = requirements.rfp_id
        AND rfps.tenant_id = (auth.jwt() ->> 'tenant_id')::uuid
    )
  );

CREATE POLICY "drafts_by_tenant" ON proposal_drafts
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM rfps
      WHERE rfps.id = proposal_drafts.rfp_id
        AND rfps.tenant_id = (auth.jwt() ->> 'tenant_id')::uuid
    )
  );

CREATE POLICY "approvals_read_by_tenant" ON approvals
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM rfps
      WHERE rfps.id = approvals.rfp_id
        AND rfps.tenant_id = (auth.jwt() ->> 'tenant_id')::uuid
    )
  );

-- Only Bid Director / Admin may update approval status
CREATE POLICY "approvals_decide_admin_only" ON approvals
  FOR UPDATE USING (
    (auth.jwt() ->> 'role') = 'Bid Director / Admin'
    AND EXISTS (
      SELECT 1 FROM rfps
      WHERE rfps.id = approvals.rfp_id
        AND rfps.tenant_id = (auth.jwt() ->> 'tenant_id')::uuid
    )
  );

-- Knowledge rules & KB are read-only reference tables for authenticated users
CREATE POLICY "knowledge_rules_read" ON knowledge_rules FOR SELECT USING (true);
CREATE POLICY "knowledge_base_read" ON knowledge_base FOR SELECT USING (true);

-- Append-Only Audit Log: INSERT & SELECT allowed, UPDATE & DELETE explicitly denied
CREATE POLICY "audit_logs_select_tenant" ON audit_logs
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid);

CREATE POLICY "audit_logs_insert_only" ON audit_logs
  FOR INSERT WITH CHECK (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid);

CREATE POLICY "audit_logs_no_update" ON audit_logs
  FOR UPDATE USING (false);

CREATE POLICY "audit_logs_no_delete" ON audit_logs
  FOR DELETE USING (false);
