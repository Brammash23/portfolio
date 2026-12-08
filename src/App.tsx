import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { CaseStudiesPage } from '@/pages/CaseStudiesPage'
import { CaseStudyDetailPage } from '@/pages/CaseStudyDetailPage'
import { ContactPage } from '@/pages/ContactPage'
import { ExperiencePage } from '@/pages/ExperiencePage'
import { ExpertisePage } from '@/pages/ExpertisePage'
import { GitHubPage } from '@/pages/GitHubPage'
import { HomePage } from '@/pages/HomePage'
import { ImpactPage } from '@/pages/ImpactPage'
import { JournalArticlePage } from '@/pages/JournalArticlePage'
import { JournalPage } from '@/pages/JournalPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { isTodo, profile } from '@/lib/data'

function ResumeRedirect() {
  const resume = profile.links.resumePdf
  const missing = isTodo(resume)

  useEffect(() => {
    if (!missing) {
      window.location.assign(resume)
    }
  }, [missing, resume])

  if (missing) {
    return <Navigate to="/contact" replace />
  }

  return (
    <div className="container page">
      <p>Opening resume…</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="impact" element={<ImpactPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="case-studies" element={<CaseStudiesPage />} />
          <Route path="case-studies/:slug" element={<CaseStudyDetailPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="expertise" element={<ExpertisePage />} />
          <Route path="journal" element={<JournalPage />} />
          <Route path="journal/:slug" element={<JournalArticlePage />} />
          <Route path="github" element={<GitHubPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="resume" element={<ResumeRedirect />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
