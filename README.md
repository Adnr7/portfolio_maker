# Portfolio Maker 🎨

AI-powered portfolio builder for photographers and musicians. Create professional portfolios in seconds using AI.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Features

- 🤖 **AI Portfolio Generator** - Create complete portfolios automatically
- 📸 **Image Analysis** - AI analyzes photos and generates descriptions
- ✨ **Content Assistant** - Improve any text with one click
- 🎵 **Multi-Industry** - Tailored for photographers and musicians
- 📊 **Analytics** - Track views and visitor statistics
- 🎨 **6 Templates** - Minimal, Creative, Professional, Modern, Artistic, Tech
- 📤 **Export** - JSON, HTML, social media sharing

## AI Setup (Free with Google Gemini)

1. Get a **free** API key from [Google AI Studio](https://ai.google.dev)
2. Run the app and go to **Settings**
3. Select **Google Gemini** as provider
4. Paste your API key and save

See [SETUP.md](SETUP.md) for detailed instructions.

## Tech Stack

- React 19 + Vite
- Zustand (state management)
- Zod + React Hook Form (validation)
- Recharts (analytics)
- AI: Google Gemini (free), OpenAI, Anthropic

## Project Structure

```
src/
├── components/
│   ├── ai/          # AI components
│   ├── auth/        # Login, Register
│   ├── features/    # Analytics, Contact, Resume
│   └── ui/          # Button, Card, Modal, etc.
├── pages/           # Landing, Dashboard, Settings
├── services/        # aiService
└── store/           # Zustand stores
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/dashboard` | Main dashboard |
| `/ai-generator` | AI portfolio generator |
| `/settings` | Configure AI and preferences |
| `/preview/:id` | Portfolio preview |

## Documentation

- [SETUP.md](SETUP.md) - AI setup and usage guide
- [DEVELOPMENT.md](DEVELOPMENT.md) - Technical documentation

## License

MIT
