import { AppState } from '@/types/domain'
import { daysFromNow } from '@/lib/utils'

export const STORAGE_KEY = 'bidcraft_ai_state_v1'

export function createSeedState(): AppState {
  const tenantId = 'tenant-apex-dhaka'

  return {
    tenant: {
      id: tenantId,
      name: 'Apex Development & Tech Advisory Ltd.',
      country: 'Bangladesh',
      currency: 'USD',
      bid_bond_credit_line_usd: 25000,
      fx_bdt_per_usd: 120,
      created_at: daysFromNow(-180),
    },
    users: [
      {
        id: 'u-01',
        tenant_id: tenantId,
        name: 'Nadia Rahman',
        role: 'Proposal Manager',
        masked_email: 'n***@apexadvisory-demo.bd',
      },
      {
        id: 'u-02',
        tenant_id: tenantId,
        name: 'Tanvir Hossain',
        role: 'Compliance Reviewer',
        masked_email: 't***@apexadvisory-demo.bd',
      },
      {
        id: 'u-03',
        tenant_id: tenantId,
        name: 'Farhana Karim',
        role: 'Bid Director / Admin',
        masked_email: 'f***@apexadvisory-demo.bd',
      },
    ],
    activeRole: 'Proposal Manager',
    activeRfpId: 'rfp-01',
    language: 'en',
    darkMode: false,
    guidedTourCompleted: false,
    userDemoStep: 0,
    lastUpdated: new Date().toISOString(),
    rfps: [
      {
        id: 'rfp-01',
        tenant_id: tenantId,
        ref_code: 'UNDP-BD-2026-041',
        title: 'Climate Resilience Grant — Coastal Early Warning Platform',
        donor: 'UNDP',
        budget_usd: 180000,
        donor_ceiling_usd: 200000,
        deadline: daysFromNow(14),
        status: 'Active',
        go_nogo_score: 83.0,
        readiness_pct: 100,
        bid_bond_usd: 3600,
        win_probability_pct: 74,
        missing_fields: [],
        scores: {
          technical_fit: 85,
          eligibility_compliance: 90,
          budget_margin_fit: 70,
          timeline_feasibility: 80,
        },
        raw_text: `Tender Reference: UNDP-BD-2026-041
Title: Climate Resilience Grant — Coastal Early Warning Platform
Donor Ceiling: USD 200,000
Proposed Budget: USD 180,000
Submission Deadline: ${daysFromNow(14).slice(0, 10)} 17:00 BST
1. The bidder shall hold a valid TIN and BIN registration certificate issued in Bangladesh.
2. The bidder must submit 3-year audited financials demonstrating positive operating cash flow.
3. The proposal shall include a Technical Approach grounded in coastal climate resilience and early warning dashboards.
4. Mandatory eligibility requirement: submit at least two past-performance references for donor-funded programmes.
5. Contact for clarifications: p***@undp-demo.org, phone +8801***-******.`,
      },
      {
        id: 'rfp-02',
        tenant_id: tenantId,
        ref_code: 'WB-eGP-2026-118',
        title: 'National Digital Procurement & e-GP Analytics Modernization',
        donor: 'World Bank',
        budget_usd: 340000,
        donor_ceiling_usd: 350000,
        deadline: daysFromNow(9),
        status: 'Blocked — KO Gap',
        go_nogo_score: 68.5,
        readiness_pct: 67,
        bid_bond_usd: 6800,
        win_probability_pct: 42,
        missing_fields: [],
        scores: {
          technical_fit: 82,
          eligibility_compliance: 45,
          budget_margin_fit: 75,
          timeline_feasibility: 72,
        },
        raw_text: `Tender Reference: WB-eGP-2026-118
Title: National Digital Procurement & e-GP Analytics Modernization
Donor Ceiling: USD 350,000
Proposed Budget: USD 340,000
Submission Deadline: ${daysFromNow(9).slice(0, 10)} 14:00 BST
1. Mandatory Knock-Out Clause: The firm must possess an active ISO 27001 certification at bid submission.
2. The bidder shall provide a valid TIN/BIN certificate and 3-year audited financials.
3. The technical proposal must describe role-based access control, audit logging, and high-availability deployment.
4. Bid bond of 2.0% of total bid value shall accompany the financial envelope.`,
      },
      {
        id: 'rfp-03',
        tenant_id: tenantId,
        ref_code: 'ADB-BD-2026-072',
        title: 'Rural Microfinance MIS & Field Monitoring Rollout',
        donor: 'ADB',
        budget_usd: 155000,
        donor_ceiling_usd: 170000,
        deadline: daysFromNow(21),
        status: 'Active',
        go_nogo_score: 79.0,
        readiness_pct: 100,
        bid_bond_usd: 3100,
        win_probability_pct: 68,
        missing_fields: [],
        scores: {
          technical_fit: 80,
          eligibility_compliance: 85,
          budget_margin_fit: 72,
          timeline_feasibility: 71,
        },
        raw_text: `Tender Reference: ADB-BD-2026-072
Title: Rural Microfinance MIS & Field Monitoring Rollout
Donor Ceiling: USD 170,000
Proposed Budget: USD 155,000
Submission Deadline: ${daysFromNow(21).slice(0, 10)} 16:00 BST
1. The bidder shall deliver offline-capable mobile data collection for field officers.
2. Mandatory: valid TIN/BIN and 3-year audited financials must be attached.
3. The vendor must provide a training plan covering 8 regional branches.`,
      },
      {
        id: 'rfp-04',
        tenant_id: tenantId,
        ref_code: 'FCDO-BD-2026-019',
        title: 'District Maternal Health Information Integration',
        donor: 'FCDO',
        budget_usd: 220000,
        donor_ceiling_usd: 240000,
        deadline: daysFromNow(18),
        status: 'Submitted',
        go_nogo_score: 86.5,
        readiness_pct: 100,
        bid_bond_usd: 4400,
        win_probability_pct: 81,
        missing_fields: [],
        scores: {
          technical_fit: 90,
          eligibility_compliance: 92,
          budget_margin_fit: 78,
          timeline_feasibility: 73,
        },
        raw_text: `Tender Reference: FCDO-BD-2026-019
Title: District Maternal Health Information Integration
Donor Ceiling: USD 240,000
Proposed Budget: USD 220,000
Submission Deadline: ${daysFromNow(18).slice(0, 10)} 17:00 BST
1. The implementing partner shall integrate with existing DHIS2 district reporting nodes.
2. Mandatory: demonstrate prior health information system delivery in South Asia.`,
      },
      {
        id: 'rfp-05',
        tenant_id: tenantId,
        ref_code: 'eGP-PWD-2026-304',
        title: 'Smart Civic Infrastructure Maintenance Tracking Portal',
        donor: 'Bangladesh e-GP',
        budget_usd: 140000,
        donor_ceiling_usd: 150000,
        deadline: daysFromNow(1),
        status: 'Conditional Review',
        go_nogo_score: 64.0,
        readiness_pct: 67,
        bid_bond_usd: 2800,
        win_probability_pct: 51,
        missing_fields: [],
        scores: {
          technical_fit: 68,
          eligibility_compliance: 70,
          budget_margin_fit: 60,
          timeline_feasibility: 38,
        },
        raw_text: `Tender Reference: eGP-PWD-2026-304
Title: Smart Civic Infrastructure Maintenance Tracking Portal
Donor Ceiling: USD 150,000
Proposed Budget: USD 140,000
Submission Deadline: ${daysFromNow(1).slice(0, 10)} 12:00 BST
1. All mandatory e-GP tender security receipts shall be uploaded 48 hours prior to deadline.
2. The bidder must provide a valid Trade License and TIN certificate.`,
      },
      {
        id: 'rfp-06',
        tenant_id: tenantId,
        ref_code: 'EU-BD-2026-088',
        title: 'Green SME Supply-Chain Carbon Reporting Grant',
        donor: 'EU Delegation',
        budget_usd: 295000,
        donor_ceiling_usd: 280000,
        deadline: daysFromNow(28),
        status: 'Submitted',
        go_nogo_score: 76.5,
        readiness_pct: 100,
        bid_bond_usd: 5900,
        win_probability_pct: 65,
        missing_fields: [],
        scores: {
          technical_fit: 82,
          eligibility_compliance: 88,
          budget_margin_fit: 52,
          timeline_feasibility: 69,
        },
        raw_text: `Tender Reference: EU-BD-2026-088
Title: Green SME Supply-Chain Carbon Reporting Grant
Donor Ceiling: USD 280,000
Proposed Budget: USD 295,000
Submission Deadline: ${daysFromNow(28).slice(0, 10)} 17:00 BST
1. Applicant must partner with at least 20 export-oriented SMEs in Dhaka division.
2. Proposed grant budget shall not exceed the donor ceiling without written waiver.`,
      },
    ],
    // 18 extracted requirements (3 per RFP)
    requirements: [
      { id: 'req-01', rfp_id: 'rfp-01', clause_code: 'C-1.1', text: 'Valid TIN and BIN registration certificate issued in Bangladesh.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-01' },
      { id: 'req-02', rfp_id: 'rfp-01', clause_code: 'C-1.2', text: '3-year audited financials demonstrating positive operating cash flow.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-03' },
      { id: 'req-03', rfp_id: 'rfp-01', clause_code: 'C-1.3', text: 'Technical Approach grounded in coastal climate resilience and early warning.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-01' },

      { id: 'req-04', rfp_id: 'rfp-02', clause_code: 'C-2.1', text: 'Active ISO 27001 information security certification at bid submission.', is_knockout: true, status: 'Missing', cited_rule_id: 'RULE-03' },
      { id: 'req-05', rfp_id: 'rfp-02', clause_code: 'C-2.2', text: 'Valid TIN/BIN certificate and 3-year audited financials.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-01' },
      { id: 'req-06', rfp_id: 'rfp-02', clause_code: 'C-2.3', text: 'Architecture plan covering RBAC, audit logging, and high availability.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-01' },

      { id: 'req-07', rfp_id: 'rfp-03', clause_code: 'C-3.1', text: 'Offline-capable mobile data collection for rural field officers.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-01' },
      { id: 'req-08', rfp_id: 'rfp-03', clause_code: 'C-3.2', text: 'Valid TIN/BIN and 3-year audited financials attached.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-03' },
      { id: 'req-09', rfp_id: 'rfp-03', clause_code: 'C-3.3', text: 'Training rollout plan covering 8 regional branches.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-01' },

      { id: 'req-10', rfp_id: 'rfp-04', clause_code: 'C-4.1', text: 'Integration with existing DHIS2 district reporting nodes.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-01' },
      { id: 'req-11', rfp_id: 'rfp-04', clause_code: 'C-4.2', text: 'Prior health information system delivery in South Asia.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-01' },
      { id: 'req-12', rfp_id: 'rfp-04', clause_code: 'C-4.3', text: 'Quarterly data quality assurance and SLA commitment.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-07' },

      { id: 'req-13', rfp_id: 'rfp-05', clause_code: 'C-5.1', text: 'Upload e-GP tender security receipts 48 hours prior to deadline.', is_knockout: true, status: 'Pending Review', cited_rule_id: 'RULE-07' },
      { id: 'req-14', rfp_id: 'rfp-05', clause_code: 'C-5.2', text: 'Valid Trade License and TIN certificate.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-03' },
      { id: 'req-15', rfp_id: 'rfp-05', clause_code: 'C-5.3', text: 'Maintenance ticket SLA escalation workflow.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-01' },

      { id: 'req-16', rfp_id: 'rfp-06', clause_code: 'C-6.1', text: 'Partnership letters with 20 export-oriented SMEs.', is_knockout: false, status: 'Met', cited_rule_id: 'RULE-01' },
      { id: 'req-17', rfp_id: 'rfp-06', clause_code: 'C-6.2', text: 'Proposed grant budget within donor ceiling or approved waiver.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-06' },
      { id: 'req-18', rfp_id: 'rfp-06', clause_code: 'C-6.3', text: '3-year audited financials and governance charter.', is_knockout: true, status: 'Met', cited_rule_id: 'RULE-03' },
    ],
    // 6 proposal drafts
    drafts: [
      {
        id: 'drf-01',
        rfp_id: 'rfp-01',
        section_name: 'Technical Approach',
        content: 'Apex Development & Tech Advisory Ltd. proposes a modular coastal early warning platform building directly on our verified delivery in KB-01 (42 community cyclone-preparedness dashboards across Khulna & Satkhira with 98% indicator attainment). All mandatory compliance items (RULE-01, RULE-03) are verified in our active vault.',
        cited_kb_ids: ['KB-01'],
        cited_rule_ids: ['RULE-01', 'RULE-03'],
        confidence: 0.91,
        status: 'Approved',
        updated_at: daysFromNow(-2),
      },
      {
        id: 'drf-02',
        rfp_id: 'rfp-02',
        section_name: 'Executive Summary',
        content: 'Draft held pending human approval due to active KO Blocker: ISO 27001 certification missing (RULE-03). Technical delivery model references KB-02 (Municipal e-Governance & Digital Procurement Portal, 180+ digitized workflows).',
        cited_kb_ids: ['KB-02'],
        cited_rule_ids: ['RULE-03', 'RULE-10'],
        confidence: 0.72,
        status: 'Draft',
        updated_at: daysFromNow(-1),
      },
      {
        id: 'drf-03',
        rfp_id: 'rfp-03',
        section_name: 'Past Performance & Methodology',
        content: 'Drawing on KB-04 (Rural Microfinance MIS serving 14,500 borrowers with 71% lower reconciliation discrepancies), our team will deploy offline-first Android sync across 8 regional branches.',
        cited_kb_ids: ['KB-04'],
        cited_rule_ids: ['RULE-01'],
        confidence: 0.89,
        status: 'In Review',
        updated_at: daysFromNow(-3),
      },
      {
        id: 'drf-04',
        rfp_id: 'rfp-04',
        section_name: 'Technical Approach',
        content: 'Our DHIS2 integration plan builds on KB-03 (64 Upazila health complexes connected, reporting timeliness raised from 61% to 94%). All SLA commitments comply with RULE-07.',
        cited_kb_ids: ['KB-03'],
        cited_rule_ids: ['RULE-01', 'RULE-07'],
        confidence: 0.93,
        status: 'Approved',
        updated_at: daysFromNow(-4),
      },
      {
        id: 'drf-05',
        rfp_id: 'rfp-05',
        section_name: 'Implementation Timeline',
        content: 'Compressed 18-hour readiness sprint required prior to e-GP deadline lock (RULE-07). Reuses core ticket workflow modules from KB-02.',
        cited_kb_ids: ['KB-02'],
        cited_rule_ids: ['RULE-07'],
        confidence: 0.76,
        status: 'In Review',
        updated_at: daysFromNow(-1),
      },
      {
        id: 'drf-06',
        rfp_id: 'rfp-06',
        section_name: 'Budget Justification',
        content: 'Submitted with revised pricing alignment acknowledging the EU donor ceiling constraint (RULE-06) and climate data verification controls from KB-01.',
        cited_kb_ids: ['KB-01'],
        cited_rule_ids: ['RULE-06'],
        confidence: 0.84,
        status: 'Approved',
        updated_at: daysFromNow(-5),
      },
    ],
    // 4 pending approvals (including one > US$250,000!)
    approvals: [
      {
        id: 'apr-01',
        rfp_id: 'rfp-02',
        rfp_ref_code: 'WB-eGP-2026-118',
        rfp_title: 'National Digital Procurement & e-GP Analytics Modernization',
        action_type: 'High-Value Bid (> US$250,000) & KO Override Review',
        requested_by: 'Nadia Rahman',
        risk_level: 'Critical',
        amount_usd: 340000,
        status: 'Pending',
        reviewer: null,
        notes: 'Bid exceeds US$250,000 threshold (RULE-10) and is missing active ISO 27001 certification (RULE-03).',
        decided_at: null,
        created_at: daysFromNow(-2),
      },
      {
        id: 'apr-02',
        rfp_id: 'rfp-05',
        rfp_ref_code: 'eGP-PWD-2026-304',
        rfp_title: 'Smart Civic Infrastructure Maintenance Tracking Portal',
        action_type: '48-Hour SLA Submission Lock Waiver',
        requested_by: 'Tanvir Hossain',
        risk_level: 'High',
        amount_usd: 140000,
        status: 'Pending',
        reviewer: null,
        notes: 'Deadline is within 48 hours (RULE-07). Tender security receipt verification in progress.',
        decided_at: null,
        created_at: daysFromNow(-1),
      },
      {
        id: 'apr-03',
        rfp_id: 'rfp-01',
        rfp_ref_code: 'UNDP-BD-2026-041',
        rfp_title: 'Climate Resilience Grant — Coastal Early Warning Platform',
        action_type: 'Final Submission Lock Approval',
        requested_by: 'Nadia Rahman',
        risk_level: 'Medium',
        amount_usd: 180000,
        status: 'Pending',
        reviewer: null,
        notes: 'Weighted score 83.0 (Go). All mandatory clauses met. Pending Bid Director final lock.',
        decided_at: null,
        created_at: daysFromNow(-1),
      },
      {
        id: 'apr-04',
        rfp_id: 'rfp-06',
        rfp_ref_code: 'EU-BD-2026-088',
        rfp_title: 'Green SME Supply-Chain Carbon Reporting Grant',
        action_type: 'Budget Cap Revision Approval',
        requested_by: 'Nadia Rahman',
        risk_level: 'High',
        amount_usd: 295000,
        status: 'Pending',
        reviewer: null,
        notes: 'Original proposed budget exceeded US$280,000 donor ceiling (RULE-06) and > US$250,000 (RULE-10).',
        decided_at: null,
        created_at: daysFromNow(-3),
      },
    ],
    // 10 historical audit logs
    auditLogs: [
      { id: 'aud-01', timestamp: daysFromNow(-7), actor: 'Nadia Rahman', role: 'Proposal Manager', agent: 'Intake & Compliance Agent', action: 'Extracted 3 mandatory clauses for FCDO-BD-2026-019', rule_ids: ['RULE-01', 'RULE-09'], confidence: 0.94, approval_status: 'Auto-Logged', fallback_used: true, correlation_id: 'corr-seed-001' },
      { id: 'aud-02', timestamp: daysFromNow(-6), actor: 'Tanvir Hossain', role: 'Compliance Reviewer', agent: 'Risk & Go/No-Go Agent', action: 'Verified DHIS2 prior performance & TIN/BIN for FCDO-BD-2026-019', rule_ids: ['RULE-03', 'RULE-04'], confidence: 0.92, approval_status: 'Approved', fallback_used: true, correlation_id: 'corr-seed-002' },
      { id: 'aud-03', timestamp: daysFromNow(-5), actor: 'Farhana Karim', role: 'Bid Director / Admin', agent: 'Human Governance Gate', action: 'Approved final submission lock for EU-BD-2026-088 (pending budget note)', rule_ids: ['RULE-06', 'RULE-10'], confidence: 1.0, approval_status: 'Approved', fallback_used: false, correlation_id: 'corr-seed-003' },
      { id: 'aud-04', timestamp: daysFromNow(-4), actor: 'Nadia Rahman', role: 'Proposal Manager', agent: 'Proposal Drafting Agent', action: 'Generated grounded Technical Approach citing KB-03 for FCDO-BD-2026-019', rule_ids: ['RULE-01', 'RULE-07'], confidence: 0.93, approval_status: 'Approved', fallback_used: true, correlation_id: 'corr-seed-004' },
      { id: 'aud-05', timestamp: daysFromNow(-3), actor: 'Nadia Rahman', role: 'Proposal Manager', agent: 'Intake & Compliance Agent', action: 'Extracted requirements for ADB-BD-2026-072', rule_ids: ['RULE-01', 'RULE-03'], confidence: 0.90, approval_status: 'Auto-Logged', fallback_used: true, correlation_id: 'corr-seed-005' },
      { id: 'aud-06', timestamp: daysFromNow(-2), actor: 'System', role: 'System', agent: 'Risk & Go/No-Go Agent', action: 'Raised red KO Blocker on WB-eGP-2026-118: ISO 27001 missing from vault', rule_ids: ['RULE-03', 'RULE-10'], confidence: 0.97, approval_status: 'Blocked — Human Required', fallback_used: true, correlation_id: 'corr-seed-006' },
      { id: 'aud-07', timestamp: daysFromNow(-2), actor: 'Nadia Rahman', role: 'Proposal Manager', agent: 'Intake & Compliance Agent', action: 'PII redaction applied to UNDP-BD-2026-041 donor contact block', rule_ids: ['RULE-09'], confidence: 0.99, approval_status: 'Auto-Logged', fallback_used: true, correlation_id: 'corr-seed-007' },
      { id: 'aud-08', timestamp: daysFromNow(-1), actor: 'Nadia Rahman', role: 'Proposal Manager', agent: 'Risk & Go/No-Go Agent', action: 'Computed Go/No-Go score 83.0 (Go) and Bid Bond US$3,600 for UNDP-BD-2026-041', rule_ids: ['RULE-04', 'RULE-05'], confidence: 0.96, approval_status: 'Pending Final Lock', fallback_used: true, correlation_id: 'corr-seed-008' },
      { id: 'aud-09', timestamp: daysFromNow(-1), actor: 'Tanvir Hossain', role: 'Compliance Reviewer', agent: 'Risk & Go/No-Go Agent', action: 'Flagged 48-hour SLA lock proximity for eGP-PWD-2026-304', rule_ids: ['RULE-07'], confidence: 0.95, approval_status: 'Pending Review', fallback_used: true, correlation_id: 'corr-seed-009' },
      { id: 'aud-10', timestamp: daysFromNow(0), actor: 'System', role: 'System', agent: 'Orchestrator', action: 'Initialized Demo Simulation Mode with 18 requirements, 6 RFPs, and 4 pending approvals', rule_ids: ['RULE-01', 'RULE-02', 'RULE-03'], confidence: 1.0, approval_status: 'Auto-Logged', fallback_used: true, correlation_id: 'corr-seed-010' },
    ],
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const seed = createSeedState()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
      return seed
    }
    const parsed = JSON.parse(raw) as AppState
    if (!parsed || !Array.isArray(parsed.rfps) || parsed.rfps.length === 0) {
      const seed = createSeedState()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
      return seed
    }
    return parsed
  } catch {
    return createSeedState()
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}
