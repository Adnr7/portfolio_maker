import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import aiService from '../../services/aiService';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';
import LoadingSpinner from '../ui/LoadingSpinner';
import toast from 'react-hot-toast';
import './AIPortfolioGenerator.css';

export default function AIPortfolioGenerator() {
  const navigate = useNavigate();
  const { createPortfolio } = usePortfolio();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    industry: 'photography',
    style: 'modern',
    specialty: '',
    experience: '',
    genre: '',
    instruments: '',
    mood: 'professional'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    if (!aiService.isConfigured()) {
      toast.error('Please configure AI in settings first');
      navigate('/settings');
      return;
    }

    setLoading(true);
    try {
      const result = await aiService.generateFullPortfolio({
        industry: formData.industry,
        name: formData.name,
        files: [],
        preferences: formData
      });

      // Create portfolio with AI-generated content
      createPortfolio({
        title: result.title,
        description: result.bio,
        template: formData.style,
        theme: {
          primaryColor: result.theme.primary,
          fontFamily: 'Outfit'
        }
      });

      toast.success('Portfolio generated successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Generation error:', error);
      toast.error(error.message || 'Failed to generate portfolio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-generator">
      <Card>
        <div className="ai-generator-header">
          <h2>🤖 AI Portfolio Generator</h2>
          <p>Let AI create your portfolio in seconds</p>
        </div>

        {step === 1 && (
          <div className="ai-step">
            <h3>Basic Information</h3>
            <Input
              label="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
            
            <div className="form-group">
              <label>Industry</label>
              <select name="industry" value={formData.industry} onChange={handleChange}>
                <option value="photography">Photography</option>
                <option value="music">Music</option>
                <option value="software">Software Development</option>
                <option value="design">Design</option>
              </select>
            </div>

            <div className="form-group">
              <label>Style</label>
              <select name="style" value={formData.style} onChange={handleChange}>
                <option value="minimal">Minimal</option>
                <option value="modern">Modern</option>
                <option value="creative">Creative</option>
                <option value="professional">Professional</option>
                <option value="artistic">Artistic</option>
              </select>
            </div>

            <Button onClick={() => setStep(2)} fullWidth>
              Next →
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="ai-step">
            <h3>Tell Us More</h3>
            
            {formData.industry === 'photography' && (
              <>
                <Input
                  label="Specialty"
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  placeholder="e.g., Wedding, Portrait, Landscape"
                />
                <Input
                  label="Years of Experience"
                  name="experience"
                  type="number"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="5"
                />
              </>
            )}

            {formData.industry === 'music' && (
              <>
                <Input
                  label="Genre"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  placeholder="e.g., Jazz, Rock, Electronic"
                />
                <Input
                  label="Instruments"
                  name="instruments"
                  value={formData.instruments}
                  onChange={handleChange}
                  placeholder="e.g., Guitar, Piano, Vocals"
                />
              </>
            )}

            <div className="form-group">
              <label>Overall Mood</label>
              <select name="mood" value={formData.mood} onChange={handleChange}>
                <option value="professional">Professional</option>
                <option value="creative">Creative</option>
                <option value="elegant">Elegant</option>
                <option value="bold">Bold</option>
                <option value="minimalist">Minimalist</option>
              </select>
            </div>

            <div className="button-group">
              <Button variant="secondary" onClick={() => setStep(1)}>
                ← Back
              </Button>
              <Button onClick={handleGenerate} disabled={loading}>
                {loading ? <LoadingSpinner size="small" /> : '✨ Generate Portfolio'}
              </Button>
            </div>
          </div>
        )}
      </Card>

      {loading && (
        <div className="ai-loading-overlay">
          <LoadingSpinner />
          <p>AI is creating your portfolio...</p>
        </div>
      )}
    </div>
  );
}
