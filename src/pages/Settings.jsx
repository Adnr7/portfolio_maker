import { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import aiService, { AI_PROVIDERS } from '../services/aiService';
import toast from 'react-hot-toast';
import './Settings.css';

export default function Settings() {
  const { settings, updateSettings } = usePortfolio();
  const [formData, setFormData] = useState(settings);
  const [aiConfig, setAiConfig] = useState({
    provider: AI_PROVIDERS.OPENAI,
    apiKey: ''
  });

  useEffect(() => {
    const savedConfig = localStorage.getItem('ai_config');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      setAiConfig(parsed);
      aiService.configure(parsed);
    }
  }, []);

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    updateSettings(formData);
    toast.success('Settings saved successfully!');
  };

  const handleSaveAI = () => {
    if (!aiConfig.apiKey) {
      toast.error('Please enter an API key');
      return;
    }
    
    localStorage.setItem('ai_config', JSON.stringify(aiConfig));
    aiService.configure(aiConfig);
    toast.success('AI configuration saved!');
  };

  const handleAIChange = (key, value) => {
    setAiConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleExportData = () => {
    const data = localStorage.getItem('portfoliomaker_data');
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Data exported successfully!');
  };

  const handleImportData = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        localStorage.setItem('portfoliomaker_data', JSON.stringify(data));
        toast.success('Data imported! Reloading...');
        setTimeout(() => window.location.reload(), 1000);
      } catch (error) {
        toast.error('Invalid data file');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure? This will delete all your portfolios and data!')) {
      localStorage.clear();
      toast.success('All data cleared! Reloading...');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <div className="settings-container">
      <h1>Settings</h1>

      <div className="settings-section">
        <h2>Appearance</h2>
        <div className="setting-item">
          <label>Theme</label>
          <select
            value={formData.theme}
            onChange={(e) => handleChange('theme', e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="auto">Auto</option>
          </select>
        </div>

        <div className="setting-item">
          <label>Default Industry</label>
          <select
            value={formData.industry}
            onChange={(e) => handleChange('industry', e.target.value)}
          >
            <option value="photography">Photography</option>
            <option value="software">Software Development</option>
            <option value="music">Music</option>
            <option value="design">Design</option>
            <option value="writing">Writing</option>
          </select>
        </div>
      </div>

      <div className="settings-section">
        <h2>AI Configuration</h2>
        <p className="section-description">
          Configure AI to enable automatic portfolio generation and content assistance.
        </p>
        
        <div className="setting-item">
          <label>AI Provider</label>
          <select
            value={aiConfig.provider}
            onChange={(e) => handleAIChange('provider', e.target.value)}
          >
            <option value={AI_PROVIDERS.OPENAI}>OpenAI (GPT-4)</option>
            <option value={AI_PROVIDERS.ANTHROPIC}>Anthropic (Claude)</option>
            <option value={AI_PROVIDERS.GEMINI}>Google (Gemini)</option>
          </select>
        </div>

        <div className="setting-item">
          <label>API Key</label>
          <input
            type="password"
            value={aiConfig.apiKey}
            onChange={(e) => handleAIChange('apiKey', e.target.value)}
            placeholder="sk-..."
            className="api-key-input"
          />
          <small className="help-text">
            {aiConfig.provider === AI_PROVIDERS.OPENAI && 'Get your API key from platform.openai.com'}
            {aiConfig.provider === AI_PROVIDERS.ANTHROPIC && 'Get your API key from console.anthropic.com'}
            {aiConfig.provider === AI_PROVIDERS.GEMINI && 'Get your API key from makersuite.google.com'}
          </small>
        </div>

        <button onClick={handleSaveAI} className="btn-primary">
          💾 Save AI Configuration
        </button>
      </div>

      <div className="settings-section">
        <h2>Privacy</h2>
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={formData.allowAnalytics !== false}
              onChange={(e) => handleChange('allowAnalytics', e.target.checked)}
            />
            Allow analytics tracking
          </label>
        </div>

        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={formData.publicProfile !== false}
              onChange={(e) => handleChange('publicProfile', e.target.checked)}
            />
            Make profile public
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h2>Data Management</h2>
        <div className="setting-actions">
          <button onClick={handleExportData} className="btn-secondary">
            📥 Export All Data
          </button>
          <label className="btn-secondary" style={{ cursor: 'pointer' }}>
            📤 Import Data
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              style={{ display: 'none' }}
            />
          </label>
        </div>
      </div>

      <div className="settings-section danger-zone">
        <h2>Danger Zone</h2>
        <p>Permanently delete all your data. This action cannot be undone.</p>
        <button onClick={handleClearData} className="btn-danger">
          🗑️ Clear All Data
        </button>
      </div>

      <div className="settings-actions">
        <button onClick={handleSave} className="btn-primary">
          Save Settings
        </button>
      </div>
    </div>
  );
}
