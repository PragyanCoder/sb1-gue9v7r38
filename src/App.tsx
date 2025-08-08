import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DocsPage from './pages/DocsPage';
import APIReference from './pages/APIReference';
import ExamplesPage from './pages/ExamplesPage';
import InstallationPage from './pages/InstallationPage';
import PeerIdSolutionPage from './pages/PeerIdSolutionPage';
import QuickStartPage from './pages/docs/QuickStartPage';
import AuthenticationPage from './pages/docs/AuthenticationPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/api" element={<APIReference />} />
          <Route path="/examples" element={<ExamplesPage />} />
          <Route path="/installation" element={<InstallationPage />} />
          <Route path="/peer-id-solution" element={<PeerIdSolutionPage />} />
          <Route path="/docs/quick-start" element={<QuickStartPage />} />
          <Route path="/docs/authentication" element={<AuthenticationPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;