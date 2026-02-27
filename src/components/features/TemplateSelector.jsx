import { useState } from 'react';
import './TemplateSelector.css';

const templates = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and simple design',
    preview: '🎨',
    theme: { primaryColor: '#1a1a1a', fontFamily: 'Inter' }
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and colorful',
    preview: '🌈',
    theme: { primaryColor: '#f59e0b', fontFamily: 'Poppins' }
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Corporate and elegant',
    preview: '💼',
    theme: { primaryColor: '#2563eb', fontFamily: 'Roboto' }
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary and sleek',
    preview: '✨',
    theme: { primaryColor: '#8b5cf6', fontFamily: 'Outfit' }
  },
  {
    id: 'artistic',
    name: 'Artistic',
    description: 'Expressive and unique',
    preview: '🎭',
    theme: { primaryColor: '#ec4899', fontFamily: 'Playfair Display' }
  },
  {
    id: 'tech',
    name: 'Tech',
    description: 'Developer-focused',
    preview: '💻',
    theme: { primaryColor: '#10b981', fontFamily: 'Fira Code' }
  }
];

export default function TemplateSelector({ currentTemplate, onSelect }) {
  const [selected, setSelected] = useState(currentTemplate || 'minimal');

  const handleSelect = (templateId) => {
    setSelected(templateId);
    const template = templates.find(t => t.id === templateId);
    onSelect(template);
  };

  return (
    <div className="template-selector">
      <h2>Choose a Template</h2>
      <p className="template-subtitle">Select a design that matches your style</p>

      <div className="templates-grid">
        {templates.map(template => (
          <div
            key={template.id}
            className={`template-card ${selected === template.id ? 'selected' : ''}`}
            onClick={() => handleSelect(template.id)}
          >
            <div className="template-preview">{template.preview}</div>
            <h3>{template.name}</h3>
            <p>{template.description}</p>
            {selected === template.id && <div className="selected-badge">✓ Selected</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
