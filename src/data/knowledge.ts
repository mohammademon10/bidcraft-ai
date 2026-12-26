import { KnowledgeBaseItem, KnowledgeRule } from '@/types/domain'

export const KNOWLEDGE_RULES: KnowledgeRule[] = [
  {
    rule_id: 'RULE-01',
    category: 'extraction',
    title: 'Mandatory clause extraction',
    condition: 'Every "shall / must / mandatory" clause in the tender notice.',
    action: 'Extract as a structured mandatory requirement linked to clause code.',
    source: 'Apex Bid Compliance Policy v2.4 — Section 3.1',
  },
  {
    rule_id: 'RULE-02',
    category: 'intake',
    title: 'Missing fields',
    condition: 'RFP text lacks a submission deadline or eligibility criteria.',
    action: 'List exact missing_fields and never invent deadlines or requirements.',
    source: 'Apex Bid Compliance Policy v2.4 — Section 3.4',
  },
  {
    rule_id: 'RULE-03',
    category: 'knockout',
    title: 'KO document gap',
    condition: 'Required ISO 27001, TIN/BIN, or 3-year audited financials missing from knowledge base.',
    action: 'Flag red KO Blocker, block auto-submission, and require human approval.',
    source: 'Apex Risk & Governance Standard v3.1 — Section 2.2',
  },
  {
    rule_id: 'RULE-04',
    category: 'scoring',
    title: 'Go/No-Go thresholds',
    condition: 'Weighted Score = Tech(0.40) + Elig(0.30) + Budget(0.20) + Timeline(0.10).',
    action: 'Score >= 75 = Go; 55 to <75 = Conditional Review; < 55 = No-Go.',
    source: 'Apex Bid Committee Charter v1.9 — Section 4.1',
  },
  {
    rule_id: 'RULE-05',
    category: 'finance',
    title: 'Bid bond calculation',
    condition: 'Standard 2.0% of total proposed bid value in USD or BDT (৳120/USD assumption).',
    action: 'Flag if bid bond exceeds tenant bid_bond_credit_line_usd (US$25,000 default).',
    source: 'Apex Treasury & Bonding Policy v2.0 — Section 1.5',
  },
  {
    rule_id: 'RULE-06',
    category: 'finance',
    title: 'Budget cap enforcement',
    condition: 'Proposed budget exceeds donor ceiling.',
    action: 'Trigger validation error and require human pricing revision before proceeding.',
    source: 'Apex Treasury & Bonding Policy v2.0 — Section 2.1',
  },
  {
    rule_id: 'RULE-07',
    category: 'sla',
    title: '48-hour submission lock',
    condition: 'Donor portal deadline is less than or equal to 48 hours away.',
    action: 'Lock mandatory compliance items and approvals for final submission readiness.',
    source: 'Apex Operations SLA Handbook v1.6 — Section 5.0',
  },
  {
    rule_id: 'RULE-08',
    category: 'intake',
    title: 'Duplicate tender detection',
    condition: 'Incoming tender reference ID already exists in the active tenant database.',
    action: 'Flag duplicate RFP warning and prevent accidental double-bidding.',
    source: 'Apex Bid Operations Manual v2.2 — Section 1.2',
  },
  {
    rule_id: 'RULE-09',
    category: 'privacy',
    title: 'PII redaction',
    condition: 'Contact phone numbers, email addresses, or national IDs detected in text/logs.',
    action: 'Mask PII before rendering in public demo views and append-only audit logs.',
    source: 'Apex Data Protection & Privacy Policy v1.3 — Section 3.0',
  },
  {
    rule_id: 'RULE-10',
    category: 'governance',
    title: 'Human approval gate',
    condition: 'KO Blocker overrides, bids above US$250,000, or final submission locks.',
    action: 'Require explicit Bid Director / Admin approval; never auto-approve.',
    source: 'Apex Risk & Governance Standard v3.1 — Section 6.1',
  },
]

export const KNOWLEDGE_BASE: KnowledgeBaseItem[] = [
  {
    kb_id: 'KB-01',
    title: 'Coastal Climate Resilience & Early Warning Programme',
    client_type: 'Multilateral Donor (UNDP-aligned consortium)',
    year: 2025,
    value_usd: 195000,
    sector: 'Climate Resilience & Adaptation',
    outcome: 'Delivered 42 community cyclone-preparedness dashboards across Khulna & Satkhira; 98% indicator attainment and 6-day early delivery.',
    keywords: ['climate', 'resilience', 'grant', 'undp', 'adaptation', 'flood', 'coastal', 'early warning', 'technical approach'],
  },
  {
    kb_id: 'KB-02',
    title: 'Municipal e-Governance & Digital Procurement Portal',
    client_type: 'National Public Agency (e-GP ecosystem)',
    year: 2024,
    value_usd: 310000,
    sector: 'Digital Government & e-GP',
    outcome: 'Digitized 180+ procurement workflows across 12 municipalities; cut tender evaluation cycle from 28 days to 9 days with full audit trails.',
    keywords: ['e-gp', 'egp', 'governance', 'portal', 'world bank', 'digital', 'procurement', 'software', 'platform'],
  },
  {
    kb_id: 'KB-03',
    title: 'District Health Information & Maternal Triage System',
    client_type: 'Bilateral Development Programme (FCDO/NGO)',
    year: 2025,
    value_usd: 240000,
    sector: 'Public Health Informatics',
    outcome: 'Connected 64 Upazila health complexes with offline-first reporting; improved quarterly reporting timeliness from 61% to 94%.',
    keywords: ['health', 'information', 'system', 'fcdo', 'maternal', 'clinic', 'dhis2', 'reporting', 'data'],
  },
  {
    kb_id: 'KB-04',
    title: 'Rural Microfinance MIS & Field Verification Suite',
    client_type: 'Development Finance Institution (ADB-aligned)',
    year: 2023,
    value_usd: 165000,
    sector: 'Financial Inclusion & MIS',
    outcome: 'Deployed mobile loan-tracking MIS for 14,500 rural borrowers across Rangpur & Rajshahi; reduced reconciliation discrepancies by 71%.',
    keywords: ['microfinance', 'mis', 'adb', 'financial', 'inclusion', 'loan', 'rural', 'monitoring'],
  },
]

// Organization's verified compliance vault (note: ISO 27001 is intentionally NOT present so RULE-03 triggers realistically!)
export const TENANT_DOCUMENT_VAULT = [
  { name: 'Valid TIN Certificate (Bangladesh NBR)', valid: true, key: 'tin' },
  { name: 'Valid BIN / VAT Registration Certificate', valid: true, key: 'bin' },
  { name: '3-Year Audited Financial Statements (FY23-FY25)', valid: true, key: 'audited financials' },
  { name: 'NGOAB / Trade License & Incorporation Certificate', valid: true, key: 'trade license' },
  { name: 'ISO 27001 Information Security Certification', valid: false, key: 'iso 27001' },
]

export function searchKnowledgeRules(query: string): KnowledgeRule[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return KNOWLEDGE_RULES.filter(
    (r) =>
      r.rule_id.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.condition.toLowerCase().includes(q) ||
      r.action.toLowerCase().includes(q)
  )
}

export function searchKnowledgeBase(query: string): KnowledgeBaseItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const tokens = q.split(/\s+/).filter((t) => t.length > 2)
  return KNOWLEDGE_BASE.filter((kb) => {
    const haystack = `${kb.kb_id} ${kb.title} ${kb.sector} ${kb.outcome} ${kb.keywords.join(' ')}`.toLowerCase()
    return tokens.some((tok) => haystack.includes(tok)) || haystack.includes(q)
  })
}
