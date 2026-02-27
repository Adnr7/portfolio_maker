import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Toast from './components/ui/Toast';
import CommandPalette from './components/ui/CommandPalette';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Navbar from './components/layout/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Preview from './pages/Preview';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import TemplateGallery from './pages/TemplateGallery';
import AIPortfolioGenerator from './components/ai/AIPortfolioGenerator';
import useAuthStore from './store/authStore';
import './index.css';

function App() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  return (
    <ErrorBoundary>
      <PortfolioProvider>
        <Router>
          <Toast />
          <CommandPalette />
          <div className="app">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
                <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} />
                <Route path="/preview/:portfolioId" element={<Preview />} />
                <Route
                  path="/ai-generator"
                  element={
                    <ProtectedRoute>
                      <AIPortfolioGenerator />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/*"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <ProtectedRoute>
                      <Settings />
                    </ProtectedRoute>
                  }
                />
                <Route path="/features" element={<Landing />} />
                <Route path="/templates" element={<TemplateGallery />} />
                <Route path="/pricing" element={<Landing />} />
              </Routes>
            </main>
          </div>
        </Router>
      </PortfolioProvider>
    </ErrorBoundary>
  );
}

export default App;
