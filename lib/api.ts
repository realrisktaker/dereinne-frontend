// API service for blog posts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.dereinne.com';

import { markdownToHtml } from './markdown';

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
    const response = await fetch(`${API_BASE_URL}/api/dashboard/blog-posts/?format=json`, {
      headers: {
        'Cache-Control': 'no-store', // Avoid Next.js caching for this request
      },
      // Adding a timeout approach using AbortController
      signal: AbortSignal.timeout(10000) // 10 second timeout
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: BlogPostResponse[] = await response.json();
    
    // Transform the API response and process markdown to HTML
    const processedPosts = [];
    for (const post of data) {
      const htmlContent = await markdownToHtml(post.content);
      processedPosts.push({
        id: post.id,
        title: post.title,
        date: post.date,
        description: post.description,
        content: htmlContent,
        author_name: post.author_name,
        slug: post.slug || generateSlug(post.title),
      });
    }
    
    return processedPosts;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    // Return empty array in case of error, but you might want to handle this differently
    return [];
  }
}

export async function fetchBlogPostById(id: number): Promise<BlogPost | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/blog-posts/${id}/?format=json`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: BlogPostResponse = await response.json();
    
    // Process markdown to HTML
    const htmlContent = await markdownToHtml(data.content);
    
    return {
      id: data.id,
      title: data.title,
      date: data.date,
      description: data.description,
      content: htmlContent,
      author_name: data.author_name,
      slug: data.slug || generateSlug(data.title),
    };
  } catch (error) {
    console.error(`Error fetching blog post with id ${id}:`, error);
    return null;
  }
}