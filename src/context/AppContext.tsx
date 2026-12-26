import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  AppState,
  AuditLogEntry,
  Language,
  ProposalDraft,
  Requirement,
  Rfp,
  RfpStatus,
  UserRole,
} from '@/types/domain'
import { createSeedState, loadState, saveState, STORAGE_KEY } from '@/data/seed'
import { generateCorrelationId } from '@/lib/utils'

interface AppContextValue {
  state: AppState
  activeRfp: Rfp
  setActiveRole: (role: UserRole) => void
  setActiveRfpId: (id: string) => void
  setLanguage: (lang: Language) => void
  toggleDarkMode: () => void
  resetDemoData: () => void
  exportJsonData: () => string
  deleteAllLocalData: () => void
  setGuidedTourCompleted: (completed: boolean) => void
  setUserDemoStep: (step: number) => void
  updateRfp: (id: string, patch: Partial<Rfp>) => void
  addRfp: (rfp: Rfp) => void
  replaceRequirementsForRfp: (rfpId: string, reqs: Requirement[]) => void
  upsertDraft: (draft: ProposalDraft) => void
  decideApproval: (approvalId: string, decision: 'Approved' | 'Rejected', notes?: string) => void
  appendAuditLog: (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [state.darkMode])

  const activeRfp = state.rfps.find((r) => r.id === state.activeRfpId) ?? state.rfps[0]

  const appendAuditLog = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const newEntry: AuditLogEntry = {
      ...entry,
      id: `aud-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
    }
    setState((prev) => ({
      ...prev,
      auditLogs: [newEntry, ...prev.auditLogs],
      lastUpdated: new Date().toISOString(),
    }))
  }

  const setActiveRole = (role: UserRole) => {
    setState((prev) => ({
      ...prev,
      activeRole: role,
      lastUpdated: new Date().toISOString(),
    }))
  }

  const setActiveRfpId = (id: string) => {
    setState((prev) => ({
      ...prev,
      activeRfpId: id,
    }))
  }

  const setLanguage = (language: Language) => {
    setState((prev) => ({
      ...prev,
      language,
    }))
  }

  const toggleDarkMode = () => {
    setState((prev) => ({
      ...prev,
      darkMode: !prev.darkMode,
    }))
  }

  const resetDemoData = () => {
    const fresh = createSeedState()
    fresh.language = state.language
    fresh.darkMode = state.darkMode
    setState(fresh)
    saveState(fresh)
  }

  const deleteAllLocalData = () => {
    localStorage.removeItem(STORAGE_KEY)
    const fresh = createSeedState()
    setState(fresh)
  }

  const exportJsonData = () => JSON.stringify(state, null, 2)

  const setGuidedTourCompleted = (guidedTourCompleted: boolean) => {
    setState((prev) => ({ ...prev, guidedTourCompleted }))
  }

  const setUserDemoStep = (userDemoStep: number) => {
    setState((prev) => ({ ...prev, userDemoStep }))
  }

  const updateRfp = (id: string, patch: Partial<Rfp>) => {
    setState((prev) => ({
      ...prev,
      rfps: prev.rfps.map((r) => (r.id === id ? { ...r, ...patch } : r)),
      lastUpdated: new Date().toISOString(),
    }))
  }

  const addRfp = (rfp: Rfp) => {
    setState((prev) => ({
      ...prev,
      rfps: [rfp, ...prev.rfps],
      activeRfpId: rfp.id,
      lastUpdated: new Date().toISOString(),
    }))
  }

  const replaceRequirementsForRfp = (rfpId: string, reqs: Requirement[]) => {
    setState((prev) => {
      const others = prev.requirements.filter((q) => q.rfp_id !== rfpId)
      const total = reqs.length || 1
      const met = reqs.filter((q) => q.status === 'Met' || q.status === 'Waived').length
      const hasMissingKo = reqs.some((q) => q.is_knockout && q.status === 'Missing')
      const readiness_pct = Math.round((met / total) * 100)

      return {
        ...prev,
        requirements: [...reqs, ...others],
        rfps: prev.rfps.map((r) =>
          r.id === rfpId
            ? {
                ...r,
                readiness_pct,
                status: hasMissingKo ? ('Blocked — KO Gap' as RfpStatus) : r.status,
              }
            : r
        ),
        lastUpdated: new Date().toISOString(),
      }
    })
  }

  const upsertDraft = (draft: ProposalDraft) => {
    setState((prev) => {
      const exists = prev.drafts.some(
        (d) => d.rfp_id === draft.rfp_id && d.section_name === draft.section_name
      )
      const drafts = exists
        ? prev.drafts.map((d) =>
            d.rfp_id === draft.rfp_id && d.section_name === draft.section_name ? draft : d
          )
        : [draft, ...prev.drafts]
      return {
        ...prev,
        drafts,
        lastUpdated: new Date().toISOString(),
      }
    })
  }

  const decideApproval = (approvalId: string, decision: 'Approved' | 'Rejected', notes?: string) => {
    const actorUser = state.users.find((u) => u.role === state.activeRole)
    const actorName = actorUser?.name ?? 'Farhana Karim'
    const correlationId = generateCorrelationId('apr')

    setState((prev) => {
      const target = prev.approvals.find((a) => a.id === approvalId)
      const updatedApprovals = prev.approvals.map((a) =>
        a.id === approvalId
          ? {
              ...a,
              status: decision,
              reviewer: actorName,
              notes: notes ?? a.notes,
              decided_at: new Date().toISOString(),
            }
          : a
      )

      const updatedRfps = prev.rfps.map((r) => {
        if (!target || r.id !== target.rfp_id) return r
        if (decision === 'Approved' && target.action_type.toLowerCase().includes('final submission')) {
          return { ...r, status: 'Submitted' as RfpStatus }
        }
        return r
      })

      const newLog: AuditLogEntry = {
        id: `aud-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toISOString(),
        actor: actorName,
        role: prev.activeRole,
        agent: 'Human Governance Gate',
        action: `${decision} approval "${target?.action_type ?? approvalId}" for ${target?.rfp_ref_code ?? 'RFP'}`,
        rule_ids: ['RULE-10'],
        confidence: 1.0,
        approval_status: decision,
        fallback_used: false,
        correlation_id: correlationId,
      }

      return {
        ...prev,
        approvals: updatedApprovals,
        rfps: updatedRfps,
        auditLogs: [newLog, ...prev.auditLogs],
        lastUpdated: new Date().toISOString(),
      }
    })
  }

  return (
    <AppContext.Provider
      value={{
        state,
        activeRfp,
        setActiveRole,
        setActiveRfpId,
        setLanguage,
        toggleDarkMode,
        resetDemoData,
        exportJsonData,
        deleteAllLocalData,
        setGuidedTourCompleted,
        setUserDemoStep,
        updateRfp,
        addRfp,
        replaceRequirementsForRfp,
        upsertDraft,
        decideApproval,
        appendAuditLog,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
