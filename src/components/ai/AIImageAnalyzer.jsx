import { useState } from 'react';
import aiService from '../../services/aiService';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import toast from 'react-hot-toast';
import './AIImageAnalyzer.css';

export default function AIImageAnalyzer({ imageUrl, onAnalysisComplete }) {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const analyzeImage = async () => {
    if (!aiService.isConfigured()) {
      toast.error('Please configure AI in settings first');
      return;
    }

    setLoading(true);
    try {
      const prompt = `Analyze this photograph and provide:
1. A brief description of what's in the image
2. The mood/emotion it conveys
3. Suggested category (portrait, landscape, wedding, product, street, etc.)
4. Technical observations (lighting, composition, colors)

Format as JSON:
{
  "description": "...",
  "mood": "...",
  "category": "...",
  "technical": "..."
}`;

      const result = await aiService.analyzeImage(imageUrl, prompt);
      
      try {
        const parsed = JSON.parse(result);
        setAnalysis(parsed);
        onAnalysisComplete?.(parsed);
        toast.success('Image analyzed!');
      } catch {
        setAnalysis({ description: result });
        onAnalysisComplete?.({ description: result });
      }
    } catch (error) {
      console.error('Image analysis error:', error);
      toast.error(error.message || 'Failed to analyze image');
    } finally {
      setLoading(false);
    }
  };

  const generateDescription = async () => {
    if (!analysis) return;

    setLoading(true);
    try {
      const description = await aiService.generatePhotoDescription(
        analysis.description,
        {
          category: analysis.category,
          mood: analysis.mood
        }
      );
      
      onAnalysisComplete?.({ ...analysis, generatedDescription: description });
      toast.success('Description generated!');
    } catch (error) {
      toast.error('Failed to generate description');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-image-analyzer">
      {!analysis ? (
        <Button onClick={analyzeImage} disabled={loading} size="small">
          {loading ? <LoadingSpinner size="small" /> : '🔍 Analyze with AI'}
        </Button>
      ) : (
        <div className="analysis-results">
          <div className="analysis-item">
            <strong>Description:</strong>
            <p>{analysis.description}</p>
          </div>
          
          {analysis.mood && (
            <div className="analysis-item">
              <strong>Mood:</strong>
              <span className="tag">{analysis.mood}</span>
            </div>
          )}
          
          {analysis.category && (
            <div className="analysis-item">
              <strong>Category:</strong>
              <span className="tag">{analysis.category}</span>
            </div>
          )}
          
          {analysis.technical && (
            <div className="analysis-item">
              <strong>Technical:</strong>
              <p>{analysis.technical}</p>
            </div>
          )}

          {analysis.generatedDescription && (
            <div className="analysis-item">
              <strong>Portfolio Description:</strong>
              <p className="generated-desc">{analysis.generatedDescription}</p>
            </div>
          )}

          <div className="analysis-actions">
            {!analysis.generatedDescription && (
              <Button onClick={generateDescription} disabled={loading} size="small">
                {loading ? <LoadingSpinner size="small" /> : '✨ Generate Description'}
              </Button>
            )}
            <Button variant="ghost" size="small" onClick={() => setAnalysis(null)}>
              Analyze Again
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
