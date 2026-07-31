// RSS-to-JSON Live Sports News Service
const RSS2JSON_URL = 'https://api.rss2json.com/v1/api.json?rss_url=';

const SPORTS_FEEDS = {
  Cricket: 'https://www.espncricinfo.com/rss/content/story/feeds/0.xml',
  Football: 'https://feeds.bbci.co.uk/sport/football/rss.xml',
  Basketball: 'https://www.espn.com/espn/rss/nba/news',
  Formula1: 'https://feeds.bbci.co.uk/sport/formula1/rss.xml',
  All: 'https://feeds.bbci.co.uk/sport/rss.xml'
};

export async function fetchLiveSportsNews(sport = 'All') {
  try {
    const feedUrl = SPORTS_FEEDS[sport] || SPORTS_FEEDS.All;
    const res = await fetch(`${RSS2JSON_URL}${encodeURIComponent(feedUrl)}`);
    const data = await res.json();
    
    if (data.status === 'ok' && data.items) {
      return data.items.map((item, index) => ({
        id: `news-${index}-${Date.now()}`,
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        author: item.author || 'Sports Desk',
        thumbnail: item.thumbnail || item.enclosure?.link || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80',
        description: item.description?.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...',
        content: item.content || item.description,
        sport: sport === 'All' ? 'General' : sport
      }));
    }
    return [];
  } catch (error) {
    console.error(`Error fetching news for ${sport}:`, error);
    return [];
  }
}
