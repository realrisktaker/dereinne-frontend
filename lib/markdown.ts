import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

export async function markdownToHtml(markdown: string): Promise<string> {
  const processedContent = await remark()
    .use(gfm)      // Support GitHub Flavored Markdown
    .use(html)     // Convert markdown to HTML  
    .use(rehypeRaw) // Allow raw HTML in markdown
    .process(markdown);

  return processedContent.toString();
}