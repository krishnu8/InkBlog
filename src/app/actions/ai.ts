"use server";

import { generateBlogFromTopic, generateBlogFromTranscript, GeneratedBlog } from "@/lib/ai/gemini";
import { extractYoutubeVideoId, fetchYoutubeTranscript } from "@/lib/ai/youtube";

export async function actionGenerateFromTopic(topic: string, guidelines?: string): Promise<{ success: boolean; data?: GeneratedBlog; error?: string }> {
  try {
    if (!topic) throw new Error("Topic is required");
    
    const blog = await generateBlogFromTopic(topic, guidelines);
    return { success: true, data: blog };
  } catch (error: any) {
    console.error("Action error:", error);
    return { success: false, error: error.message || "Failed to generate content" };
  }
}

export async function actionGenerateFromYoutube(youtubeUrl: string): Promise<{ success: boolean; data?: GeneratedBlog; error?: string }> {
  try {
    if (!youtubeUrl) throw new Error("YouTube URL is required");

    const videoId = extractYoutubeVideoId(youtubeUrl);
    if (!videoId) {
      throw new Error("Invalid YouTube URL");
    }

    // 1. Fetch Transcript from 3rd Party API
    const { transcript, title } = await fetchYoutubeTranscript(videoId);

    // 2. Pass transcript to Gemini
    const blog = await generateBlogFromTranscript(transcript, title);
    
    return { success: true, data: blog };
  } catch (error: any) {
    console.error("Action error:", error);
    return { success: false, error: error.message || "Failed to process YouTube video" };
  }
}
