/**
 * Extracts the video ID from a YouTube URL.
 */
export function extractYoutubeVideoId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

import { YoutubeTranscript } from 'youtube-transcript';

/**
 * Stub function to represent fetching a transcript from a third-party API.
 * In production, you would integrate a service like RapidAPI YouTube Transcript, AssemblyAI, etc.
 */
export async function fetchYoutubeTranscript(videoId: string): Promise<{ transcript: string, title: string }> {
  try {
    const transcriptItems = await YoutubeTranscript.fetchTranscript(videoId);
    
    // Combine the text of all transcript items
    const fullTranscript = transcriptItems.map(item => item.text).join(' ');
    
    return {
      title: "YouTube Video Transcript", // youtube-transcript doesn't return the title easily, so we use a generic one or rely on Gemini to figure it out from context
      transcript: fullTranscript
    };
  } catch (error) {
    console.error(`Failed to fetch transcript for video ID: ${videoId}`, error);
    throw new Error("Could not fetch YouTube transcript. The video might not have closed captions enabled.");
  }
}
