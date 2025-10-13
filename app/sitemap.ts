import { MetadataRoute } from 'next'
import { getAllBlogPostIds } from './blog/lib/blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Get all blog post IDs (async function)
  const blogPostIds = await getAllBlogPostIds();
  
  // Convert to sitemap format
  const blogPosts = blogPostIds.map((postId) => ({
    url: `https://www.dereinne.com/blog/${postId.params.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: 'https://www.dereinne.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://www.dereinne.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogPosts, // Include all blog posts
  ];
}
