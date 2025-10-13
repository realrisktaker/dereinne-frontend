import { fetchBlogPosts, fetchBlogPostById, BlogPost as ApiBlogPost } from '@/lib/api';

export interface BlogPost {
  id: number | string;
  title: string;
  date: string;
  author: string;
  author_name: string;
  slug: string;
  description: string;
  content: string;
}

export async function getSortedBlogPosts(): Promise<BlogPost[]> {
  const apiPosts = await fetchBlogPosts();
  
  // Sort posts by date in descending order (newest first)
  return apiPosts.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export async function getAllBlogPostIds(): Promise<{ params: { id: string } }[]> {
  const posts = await fetchBlogPosts();
  
  return posts.map((post) => {
    return {
      params: {
        id: post.slug, // Using slug as the ID for the dynamic route
      },
    };
  });
}

export async function getBlogPostData(slug: string): Promise<BlogPost | null> {
  try {
    // First, we need to get all blog posts to find the one with the matching slug
    const posts = await fetchBlogPosts();
    const post = posts.find(p => p.slug === slug);
    
    if (!post) {
      return null;
    }
    
    // Return the found post
    return post;
  } catch (error) {
    console.error(`Error fetching blog post with slug ${slug}:`, error);
    return null;
  }
}