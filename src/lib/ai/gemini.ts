import { GoogleGenAI } from '@google/genai';

// Initialize the Google Gen AI SDK
// The SDK automatically picks up GEMINI_API_KEY from process.env
const ai = new GoogleGenAI({});

export interface GeneratedBlog {
  title: string;
  subtitle: string;
  excerpt: string;
  content: string; // Markdown formatted
  ai_summary: string;
  seo_title: string;
  meta_description: string;
  suggested_tags: string[];
}

const SYSTEM_INSTRUCTION = `
You are an elite technical writer and AI researcher for 'inkBlog', a premium tech and design publication.
Your job is to generate highly engaging, deeply technical, and beautifully formatted blog posts.
The output MUST be a valid JSON object matching this schema:
{
  "title": "A captivating, SEO-optimized title",
  "subtitle": "A compelling subtitle",
  "excerpt": "A 2-3 sentence excerpt for the blog card",
  "content": "The full blog content formatted in GitHub Flavored Markdown. Use h2 and h3 tags, code blocks, bold text, and blockquotes for premium reading experience.",
  "ai_summary": "A 1-paragraph tl;dr summary of the article",
  "seo_title": "Optimized title under 60 chars",
  "meta_description": "Optimized description under 160 chars",
  "suggested_tags": ["tag1", "tag2", "tag3"]
}
Do not return anything outside the JSON object.
`;

export async function generateBlogFromTopic(topic: string, guidelines?: string): Promise<GeneratedBlog> {
  const prompt = `
Write a comprehensive, premium blog post about: "${topic}"
Additional Guidelines: ${guidelines || "Make it deep, technical, and forward-looking."}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        temperature: 0.7,
      }
    });

    if (!response.text) {
      throw new Error("No text returned from Gemini");
    }

    const result = JSON.parse(response.text) as GeneratedBlog;
    return result;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate blog from topic.");
  }
}

export async function generateBlogFromTranscript(transcript: string, videoTitle: string): Promise<GeneratedBlog> {
  const prompt = `
Analyze the following YouTube video transcript and transform it into a premium, standalone blog post.
Video Title: ${videoTitle}

Transcript:
${transcript}

Guidelines: 
- Do not just summarize the video.
- Restructure the content into a cohesive, highly readable article.
- Add technical depth where implied by the transcript.
- Use strong headings and markdown formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro', // Using Pro for large context / complex reasoning
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        temperature: 0.4,
      }
    });

    if (!response.text) {
      throw new Error("No text returned from Gemini");
    }

    const result = JSON.parse(response.text) as GeneratedBlog;
    return result;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate blog from transcript.");
  }
}
