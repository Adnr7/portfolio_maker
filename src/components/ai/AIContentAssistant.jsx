import { useState } from 'react';
import aiService from '../../services/aiService';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import toast from 'react-hot-toast';
import './AIContentAssistant.css';

export default function AIContentAssistant({ type, onGenerate, currentContent = '' }) {
  const [loading, setLoading] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const generateContent = async (action) => {
    if (!aiService.isConfigured()) {
      toast.error('Please configure AI in settings first');
      return;
    }

    setLoading(true);
    try {
      let result;
      
      switch (action) {
        case 'improve':
          result = await aiService.improveText(currentContent, 'Make it more engaging and professional');
          break;
        case 'shorten':
          result = await aiService.improveText(currentContent, 'Make it more concise while keeping key points');
          break;
        case 'expand':
          result = await aiService.improveText(currentContent, 'Expand with more details and context');
          break;
        case 'casual':
          result = await aiService.improveText(currentContent, 'Make the tone more casual and friendly');
          break;
        case 'professional':
          result = await aiService.improveText(currentContent, 'Make the tone more professional and formal');
          break;
        default:
          result = currentContent;
      }

      onGenerate(result);
      toast.success('Content generated!');
      setShowOptions(false);
    } catch (error) {
      console.error('Content generation error:', error);
      toast.error(error.message || 'Failed to generate content');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-assistant">
      <Button
        variant="ghost"
        size="small"
        onClick={() => setShowOptions(!showOptions)}
        disabled={loading}
      >
        {loading ? <LoadingSpinner size="small" /> : '✨ AI Assist'}
      </Button>

      {showOptions && (
        <div className="ai-options">
          <button onClick={() => generateContent('improve')}>
            ✨ Improve
          </button>
          <button onClick={() => generateContent('shorten')}>
            📝 Shorten
          </button>
          <button onClick={() => generateContent('expand')}>
            📖 Expand
          </button>
          <button onClick={() => generateContent('casual')}>
            😊 Make Casual
          </button>
          <button onClick={() => generateContent('professional')}>
            💼 Make Professional
          </button>
        </div>
      )}
    </div>
  );
}
