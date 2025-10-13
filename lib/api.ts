// API service for blog posts
const API_BASE_URL = 'https://api.dereinne.com';

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  description: string;
  content: string;
  author_name: string; // Using author_name from the API response
  slug: string;
}

export interface BlogPostResponse {
  id: number;
  title: string;
  date: string;
  description: string;
  content: string;
  author: number;
  author_name: string;
  slug?: string;
}

// Helper function to generate a slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-')     // Replace spaces with hyphens
    .trim();
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/blog-posts/`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: BlogPostResponse[] = await response.json();
    
    // Transform the API response to match our expected format
    return data.map(post => ({
      id: post.id,
      title: post.title,
      date: post.date,
      description: post.description,
      content: post.content,
      author_name: post.author_name,
      slug: post.slug || generateSlug(post.title),
    }));
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    // Return empty array in case of error, but you might want to handle this differently
    return [];
  }
}

export async function fetchBlogPostById(id: number): Promise<BlogPost | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/blog-posts/${id}/`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: BlogPostResponse = await response.json();
    
    return {
      id: data.id,
      title: data.title,
      date: data.date,
      description: data.description,
      content: data.content,
      author_name: data.author_name,
      slug: data.slug || generateSlug(data.title),
    };
  } catch (error) {
    console.error(`Error fetching blog post with id ${id}:`, error);
    return null;
  }
}