import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'
import './i18n'
import App from './App.tsx'
import PaletteV2Page from './v2/PaletteV2Page.tsx'
import V2NextPage from './v2next/pages/V2NextPage.tsx'
import { COLOR_ROUTES, landingVersion } from './routing/landing.ts'
import { HelpPage } from './pages/HelpPage.tsx'
import { InfoPage } from './pages/InfoPage.tsx'
import SwipeRecommender from './pages/SwipeRecommender.tsx'
import SnsAnalysisPage from './pages/SnsAnalysisPage.tsx'
import UITestPage from './pages/UITestPage.tsx'
import ExperimentIntroPage from './pages/ExperimentIntroPage.tsx'
import ExperimentInstructionPage from './pages/ExperimentInstructionPage.tsx'
import ExperimentPage from './pages/ExperimentPage.tsx'
import ExperimentCompletePage from './pages/ExperimentCompletePage.tsx'
import ExperimentSurveyUI1Page from './pages/ExperimentSurveyUI1Page.tsx'
import ExperimentSurveyUI2Page from './pages/ExperimentSurveyUI2Page.tsx'
import ExperimentSurveyFinalPage from './pages/ExperimentSurveyFinalPage.tsx'
import { ToastProvider } from './contexts/ToastContext'
import { TutorialProvider } from './contexts/TutorialContext'
import { Layout } from './components/Layout.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <TutorialProvider>
        <Router>
          <Routes>
            {/* Research-publication URL keeps V1; all other homepages default to V2. */}
            <Route path={COLOR_ROUTES.home} element={
              landingVersion(window.location.hostname) === 'classic'
                ? <Layout><App /></Layout>
                : <PaletteV2Page />
            } />
            <Route path={COLOR_ROUTES.classic} element={<Layout><App /></Layout>} />
            <Route path={COLOR_ROUTES.v1} element={<Layout><App /></Layout>} />
            <Route path={COLOR_ROUTES.v2} element={<PaletteV2Page />} />
            <Route path={COLOR_ROUTES.v2next} element={<V2NextPage />} />
            <Route path="/help" element={<Layout><HelpPage /></Layout>} />
            <Route path="/info" element={<Layout><InfoPage /></Layout>} />
            <Route path="/swipe" element={<Layout><SwipeRecommender /></Layout>} />
            <Route path="/sns-analysis" element={<Layout><SnsAnalysisPage /></Layout>} />
            <Route path="/ui-test" element={<Layout><UITestPage /></Layout>} />
            <Route path="/experiment" element={<Layout><ExperimentIntroPage /></Layout>} />
            <Route path="/experiment/instruction" element={<Layout><ExperimentInstructionPage /></Layout>} />
            <Route path="/experiment/task" element={<Layout><ExperimentPage /></Layout>} />
            <Route path="/experiment/complete" element={<Layout><ExperimentCompletePage /></Layout>} />
            <Route path="/experiment/survey/ui1" element={<Layout><ExperimentSurveyUI1Page /></Layout>} />
            <Route path="/experiment/survey/ui2" element={<Layout><ExperimentSurveyUI2Page /></Layout>} />
            <Route path="/experiment/survey/final" element={<Layout><ExperimentSurveyFinalPage /></Layout>} />
          </Routes>
        </Router>
      </TutorialProvider>
    </ToastProvider>
  </StrictMode>,
)
