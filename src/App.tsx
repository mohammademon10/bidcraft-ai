import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from '@/context/AppContext'
import { Layout } from '@/components/Layout'
import { LandingPage } from '@/pages/LandingPage'
import { WorkspacePage } from '@/pages/WorkspacePage'
import { FeaturesPage } from '@/pages/FeaturesPage'
import { DemoUserPage } from '@/pages/DemoUserPage'
import { DemoAdminPage } from '@/pages/DemoAdminPage'
import { AdminPage } from '@/pages/AdminPage'
import { DataPage } from '@/pages/DataPage'
import { SecurityPage } from '@/pages/SecurityPage'
import { ArchitecturePage } from '@/pages/ArchitecturePage'
import { PresentationPage } from '@/pages/PresentationPage'
import { PitchDeckPage } from '@/pages/PitchDeckPage'
import { AuditPage } from '@/pages/AuditPage'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={<Navigate to="/app/ingest" replace />} />
            <Route path="/app/:tab" element={<WorkspacePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/demo-user" element={<DemoUserPage />} />
            <Route path="/demo-admin" element={<DemoAdminPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/data" element={<DataPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/presentation" element={<PresentationPage />} />
            <Route path="/pitchdeck" element={<PitchDeckPage />} />
            <Route path="/audit" element={<AuditPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  )
}
