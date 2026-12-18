import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import { AppProvider } from '@/context'
import { MainLayout } from '@/layouts'
import {
  AboutPage,
  AuthPage,
  BecomeDeliveryPartnerPage,
  BecomeMechanicPage,
  ContactPage,
  HelpSupportPage,
  HomePage,
  HowItWorksPage,
  NotFoundPage,
  ServiceDetailPage,
  ServicesPage,
} from '@/pages'

const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter

export function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/become-a-mechanic" element={<BecomeMechanicPage />} />
            <Route path="/become-a-delivery-partner" element={<BecomeDeliveryPartnerPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/help" element={<HelpSupportPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  )
}

export default App
