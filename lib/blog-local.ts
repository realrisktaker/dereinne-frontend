import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { markdownToHtml } from './markdown';

const blogDirectory = path.join(process.cwd(), 'app', 'blog', 'content', 'blog');

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  author_name: string;
  slug: string;
  description: string;
  content: string;
}

export function getSortedBlogPosts(): BlogPost[] {
  // Get file names under /blog/content/blog
  const fileNames = fs.readdirSync(blogDirectory);
  const allPostsData = fileNames.map((fileName) => {
    // Remove ".md" from file name to get id
    const id = fileName.replace(/\.md$/, '');

    // Read markdown file as string
    const fullPath = path.join(blogDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);

    // Combine the data with the id
    return {
      id,
      slug: id,
      ...(matterResult.data as { title: string; date: string; author: string; author_name: string; description: string }),
      content: matterResult.content,
    };
  });

  // Sort posts by date in descending order (newest first)
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

// Get all blog post IDs
export function getAllBlogPostIds(): { params: { slug: string } }[] {
  const fileNames = fs.readdirSync(blogDirectory);

  return fileNames.map((fileName) => {
    return {
      params: {
        slug: fileName.replace(/\.md$/, ''),
      },
    };
  });
}

// Get a specific blog post by ID
export async function getBlogPostData(slug: string): Promise<BlogPost | null> {
  const fullPath = path.join(blogDirectory, `${slug}.md`);
  
  try {
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);

    // Process markdown to HTML
    const htmlContent = await markdownToHtml(matterResult.content);

    // Combine the data with the id
    return {
      id: slug,
      slug: slug,
      content: htmlContent,
      ...(matterResult.data as { title: string; date: string; author: string; author_name: string; description: string }),
    };
  } catch (error) {
    console.error(`Error reading blog post with slug ${slug}:`, error);
    return null;
  }
}