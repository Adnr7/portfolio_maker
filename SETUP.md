# Setup Guide

Complete guide for setting up AI features. **Google Gemini is free** and recommended.

## Google Gemini Setup (FREE) ⭐

### Step 1: Get API Key (2 minutes)

1. Go to [Google AI Studio](https://ai.google.dev)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key

**Free Tier Limits:**
- 60 requests per minute
- 1,500 requests per day
- No credit card required

### Step 2: Configure in App

1. Run `npm run dev`
2. Register or login
3. Go to **Settings** → **AI Configuration**
4. Select **Google Gemini**
5. Paste your API key
6. Click **Save AI Configuration**

### Step 3: Create Your First Portfolio

1. Navigate to `/ai-generator`
2. Enter your info:
   - Name
   - Industry (Photography or Music)
   - Style preference
3. Click **Generate Portfolio**
4. Done in ~10 seconds! 🎉

---

## AI Features

### Portfolio Generator (`/ai-generator`)
- Creates complete portfolios from basic info
- Generates title, bio, color scheme, SEO metadata

### Image Analyzer
- Describe photos automatically
- Detect mood and suggest categories
- Generate portfolio-ready descriptions
- **Note:** Only works with OpenAI (paid)

### Content Assistant
- Look for **✨ AI Assist** buttons
- Options: Improve, Shorten, Expand, Make Casual, Make Professional

---

## Alternative Providers (Paid)

### OpenAI
- **Cost:** ~$0.01 per portfolio
- **Includes:** Image analysis (Vision API)
- **Get key:** [platform.openai.com](https://platform.openai.com)

### Anthropic Claude
- **Cost:** ~$0.05 per portfolio
- **Text only** (no image analysis)
- **Get key:** [console.anthropic.com](https://console.anthropic.com)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "AI service not configured" | Add API key in Settings |
| "Failed to generate" | Check API key is valid |
| "Image analysis failed" | Requires OpenAI (paid) |
| Slow generation | Normal on first request |

---

## Example Workflows

### Photographer
```
Input: Name, Specialty (Wedding), Experience (8 years)
Output: Professional title, bio, elegant color scheme, SEO tags
```

### Musician
```
Input: Name, Genre (Jazz), Instruments (Saxophone)
Output: Artist name, compelling bio, bold colors, SEO tags
```
