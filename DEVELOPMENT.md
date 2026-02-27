# Development Guide

Technical documentation for developers.

## Project Structure

```
src/
├── components/
│   ├── ai/
│   │   ├── AIPortfolioGenerator.jsx  # Full portfolio wizard
│   │   ├── AIImageAnalyzer.jsx       # Photo analysis
│   │   └── AIContentAssistant.jsx    # Text improvement
│   ├── auth/                         # Login, Register, ProtectedRoute
│   ├── features/                     # Analytics, Contact, Resume, Export
│   ├── layout/                       # Navbar
│   └── ui/                           # Button, Card, Input, Modal, etc.
├── context/
│   └── PortfolioContext.jsx          # Portfolio state
├── features/
│   ├── photography/                  # Photo gallery components
│   ├── music/                        # Music player components
│   └── software/                     # Project showcase
├── hooks/
│   ├── useLocalStorage.js
│   ├── useAutoSave.js
│   ├── useUndoRedo.js
│   └── useDebounce.js
├── pages/                            # Route pages
├── services/
│   └── aiService.js                  # AI integration
├── store/
│   ├── authStore.js                  # Zustand auth
│   └── analyticsStore.js             # Zustand analytics
└── utils/
    ├── validation.js                 # Zod schemas
    ├── errorHandler.js
    └── export.js                     # JSON/HTML export
```

## AI Service API

```javascript
import aiService, { AI_PROVIDERS } from './services/aiService';

// Configure
aiService.configure({
  provider: AI_PROVIDERS.GEMINI,  // or OPENAI, ANTHROPIC
  apiKey: 'your-api-key'
});

// Generate portfolio
const portfolio = await aiService.generateFullPortfolio({
  industry: 'photography',
  name: 'John Doe',
  preferences: { style: 'modern', specialty: 'wedding' }
});

// Generate bio
const bio = await aiService.generatePhotographerBio({
  name: 'John',
  specialty: 'Wedding',
  experience: '10'
});

// Analyze image (OpenAI only)
const analysis = await aiService.analyzeImage(imageUrl, prompt);

// Improve text
const improved = await aiService.generateText(
  `Improve this text: ${currentText}`
);
```

## State Management

### Auth Store (Zustand)
```javascript
import { useAuthStore } from './store/authStore';

const { user, login, logout, isAuthenticated } = useAuthStore();
```

### Portfolio Context
```javascript
import { usePortfolio } from './context/PortfolioContext';

const { portfolios, createPortfolio, updatePortfolio } = usePortfolio();
```

## Backend Integration

Currently uses localStorage. For production, replace with API calls:

### Required Endpoints
```
POST /api/auth/register
POST /api/auth/login
GET  /api/portfolios
POST /api/portfolios
PUT  /api/portfolios/:id
DELETE /api/portfolios/:id
POST /api/upload/image
POST /api/analytics/track
```

### Files to Modify
- `src/store/authStore.js` - Replace localStorage with API
- `src/context/PortfolioContext.jsx` - Add API calls
- `src/store/analyticsStore.js` - Send to backend

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Adding New Templates

Edit `src/components/features/TemplateSelector.jsx`:

```javascript
const TEMPLATES = [
  { id: 'custom', name: 'Custom', description: '...' },
  // Add your template
];
```

## Security Notes

- API keys stored in localStorage (demo only)
- For production: use backend proxy for AI calls
- Input sanitization implemented for XSS prevention
- Protected routes require authentication
