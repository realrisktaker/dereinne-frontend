import Parser from 'rss-parser';

const parser = new Parser();

const MEDIUM_RSS_FEED_URL = 'https://medium.com/feed/@meetdereinne';

export interface MediumArticle {
  title: string;
  link: string;
  pubDate: string;
  content: string;
  slug: string;
  creator: string;
}

export async function getMediumArticles(): Promise<MediumArticle[]> {
  try {
    const feed = await parser.parseURL(MEDIUM_RSS_FEED_URL);
    return feed.items.map(item => {
      const slug = item.link ? new URL(item.link).pathname.split('/').pop() : '';
      return {
        title: item.title || '',
        link: item.link || '',
        pubDate: item.pubDate || '',
        content: item['content:encoded'] || '',
        slug: slug || '',
        creator: item.creator || '',
      };
    });
  } catch (error) {
    console.error('Error fetching Medium articles:', error);
    return [];
  }
}

export async function getMediumArticleBySlug(slug: string): Promise<MediumArticle | null> {
  try {
    const articles = await getMediumArticles();
    return articles.find(article => article.slug === slug) || null;
  } catch (error) {
    console.error(`Error fetching Medium article by slug ${slug}:`, error);
    return null;
  }
}

export async function getAllMediumArticleSlugs() {
  const articles = await getMediumArticles();
  return articles.map(article => ({
    slug: article.slug,
  }));
}
