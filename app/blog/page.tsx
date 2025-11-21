import React from 'react';
import Link from 'next/link';
import { getMediumArticles } from '@/lib/blog-medium';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const revalidate = 600; // Revalidate every 10 minutes (600 seconds)

// Format date helper function
const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Helper to create a snippet from HTML content
const createSnippet = (htmlContent: string, maxLength = 150) => {
  const stripped = htmlContent.replace(/<[^>]+>/g, ''); // Basic HTML stripping
  const decoded = stripped.replace(/&nbsp;/g, ' ').replace(/&[a-zA-Z0-9]+;/g, ''); // Handle common entities
  return decoded.length > maxLength ? `${decoded.substring(0, maxLength)}...` : decoded;
};

const BlogPage = async () => {
  let posts = [];
  let error = null;

  try {
    posts = await getMediumArticles();
  } catch (err) {
    console.error('Error fetching blog posts:', err);
    error = err instanceof Error ? err.message : 'Unknown error';
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-grow py-28">
        <div className="container mx-auto px-4">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#20130d] mb-4">Dereinne Blog</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Insights, tips, and strategies on influencer marketing from the Dereinne team.
            </p>
          </header>

          {error ? (
            <div className="text-center py-12">
              <p className="text-red-600">Error loading blog posts: {error}</p>
              <p className="text-gray-600 mt-2">Please try again later.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <Link 
                    href={`/blog/${post.slug}`}
                    key={post.slug} 
                    className="block bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 hover:bg-[#7bba91] cursor-pointer group"
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-medium text-[#7bba91] group-hover:text-white transition-colors">{formatDate(post.pubDate)}</span>
                        <span className="text-sm text-gray-500 group-hover:text-white transition-colors">By {post.creator}</span>
                      </div>
                      
                      <h2 className="text-xl font-bold text-[#20130d] mb-3 group-hover:text-white">{post.title}</h2>
                      
                      <p className="text-gray-600 mb-4 line-clamp-3 group-hover:text-white">{createSnippet(post.content)}</p>
                      
                      <div className="inline-flex items-center text-[#7bba91] font-medium group-hover:text-white transition-colors">
                        Read more
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-4 w-4 ml-1" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {posts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-600">No blog posts available yet. Check back soon!</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
