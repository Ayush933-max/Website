import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Hero, TheContext, ExperiencePillars, SocialProof, HomeConversion } from './components/Sections';
import { DestinationsPage } from './components/DestinationsPage';
import { ExperiencesPage } from './components/ExperiencesPage';
import { HowItWorksPage } from './components/HowItWorksPage';
import { FAQPage } from './components/FAQPage';
import { ContactPage } from './components/ContactPage';
import { Language } from './types';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage: React.FC<{ lang: Language }> = ({ lang }) => (
  <>
    <Hero lang={lang} />
    <TheContext />
    <ExperiencePillars lang={lang} />
    <SocialProof />
    <HomeConversion />
  </>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);

  return (
    <Router>
      <ScrollToTop />
      <Layout lang={lang} setLang={setLang}>
        <Routes>
          <Route path="/" element={<HomePage lang={lang} />} />
          <Route path="/destinations" element={<DestinationsPage lang={lang} />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<div className="pt-32 text-center text-2xl">Page Not Found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;