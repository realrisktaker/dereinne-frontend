import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';

// Define the path to the blog content directory
const blogDirectory = path.join(process.cwd(), 'app', 'blog', 'content', 'blog');

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  description: string;
  content: string;
}

export function getSortedBlogPosts(): BlogPost[] {
  // Get file names under /content/blog
  const fileNames = fs.readdirSync(blogDirectory);

  const allBlogPosts = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map((fileName) => {
      // Remove ".md" from file name to get id
      const id = fileName.replace(/\.md$/, '');

      // Read markdown file as string
      const fullPath = path.join(blogDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      // Use gray-matter to parse the post metadata section
      const matterResult = matter(fileContents);

      // Use remark to convert markdown into HTML string
      const processedContent = remark()
        .use(gfm)
        .use(html)
        .processSync(matterResult.content);

      // Combine the data with the id and content
      return {
        id,
        title: matterResult.data.title,
        date: matterResult.data.date,
        author: matterResult.data.author,
        description: matterResult.data.description,
        content: processedContent.toString(),
      };
    });

  // Sort posts by date
  return allBlogPosts.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getAllBlogPostIds() {
  const fileNames = fs.readdirSync(blogDirectory);
  
  return fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map((fileName) => {
      return {
        params: {
          id: fileName.replace(/\.md$/, ''),
        },
      };
    });
}

export async function getBlogPostData(id: string) {
  const fullPath = path.join(blogDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents);

  // Use remark to convert markdown into HTML string
  const processedContent = await remark()
    .use(gfm)
    .use(html)
    .process(matterResult.content);

  // Combine the data with the id and content
  return {
    id,
    title: matterResult.data.title,
    date: matterResult.data.date,
    author: matterResult.data.author,
    description: matterResult.data.description,
    content: processedContent.toString(),
  };
}