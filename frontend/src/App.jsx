import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import TemplatesPage from './pages/TemplatesPage';
import TemplateEditorPage from './pages/TemplateEditorPage';

function AppContent() {
  const location = useLocation();
  const isEditorPage = location.pathname.startsWith('/editor');

  return (
    <div className="app">
      {!isEditorPage && <Header />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/editor/:id" element={<TemplateEditorPage />} />
        <Route path="/editor/new" element={<TemplateEditorPage />} />
      </Routes>
      {!isEditorPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
