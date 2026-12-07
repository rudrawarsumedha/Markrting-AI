import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw Object.assign(
      new Error('Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.'),
      { status: 400 }
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function handleAiError(res: Response, err: unknown, fallbackLabel: string) {
  console.error(`[MarketMate AI] ${fallbackLabel}:`, err);
  const errorObj = err as { status?: number; message?: string };
  const rawMessage = errorObj?.message || 'Unable to generate AI response right now.';
  let status = errorObj?.status || 500;
  let message = rawMessage;

  if (rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
    status = 403;
    message = 'Your Gemini API key could not be verified. Please check GEMINI_API_KEY in Settings > Secrets.';
  } else if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
    status = 429;
    message = 'Rate limit reached. Please wait a few seconds and try again.';
  } else if (rawMessage.includes('NOT_FOUND')) {
    status = 404;
    message = 'The AI model is temporarily unavailable. Please try again.';
  }

  res.status(status).json({ error: message });
}

function formatBusinessContext(profile: Record<string, unknown>, products: Array<Record<string, unknown>>) {
  const productSummary =
    products && products.length > 0
      ? products
          .slice(0, 12)
          .map(
            (p) =>
              `- ${p.name} ($${Number(p.price || 0).toFixed(2)}${p.unit ? ` / ${p.unit}` : ''}): ${p.description || 'No description'}`
          )
          .join('\n')
      : '- No specific products listed yet.';

  return `Business Name: ${profile?.name || 'Local Shop'}
Business Type: ${profile?.category || 'Small Retail / Local Shop'}
Location: ${profile?.location || 'Local neighborhood'}
Brand Tone: ${profile?.tone || 'Friendly & Warm'}
About the Business: ${profile?.description || 'An independent local business serving the neighborhood.'}
Opening Hours: ${profile?.hours || 'Daily'}
Contact / Link: ${profile?.contactOrLink || 'Visit us in store'}

Products & Services:
${productSummary}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'MarketMate AI' });
  });

  // 1. AI Content Generator (Social captions & advertisements)
  app.post('/api/ai/content', async (req: Request, res: Response) => {
    try {
      const { profile, products = [], selectedProduct, channel, goal, extraNote } = req.body;
      const ai = getAiClient();
      const context = formatBusinessContext(profile, products);

      const focusProduct = selectedProduct
        ? `Focus specifically on promoting this product/service: ${selectedProduct.name} ($${Number(selectedProduct.price || 0).toFixed(2)}) — ${selectedProduct.description || ''}`
        : 'Promote the business overall and invite local customers in.';

      const prompt = `You are MarketMate AI, a practical, beginner-friendly marketing helper for small shop owners.
Write 2 distinct marketing content variations (1 engaging social caption and 1 short clear advertisement) for the channel "${channel || 'Instagram'}".
Marketing Goal: ${goal || 'Attract more walk-in and local customers'}.
${focusProduct}
${extraNote ? `Shop Owner's Extra Request: ${extraNote}` : ''}

Business Details:
${context}

Keep language plain, warm, authentic, and ready to copy-paste without placeholders like [INSERT LINK].`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    headline: { type: Type.STRING, description: 'Short punchy ad headline or hook (5-10 words)' },
                    caption: { type: Type.STRING, description: 'Full ready-to-post caption or ad body copy' },
                    hashtags: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: '3 to 5 relevant local/product hashtags without # prefix or with #',
                    },
                    callToAction: { type: Type.STRING, description: 'Clear next step for the customer' },
                  },
                  required: ['headline', 'caption', 'hashtags', 'callToAction'],
                },
              },
            },
            required: ['items'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{"items":[]}').trim());
      res.json(parsed);
    } catch (err) {
      handleAiError(res, err, 'content generation');
    }
  });

  // 2. Marketing Ideas (Simple promotional campaigns)
  app.post('/api/ai/ideas', async (req: Request, res: Response) => {
    try {
      const { profile, products = [], focus = 'Bring in more local customers this week' } = req.body;
      const ai = getAiClient();
      const context = formatBusinessContext(profile, products);

      const prompt = `You are MarketMate AI, a small business marketing coach.
Suggest 4 simple, low-cost promotional campaign ideas that a busy shop owner can actually run this week or month.
Current Focus: ${focus}

Business Details:
${context}

Avoid complex corporate jargon. Give concrete, practical steps.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              ideas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    effort: { type: Type.STRING, description: 'Either Low or Medium' },
                    timeframe: { type: Type.STRING, description: 'e.g. Weekend, 7 Days, Ongoing' },
                    summary: { type: Type.STRING },
                    steps: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: '3 simple step-by-step actions',
                    },
                    whyItWorks: { type: Type.STRING },
                  },
                  required: ['title', 'effort', 'timeframe', 'summary', 'steps', 'whyItWorks'],
                },
              },
            },
            required: ['ideas'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{"ideas":[]}').trim());
      res.json(parsed);
    } catch (err) {
      handleAiError(res, err, 'marketing ideas');
    }
  });

  // 3. Target Customers (Identify potential customers)
  app.post('/api/ai/customers', async (req: Request, res: Response) => {
    try {
      const { profile, products = [] } = req.body;
      const ai = getAiClient();
      const context = formatBusinessContext(profile, products);

      const prompt = `You are MarketMate AI, helping a small shop owner understand who their best potential customers are.
Identify 4 distinct, realistic customer groups likely to buy from this business.

Business Details:
${context}

Explain in plain, friendly terms who they are, what motivates them to buy, where to reach them (local places or online channels), and an example message that appeals to them.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              customers: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    segmentName: { type: Type.STRING },
                    ageAndRole: { type: Type.STRING, description: 'Short plain description like Local families, Office commuters' },
                    whatTheyCareAbout: { type: Type.STRING },
                    whereToReach: { type: Type.STRING },
                    bestMessage: { type: Type.STRING },
                    bestTime: { type: Type.STRING, description: 'Best time of day or week to reach them' },
                  },
                  required: ['segmentName', 'ageAndRole', 'whatTheyCareAbout', 'whereToReach', 'bestMessage', 'bestTime'],
                },
              },
            },
            required: ['customers'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{"customers":[]}').trim());
      res.json(parsed);
    } catch (err) {
      handleAiError(res, err, 'target customers');
    }
  });

  // 4. Offers and Discounts
  app.post('/api/ai/offers', async (req: Request, res: Response) => {
    try {
      const { profile, products = [], goal = 'Increase repeat visits and average order size' } = req.body;
      const ai = getAiClient();
      const context = formatBusinessContext(profile, products);

      const prompt = `You are MarketMate AI. Suggest 3 smart, profitable special offers or discounts tailored to this small business so they attract buyers without hurting margins.
Goal: ${goal}

Business Details:
${context}

Include a simple short promo code (like WELCOME10) and a ready-to-share promo announcement sentence.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              offers: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    discountType: { type: Type.STRING, description: 'e.g. Bundle Deal, 15% Off, Free Add-on' },
                    promoCode: { type: Type.STRING },
                    validFor: { type: Type.STRING, description: 'e.g. Weekdays 2-5 PM, First-time visitors' },
                    description: { type: Type.STRING },
                    promoPostText: { type: Type.STRING, description: 'Short ready-to-post promotional announcement' },
                  },
                  required: ['title', 'discountType', 'promoCode', 'validFor', 'description', 'promoPostText'],
                },
              },
            },
            required: ['offers'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{"offers":[]}').trim());
      res.json(parsed);
    } catch (err) {
      handleAiError(res, err, 'offers generation');
    }
  });

  // 5. Improvements (Actionable tips to attract more customers)
  app.post('/api/ai/improvements', async (req: Request, res: Response) => {
    try {
      const { profile, products = [], offers = [], analytics, postsCount = 0 } = req.body;
      const ai = getAiClient();
      const context = formatBusinessContext(profile, products);

      const activeOffersCount = Array.isArray(offers) ? offers.filter((o: Record<string, unknown>) => o.active).length : 0;

      const prompt = `You are MarketMate AI, an encouraging growth advisor for a small business owner.
Review their current setup and suggest 4 clear, beginner-friendly improvements to attract more customers.

Business Details:
${context}

Current Marketing Snapshot:
- Products Listed: ${products.length}
- Posts Created: ${postsCount}
- Active Special Offers: ${activeOffersCount}
- Recent Estimated Reach: ${analytics?.totalReach ?? 0}
- Recent Customer Inquiries / Clicks: ${analytics?.customerInquiries ?? 0}

For each improvement, classify area as one of: "Products", "Social Posts", "Offers", "Customer Reach", "Shop Profile" and priority as "High" or "Medium".`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              improvements: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    priority: { type: Type.STRING, description: 'High or Medium' },
                    area: { type: Type.STRING, description: 'One of Products, Social Posts, Offers, Customer Reach, Shop Profile' },
                    actionStep: { type: Type.STRING, description: 'Exact simple step the owner should take' },
                    expectedImpact: { type: Type.STRING, description: 'Plain-English benefit' },
                  },
                  required: ['title', 'priority', 'area', 'actionStep', 'expectedImpact'],
                },
              },
            },
            required: ['improvements'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{"improvements":[]}').trim());
      res.json(parsed);
    } catch (err) {
      handleAiError(res, err, 'improvements generation');
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MarketMate AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
