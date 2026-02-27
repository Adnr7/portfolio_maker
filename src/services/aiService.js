// AI Service for Portfolio Maker
// Supports Google Gemini (FREE), OpenAI, and Anthropic

export const AI_PROVIDERS = {
    GEMINI: 'gemini',
    OPENAI: 'openai',
    ANTHROPIC: 'anthropic'
};

// AI Service configuration
let config = {
    provider: null,
    apiKey: null
};

// Configure the AI service
function configure(options) {
    config = { ...config, ...options };
    // Save to localStorage for persistence
    localStorage.setItem('ai_config', JSON.stringify(config));
}

// Load config from localStorage
function loadConfig() {
    try {
        const saved = localStorage.getItem('ai_config');
        if (saved) {
            config = JSON.parse(saved);
        }
    } catch (e) {
        console.warn('Failed to load AI config:', e);
    }
}

// Initialize on load
loadConfig();

// Check if AI is configured
function isConfigured() {
    return config.provider && config.apiKey;
}

// Get current config
function getConfig() {
    return { ...config };
}

// Generate text using AI
async function generateText(prompt, options = {}) {
    if (!isConfigured()) {
        throw new Error('AI service not configured. Please add your API key in Settings.');
    }

    const { maxTokens = 1000, temperature = 0.7 } = options;

    switch (config.provider) {
        case AI_PROVIDERS.GEMINI:
            return generateWithGemini(prompt, maxTokens, temperature);
        case AI_PROVIDERS.OPENAI:
            return generateWithOpenAI(prompt, maxTokens, temperature);
        case AI_PROVIDERS.ANTHROPIC:
            return generateWithAnthropic(prompt, maxTokens, temperature);
        default:
            throw new Error('Invalid AI provider');
    }
}

// Google Gemini (FREE)
async function generateWithGemini(prompt, maxTokens, temperature) {
    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.apiKey}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    maxOutputTokens: maxTokens,
                    temperature: temperature
                }
            })
        }
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Gemini API error');
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

// OpenAI
async function generateWithOpenAI(prompt, maxTokens, temperature) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: prompt }],
            max_tokens: maxTokens,
            temperature: temperature
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API error');
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
}

// Anthropic Claude
async function generateWithAnthropic(prompt, maxTokens, temperature) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': config.apiKey,
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: 'claude-3-haiku-20240307',
            max_tokens: maxTokens,
            messages: [{ role: 'user', content: prompt }]
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Anthropic API error');
    }

    const data = await response.json();
    return data.content?.[0]?.text || '';
}

// Generate photographer bio
async function generatePhotographerBio(info) {
    const prompt = `Write a professional photographer bio for:
Name: ${info.name}
Specialty: ${info.specialty || 'General Photography'}
Experience: ${info.experience || 'Several'} years
Style: ${info.style || 'Modern'}

Write 2-3 engaging paragraphs. Be professional but personable.`;

    return generateText(prompt);
}

// Generate musician bio
async function generateMusicianBio(info) {
    const prompt = `Write a compelling artist bio for:
Name: ${info.name}
Genre: ${info.genre || 'Various'}
Instruments: ${info.instruments || 'Multiple instruments'}
Influences: ${info.influences || 'Various artists'}

Write 2-3 engaging paragraphs. Capture their artistic essence.`;

    return generateText(prompt);
}

// Generate photo description
async function generatePhotoDescription(description, context = {}) {
    const prompt = `Write a brief, engaging portfolio description for this photo:
Subject: ${description}
${context.category ? `Category: ${context.category}` : ''}
${context.mood ? `Mood: ${context.mood}` : ''}

Keep it under 50 words. Make it captivating.`;

    return generateText(prompt, { maxTokens: 100 });
}

// Generate track description
async function generateTrackDescription(info) {
    const prompt = `Write a brief description for this music track:
Title: ${info.title}
Genre: ${info.genre || 'Various'}
Mood: ${info.mood || 'Dynamic'}
Duration: ${info.duration || 'Unknown'}

Keep it under 50 words. Make it engaging.`;

    return generateText(prompt, { maxTokens: 100 });
}

// Suggest color scheme
async function suggestColorScheme(industry, mood) {
    const prompt = `Suggest a color scheme for a ${industry} portfolio with a ${mood} mood.
Return ONLY a JSON object with these hex colors: primary, secondary, accent, background, text.
Example: {"primary":"#667eea","secondary":"#764ba2","accent":"#f59e0b","background":"#0f172a","text":"#f1f5f9"}`;

    const response = await generateText(prompt, { maxTokens: 200 });
    try {
        return JSON.parse(response);
    } catch {
        return {
            primary: '#667eea',
            secondary: '#764ba2',
            accent: '#f59e0b',
            background: '#0f172a',
            text: '#f1f5f9'
        };
    }
}

// Generate SEO metadata
async function generateSEOMetadata(info) {
    const prompt = `Generate SEO metadata for a ${info.industry} portfolio titled "${info.title}".
Description: ${info.description || 'A professional portfolio'}

Return ONLY a JSON object with: metaTitle (max 60 chars), metaDescription (max 160 chars), keywords (comma-separated).`;

    const response = await generateText(prompt, { maxTokens: 300 });
    try {
        return JSON.parse(response);
    } catch {
        return {
            metaTitle: info.title,
            metaDescription: info.description || 'Professional portfolio',
            keywords: info.industry
        };
    }
}

// Generate full portfolio
async function generateFullPortfolio(info) {
    const { industry, name, preferences = {} } = info;

    const prompt = `Create a complete portfolio for:
Name: ${name}
Industry: ${industry}
Style: ${preferences.style || 'Modern'}
Specialty: ${preferences.specialty || 'General'}
Experience: ${preferences.experience || 'Several years'}
Mood: ${preferences.mood || 'Professional'}

Return a JSON object with:
- title: Portfolio title
- bio: 2-3 paragraph bio
- theme: { primaryColor, secondaryColor, backgroundColor }
- seo: { metaTitle, metaDescription, keywords }`;

    const response = await generateText(prompt, { maxTokens: 1500 });
    try {
        return JSON.parse(response);
    } catch {
        // Fallback if parsing fails
        return {
            title: `${name} | ${industry.charAt(0).toUpperCase() + industry.slice(1)} Portfolio`,
            bio: response,
            theme: {
                primaryColor: '#667eea',
                secondaryColor: '#764ba2',
                backgroundColor: '#0f172a'
            },
            seo: {
                metaTitle: `${name} - Professional ${industry}`,
                metaDescription: `Explore the portfolio of ${name}, a professional ${industry}.`,
                keywords: `${name}, ${industry}, portfolio`
            }
        };
    }
}

// Analyze image (OpenAI Vision only)
async function analyzeImage(imageUrl, prompt = 'Describe this image') {
    if (config.provider !== AI_PROVIDERS.OPENAI) {
        throw new Error('Image analysis is only available with OpenAI provider');
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{
                role: 'user',
                content: [
                    { type: 'text', text: prompt },
                    { type: 'image_url', image_url: { url: imageUrl } }
                ]
            }],
            max_tokens: 500
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Image analysis failed');
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
}

// AI Service object
const aiService = {
    configure,
    isConfigured,
    getConfig,
    generateText,
    generatePhotographerBio,
    generateMusicianBio,
    generatePhotoDescription,
    generateTrackDescription,
    suggestColorScheme,
    generateSEOMetadata,
    generateFullPortfolio,
    analyzeImage
};

export default aiService;
