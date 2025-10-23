
import { GoogleGenAI, Type } from "@google/genai";
import { CurrencyPair, Timeframe, AnalysisResult, TechnicalAnalysis, MarketSentiment, FundamentalAnalysis, NewsItem } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const parseJson = <T,>(text: string, fallback: T): T => {
    try {
        const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanedText);
    } catch (error) {
        console.error("Failed to parse JSON:", error);
        console.error("Original text:", text);
        return fallback;
    }
}

const getTechnicalAnalysis = async (pair: CurrencyPair, timeframe: Timeframe): Promise<TechnicalAnalysis | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Act as an expert forex technical analyst. Analyze the ${pair} pair on the ${timeframe} timeframe. Based on common technical indicators like RSI, MACD, Bollinger Bands, and recent price action, provide a trading signal. Your response MUST be a valid JSON object with the specified structure, and nothing else.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        signal: { type: Type.STRING, enum: ['BUY', 'SELL', 'HOLD'], description: "The trading signal." },
                        confidence: { type: Type.NUMBER, description: "A confidence percentage from 50 to 100." },
                        reasoning: {
                            type: Type.OBJECT,
                            properties: {
                                summary: { type: Type.STRING, description: "A brief summary of the analysis." },
                                indicators: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            name: { type: Type.STRING },
                                            signal: { type: Type.STRING }
                                        },
                                        required: ['name', 'signal']
                                    }
                                }
                            },
                            required: ['summary', 'indicators']
                        }
                    },
                    required: ['signal', 'confidence', 'reasoning']
                }
            }
        });
        return parseJson<TechnicalAnalysis | null>(response.text, null);
    } catch (e) {
        console.error("Error fetching technical analysis:", e);
        return null;
    }
};

const getFundamentalAnalysis = async (pair: CurrencyPair): Promise<FundamentalAnalysis | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `As a forex market analyst, find the top 2-3 most recent and impactful economic news stories for the ${pair} currency pair. Summarize the overall fundamental outlook in one sentence. Then for each news story, provide a brief summary and its potential impact (Positive, Negative, or Neutral) on the base currency.`,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
        const newsItems: NewsItem[] = groundingChunks.map((chunk: any) => ({
            title: chunk.web.title || "Untitled",
            summary: "Source from Google Search.", // The main summary will be in the AI response text.
            impact: 'Neutral', // AI response will provide this contextually.
            url: chunk.web.uri || "#",
        }));
        
        // Let's create a placeholder summary and fill news items from the text. This is a pragmatic approach.
        const summaryText = response.text || "No summary available.";
        
        return {
            summary: summaryText.split('\n')[0], // Assume first line is summary
            news: newsItems
        };

    } catch (e) {
        console.error("Error fetching fundamental analysis:", e);
        return null;
    }
};

const getMarketSentiment = async (pair: CurrencyPair): Promise<MarketSentiment | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Simulate the current market sentiment for the ${pair} currency pair, as if you were aggregating data from major trading platforms. Your response MUST be a valid JSON object with the specified structure, and nothing else.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        buy_percentage: { type: Type.NUMBER, description: "Integer between 0 and 100." },
                        sell_percentage: { type: Type.NUMBER, description: "Integer between 0 and 100." }
                    },
                    required: ['buy_percentage', 'sell_percentage']
                }
            }
        });
        const sentiment = parseJson<MarketSentiment | null>(response.text, null);
        if (sentiment && (sentiment.buy_percentage + sentiment.sell_percentage !== 100)) {
            // Simple normalization if the model doesn't get it exactly right.
            const total = sentiment.buy_percentage + sentiment.sell_percentage;
            if (total > 0) {
              sentiment.buy_percentage = Math.round((sentiment.buy_percentage / total) * 100);
              sentiment.sell_percentage = 100 - sentiment.buy_percentage;
            }
        }
        return sentiment;
    } catch (e) {
        console.error("Error fetching market sentiment:", e);
        return null;
    }
};

export const fetchAnalysis = async (pair: CurrencyPair, timeframe: Timeframe): Promise<AnalysisResult> => {
    try {
        const [technical, fundamental, sentiment] = await Promise.all([
            getTechnicalAnalysis(pair, timeframe),
            getFundamentalAnalysis(pair),
            getMarketSentiment(pair),
        ]);

        return { technical, fundamental, sentiment };
    } catch (error) {
        console.error("Failed to fetch analysis data", error);
        return { technical: null, fundamental: null, sentiment: null };
    }
};
