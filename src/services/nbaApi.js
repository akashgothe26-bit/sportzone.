// NBA & Basketball Free API Service
const BALLDONTLIE_PUBLIC = 'https://www.balldontlie.io/api/v1';

// Fetch Recent & Upcoming NBA Games
export async function fetchNBAGames() {
  try {
    const today = new Date().toISOString().split('T')[0];
    const res = await fetch(`${BALLDONTLIE_PUBLIC}/games?dates[]=${today}`);
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching NBA games:', error);
    return [];
  }
}

// Fetch NBA Teams
export async function fetchNBATeams() {
  try {
    const res = await fetch(`${BALLDONTLIE_PUBLIC}/teams`);
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching NBA teams:', error);
    return [];
  }
}

// Search NBA Players
export async function searchNBAPlayers(query) {
  try {
    const res = await fetch(`${BALLDONTLIE_PUBLIC}/players?search=${encodeURIComponent(query)}`);
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error searching NBA players:', error);
    return [];
  }
}
