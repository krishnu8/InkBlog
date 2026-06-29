"use server";

// In-memory store for comments to simulate database for now
const mockComments: any[] = [];

export async function fetchComments(blogId: string) {
  try {
    const data = mockComments
      .filter(c => c.blog_id === blogId && c.is_approved)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return { success: true, data };
  } catch (error: any) {
    console.error("Error fetching comments:", error);
    return { success: false, error: error.message };
  }
}

export async function postComment(blogId: string, authorName: string, content: string) {
  try {
    if (!authorName.trim() || !content.trim()) {
      return { success: false, error: "Name and comment are required." };
    }

    const newComment = {
      id: Math.random().toString(36).substring(7),
      blog_id: blogId,
      author_name: authorName.trim(),
      content: content.trim(),
      is_approved: true,
      created_at: new Date().toISOString()
    };
    
    mockComments.push(newComment);

    return { success: true, data: newComment };
  } catch (error: any) {
    console.error("Error posting comment:", error);
    return { success: false, error: "Failed to post comment." };
  }
}
