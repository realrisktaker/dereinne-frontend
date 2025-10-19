
import { notFound } from 'next/navigation';
import { getBlogPostData, getAllBlogPostIds } from '../lib/blog';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const revalidate = 1800; // Revalidate every 30 minutes (1800 seconds)

// Format date helper function
const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Generate static params for dynamic routes
export async function generateStaticParams() {
  const paths = await getAllBlogPostIds();
  return paths;
}

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPostData(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-grow py-28">
        <div className="container mx-auto px-4 max-w-4xl">
          <article className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <header className="mb-8 border-b border-gray-200 pb-6">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="text-sm font-medium px-3 py-1 rounded-full bg-[#7bba91]/10 text-[#7bba91]">
                  {formatDate(post.date)}
                </span>
                <span className="text-sm font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                  By {post.author_name}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-[#20130d] mb-4">{post.title}</h1>
              
              <p className="text-lg text-gray-600">{post.description}</p>
            </header>

            <div 
              className="prose prose-lg max-w-none text-gray-700 blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />

            <footer className="mt-12 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#20130d]">About the Author</h3>
                  <p className="text-gray-600">{post.author_name}</p>
                </div>
                
                <a 
                  href="/blog" 
                  className="px-4 py-2 bg-[#7bba91] hover:bg-[#6aa87a] text-white rounded-lg transition-colors duration-300"
                >
                  Back to Blog
                </a>
              </div>
            </footer>
            
            {/* Dereinne footer */}
            <div className="mt-12 pt-6 border-t border-gray-200">
              <div className="text-center py-4">
                <p className="text-gray-600">
                  <a href="https://dereinne.com" className="text-[#7bba91] hover:underline">Dereinne</a> - Creator Marketing. Without the bullshit.
                </p>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}