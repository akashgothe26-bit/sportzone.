// Wikipedia REST API Service for Player Profiles & Achievements
const WIKI_REST_URL = 'https://en.wikipedia.org/api/rest_v1/page/summary';

export async function fetchWikiPlayerProfile(playerName) {
  try {
    const formattedName = encodeURIComponent(playerName.replace(/ /g, '_'));
    const res = await fetch(`${WIKI_REST_URL}/${formattedName}`);
    if (!res.ok) return null;
    const data = await res.json();
    return {
      name: data.title,
      description: data.description,
      bio: data.extract,
      photo: data.thumbnail ? data.thumbnail.source : null,
      pageUrl: data.content_urls?.desktop?.page
    };
  } catch (error) {
    console.error(`Error fetching wiki profile for ${playerName}:`, error);
    return null;
  }
}
