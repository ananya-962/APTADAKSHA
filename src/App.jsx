import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./components/Layout"
import ScrollToTop from "./components/ScrollToTop"
import Home from "./pages/Home"
import NotFound from "./pages/NotFound"
import {
  AboutPage,
  ContactPage,
  FaqPage,
  FounderPage,
  IndustriesPage,
  MediaPage,
  PrivacyPage,
  ProcessPage,
  ReportsPage,
  ServicesPage,
  SingleWindowPage,
  TermsPage,
  UpdatesPage,
} from "./pages/Pages"
import ServicePage from "./pages/ServicePage"
import UpdateArticle from "./pages/UpdateArticle"

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="founder" element={<FounderPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/single-window-clearance" element={<SingleWindowPage />} />
          <Route path="industries" element={<IndustriesPage />} />
          <Route path="process" element={<ProcessPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="media" element={<MediaPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="updates" element={<UpdatesPage />} />
          <Route path="updates/:slug" element={<UpdateArticle />} />
          <Route path=":slug" element={<ServicePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
